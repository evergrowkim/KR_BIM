/* RailAI Platform — app.js */

// ─── DATA ────────────────────────────────────────────────────
const PROJECTS = [
  { name:'중앙선(도담~영천) 제3공구', code:'RAIL-2026-003', phase:'시공시행', progress:38, budget:'2,771억원' },
  { name:'수도권 GTX-C 제2공구', code:'GTX-2026-002', phase:'설계', progress:15, budget:'4,120억원' },
  { name:'동해선(포항~삼척) 제1공구', code:'RAIL-2025-011', phase:'준공', progress:92, budget:'1,890억원' }
];
let currentProject=0;

const NOTIFICATIONS = [
  {type:'danger',msg:'IFC 모델 속성 누락 47건 탐지 — 터널 구간 내화등급 미입력',msgEn:'47 missing IFC properties — tunnel fire rating not entered',time:'5분 전',timeEn:'5m ago',read:false},
  {type:'warning',msg:'KDS 47 곡선반경 기준 위반 2건 — STA.15+200 구간',msgEn:'2 KDS 47 curve radius violations — STA.15+200',time:'12분 전',timeEn:'12m ago',read:false},
  {type:'info',msg:'Cost AI 설계변경 영향분석 완료 — 암종 변경 시 ▲12.3억원',msgEn:'Cost AI change analysis done — rock change +1.23B KRW',time:'28분 전',timeEn:'28m ago',read:false},
  {type:'success',msg:'IFC QA/QC 자동 검증 완료 — 2,847개 객체 분석',msgEn:'IFC QA/QC auto verification done — 2,847 objects',time:'1시간 전',timeEn:'1h ago',read:true}
];

const CM_PHASES = [
  {key:'phase.planning',pct:100,status:'done'},
  {key:'phase.design',pct:100,status:'done'},
  {key:'phase.precon',pct:100,status:'done'},
  {key:'phase.construction',pct:38,status:'active'},
  {key:'phase.completion',pct:0,status:'wait'},
  {key:'phase.postcon',pct:0,status:'wait'}
];

const ACTIVITY_LOG = [
  {color:'var(--info)',text:'IFC Rail Parser — 죽령터널_본선_v3.2.ifc 파싱 완료 (2,847 객체)',textEn:'IFC Rail Parser — Parsed Jungnyeong_v3.2.ifc (2,847 objects)',time:'09:42'},
  {color:'var(--danger)',text:'Rule-as-Code — KDS 47 건축한계 위반 탐지 (STA.14+800)',textEn:'Rule-as-Code — KDS 47 clearance violation (STA.14+800)',time:'09:38'},
  {color:'var(--warning)',text:'Math Engine — NATM 터널 굴착 물량 자동 산출 623,000㎥',textEn:'Math Engine — NATM tunnel excavation QTO 623,000㎥',time:'09:35'},
  {color:'var(--success)',text:'LLM Reasoning — 설계변경 영향분석 리포트 생성 완료',textEn:'LLM Reasoning — Change order impact report generated',time:'09:30'},
  {color:'var(--info)',text:'IFC Rail Parser — 교량#3_상부공_v2.1.ifc 파싱 완료 (412 객체)',textEn:'IFC Rail Parser — Bridge#3_v2.1.ifc parsed (412 objects)',time:'09:22'},
  {color:'var(--warning)',text:'Cost AI — 이상 단가 탐지: 숏크리트 단가 시장가 대비 +18%',textEn:'Cost AI — Anomaly: shotcrete price +18% vs market',time:'09:15'}
];

const ENGINE_STATUS = [
  {name:'IFC Rail Parser',status:'active',detail:'v3.2 모델 파싱 완료',detailEn:'v3.2 model parsed',icon:'i-layers'},
  {name:'Math Engine',status:'idle',detail:'대기 중 — 마지막 연산 09:35',detailEn:'Idle — last calc 09:35',icon:'i-target'},
  {name:'Rule-as-Code',status:'active',detail:'KDS 47 전수 검토 실행 중',detailEn:'Running KDS 47 full review',icon:'i-book'},
  {name:'LLM Reasoning',status:'processing',detail:'설계변경 영향분석 처리 중',detailEn:'Processing change analysis',icon:'i-cpu'}
];

const BIM_HUB_FILES = [
  {name:'죽령터널_본선_v3.2.ifc',type:'IFC 4.3',cat:'ifc',size:'487 MB',date:'2026-03-14',uploader:'김설계',status:'approved'},
  {name:'교량#3_상부공_v2.1.ifc',type:'IFC 4.3',cat:'ifc',size:'124 MB',date:'2026-03-13',uploader:'김설계',status:'review'},
  {name:'궤도부설_선형_v1.8.ifc',type:'IFC 4.3',cat:'ifc',size:'95 MB',date:'2026-03-12',uploader:'김설계',status:'approved'},
  {name:'노반토공_STA15-17_v1.3.ifc',type:'IFC 4.3',cat:'ifc',size:'203 MB',date:'2026-03-10',uploader:'이시공',status:'approved'},
  {name:'KDS_47_철도설계기준.pdf',type:'PDF',cat:'regulation',size:'28 MB',date:'2026-01-15',uploader:'정안전',status:'indexed'},
  {name:'철도건설규칙_전문.pdf',type:'PDF',cat:'regulation',size:'12 MB',date:'2026-01-15',uploader:'정안전',status:'indexed'},
  {name:'철도안전법_시행규칙.pdf',type:'PDF',cat:'regulation',size:'8 MB',date:'2026-01-10',uploader:'정안전',status:'indexed'},
  {name:'공사비_내역서_3공구_v5.xlsx',type:'Excel',cat:'cost',size:'15 MB',date:'2026-03-08',uploader:'최감리',status:'approved'},
  {name:'설계도면_터널횡단면.dwg',type:'DWG',cat:'design',size:'45 MB',date:'2026-02-28',uploader:'김설계',status:'approved'},
  {name:'지반조사보고서_STA8-18.pdf',type:'PDF',cat:'design',size:'67 MB',date:'2026-02-20',uploader:'최감리',status:'indexed'},
  {name:'철도BIM_납품지침_v2.0.pdf',type:'PDF',cat:'regulation',size:'5 MB',date:'2025-12-01',uploader:'박준혁',status:'indexed'},
  {name:'NATM_시공계획서_v3.docx',type:'Word',cat:'design',size:'22 MB',date:'2026-03-05',uploader:'이시공',status:'review'}
];

const IFC_QAQC_RESULTS = {
  total:2847,pass:2797,warning:3,fail:47,
  violations:[
    {entity:'IfcTunnel',id:'#2847',property:'내화등급(FireRating)',severity:'높음',severityEn:'High',guideline:'철도BIM지침 4.3.2'},
    {entity:'IfcTunnel',id:'#2846',property:'내화등급(FireRating)',severity:'높음',severityEn:'High',guideline:'철도BIM지침 4.3.2'},
    {entity:'IfcTunnel',id:'#2801',property:'환기방식(VentilationType)',severity:'보통',severityEn:'Medium',guideline:'철도건설규칙 제45조'},
    {entity:'IfcTrackElement',id:'#1205',property:'궤간(GaugeWidth)',severity:'높음',severityEn:'High',guideline:'KDS 47 10 05'},
    {entity:'IfcTrackElement',id:'#1198',property:'궤간(GaugeWidth)',severity:'높음',severityEn:'High',guideline:'KDS 47 10 05'},
    {entity:'IfcTrackElement',id:'#1187',property:'체결장치(FasteningType)',severity:'보통',severityEn:'Medium',guideline:'KDS 47 10 10'},
    {entity:'IfcSignal',id:'#892',property:'신호방식(SignalType)',severity:'보통',severityEn:'Medium',guideline:'철도안전법 제38조'},
    {entity:'IfcSignal',id:'#885',property:'신호방식(SignalType)',severity:'보통',severityEn:'Medium',guideline:'철도안전법 제38조'},
    {entity:'IfcRailway',id:'#501',property:'설계속도(DesignSpeed)',severity:'높음',severityEn:'High',guideline:'KDS 47 10 05'},
    {entity:'IfcBridge',id:'#412',property:'활하중등급(LiveLoadClass)',severity:'높음',severityEn:'High',guideline:'KDS 24 14 21'},
    {entity:'IfcBridge',id:'#408',property:'내진등급(SeismicClass)',severity:'높음',severityEn:'High',guideline:'KDS 17 10 00'},
    {entity:'IfcEarthworksCut',id:'#305',property:'토질분류(SoilClass)',severity:'보통',severityEn:'Medium',guideline:'KDS 11 10 15'},
    {entity:'IfcSlab',id:'#256',property:'배수구배(DrainageSlope)',severity:'보통',severityEn:'Medium',guideline:'철도건설규칙 제52조'},
    {entity:'IfcWall',id:'#198',property:'방수등급(WaterproofGrade)',severity:'보통',severityEn:'Medium',guideline:'철도BIM지침 4.5.1'},
    {entity:'IfcCableSegment',id:'#155',property:'전압등급(VoltageClass)',severity:'높음',severityEn:'High',guideline:'철도안전법 제39조'}
  ]
};

const COST_WBS = [
  {wbs:'1-1-10-10',item:'토사깎기',itemEn:'Earth Cutting',spec:'대규모(실적)',unit:'㎥',ifc:'IfcEarthworksCut',qto:'Volume',qty:185000,price:8750,amount:1619},
  {wbs:'1-1-10-20',item:'암깎기(풍화암)',itemEn:'Rock Cutting',spec:'실적',unit:'㎥',ifc:'IfcEarthworksCut',qto:'Volume',qty:98000,price:12400,amount:1215},
  {wbs:'1-1-10-30',item:'성토',itemEn:'Embankment',spec:'실적',unit:'㎥',ifc:'IfcEarthworksFill',qto:'Volume',qty:142000,price:6200,amount:880},
  {wbs:'1-1-10-40-20',item:'NATM 터널 굴착',itemEn:'NATM Tunnel Excavation',spec:'-',unit:'㎥',ifc:'IfcTunnel',qto:'Length×Area',qty:623000,price:11753,amount:7322},
  {wbs:'1-1-10-40-30',item:'터널 숏크리트',itemEn:'Tunnel Shotcrete',spec:'t=200mm',unit:'㎡',ifc:'IfcTunnel',qto:'InnerArea',qty:48500,price:28600,amount:1387},
  {wbs:'1-1-10-40-40',item:'터널 록볼트',itemEn:'Tunnel Rockbolt',spec:'L=4.0m',unit:'본',ifc:'IfcTunnel',qto:'Count',qty:12400,price:45200,amount:560},
  {wbs:'1-1-10-40-50',item:'터널 라이닝',itemEn:'Tunnel Lining',spec:'t=400mm',unit:'㎥',ifc:'IfcTunnel',qto:'LiningVol',qty:18200,price:185000,amount:3367},
  {wbs:'1-1-20-10',item:'콘크리트궤도부설',itemEn:'Concrete Track',spec:'-',unit:'m',ifc:'IfcTrackElement',qto:'Alignment',qty:12400,price:171000,amount:2120},
  {wbs:'1-2-10-10',item:'교량 하부공',itemEn:'Bridge Substructure',spec:'T형교각',unit:'개소',ifc:'IfcBridge',qto:'Count',qty:8,price:52000000,amount:416},
  {wbs:'1-2-10-20',item:'교량 상부공(PSC)',itemEn:'Bridge Superstructure',spec:'PSC-I',unit:'m',ifc:'IfcBridge',qto:'SpanLength',qty:480,price:1450000,amount:696},
  {wbs:'1-3-10-10',item:'전차선로 설치',itemEn:'Catenary Install',spec:'AT급전',unit:'km',ifc:'IfcCableSegment',qto:'Length',qty:10.5,price:85000000,amount:893},
  {wbs:'1-4-10-10',item:'신호설비 설치',itemEn:'Signal Equipment',spec:'ATP/ATO',unit:'식',ifc:'IfcSignal',qto:'Count',qty:1,price:1250000000,amount:1250}
];

const COST_CHANGE = {
  title:'죽령터널 STA.12+500~13+200 암종 변경 (경암→연암)',titleEn:'Jungnyeong Tunnel Rock Type Change (Hard→Soft)',
  before:{label:'경암',labelEn:'Hard Rock',price:11753,qty:84000,amount:9872},
  after:{label:'연암',labelEn:'Soft Rock',price:9819,qty:84000,amount:8248},
  diff:-1624,diffPct:-16.4,
  clause:'공사계약일반조건 제19조 (설계변경)',clauseEn:'General Conditions Art.19',
  scheduleImpact:'공기 단축 15일',scheduleImpactEn:'Schedule -15 days'
};

const DESIGN_REVIEW = [
  {item:'곡선반경 최소값(설계속도 250km/h)',itemEn:'Min Curve Radius(250km/h)',standard:'R≥2,000m',actual:'R=2,200m',location:'STA.15+200',result:'pass'},
  {item:'종구배 한계(본선)',itemEn:'Max Gradient(Main)',standard:'≤25‰',actual:'18‰',location:'STA.8+000~12+000',result:'pass'},
  {item:'건축한계(본선)',itemEn:'Structure Gauge(Main)',standard:'4,500mm×5,150mm',actual:'4,300mm×5,050mm',location:'STA.14+800 터널',result:'fail'},
  {item:'승강장 폭',itemEn:'Platform Width',standard:'≥3.0m',actual:'2.8m',location:'죽령역',result:'fail'},
  {item:'곡선부 캔트량',itemEn:'Cant on Curve',standard:'≤160mm',actual:'145mm',location:'STA.15+200',result:'pass'},
  {item:'종구배 한계(측선)',itemEn:'Max Gradient(Siding)',standard:'≤35‰',actual:'32‰',location:'분기부',result:'pass'},
  {item:'궤도중심간격',itemEn:'Track Center Spacing',standard:'≥4.0m',actual:'4.3m',location:'본선',result:'pass'},
  {item:'터널 내공단면적',itemEn:'Tunnel Cross Section',standard:'≥65㎡',actual:'62㎡',location:'STA.12+500 터널',result:'warning'},
  {item:'교량 활하중',itemEn:'Bridge Live Load',standard:'LS-22',actual:'LS-22 적용',location:'교량#3',result:'pass'},
  {item:'배수구배',itemEn:'Drainage Slope',standard:'≥2‰',actual:'1.5‰',location:'STA.16+000 터널',result:'warning'}
];

// KDS 47 Reference Data for Design Intelligence popups
const KDS_REFERENCE = {
  '곡선반경 최소값(설계속도 250km/h)':{
    clause:'철도건설규칙 제7조 / KDS 47 10 15',
    title:'곡선반경 최소값',titleEn:'Minimum Curve Radius',
    desc:'열차의 안전 운행과 승객 편의를 위해 설계속도별 최소 곡선반경을 규정합니다.',
    descEn:'Specifies minimum curve radius by design speed for safe train operation and passenger comfort.',
    table:[
      ['설계속도(km/h)','자갈도상(m)','콘크리트도상(m)'],
      ['350','6,100','4,700'],['300','4,500','3,500'],['250','3,100','2,400'],
      ['200','1,900','1,600'],['150','1,100','900'],['120','700','600'],['70이하','400','400']
    ],
    note:'본 프로젝트 설계속도 250km/h 기준 R≥2,000m (자갈도상 3,100m, 콘크리트도상 2,400m 이상)',
    noteEn:'Project design speed 250km/h: R≥2,000m (ballast 3,100m, slab 2,400m min)'
  },
  '종구배 한계(본선)':{
    clause:'철도건설규칙 제11조 / KDS 47 10 15',
    title:'선로의 기울기(종구배)',titleEn:'Longitudinal Gradient Limits',
    desc:'열차의 안전한 제동거리 확보 및 정거장에서의 차량 이탈 방지를 위해 구배 한계를 규정합니다.',
    descEn:'Limits gradient for safe braking distances and preventing rolling at stations.',
    table:[
      ['구분','최대 구배'],
      ['고속철도 본선','15‰'],['일반철도 본선','25‰'],['정거장 내(기본)','2‰'],
      ['정거장 내(분리/병결 없음)','8‰'],['정거장 내(전동차전용선)','10‰'],['측선','35‰']
    ],
    note:'본선 25‰ 이하, 지하구간은 배수를 위해 최소 2‰ 이상 유지',
    noteEn:'Main line ≤25‰, underground sections maintain ≥2‰ for drainage'
  },
  '건축한계(본선)':{
    clause:'철도건설규칙 제14조 / 별표1 / KDS 47 10 15',
    title:'건축한계',titleEn:'Construction Gauge (Clearance)',
    desc:'열차와 고정 구조물 간의 안전한 이격거리를 확보하기 위해 건축한계를 규정합니다.',
    descEn:'Ensures safe clearance between trains and fixed structures.',
    table:[
      ['항목','치수'],
      ['전체 폭 (궤도중심 좌우)','약 4,200mm (좌우 각 2,100mm)'],
      ['높이 (레일면 기준)','5,150mm'],['중심부 높이','4,300mm'],['중심부 폭','3,800mm'],
      ['가공전차선 높이','5,700mm 이상'],['교차시설 최소높이(일반)','RL 7,010mm'],['교차시설 최소높이(고속)','RL 8,050mm']
    ],
    note:'STA.14+800 터널 구간 실측값 4,300×5,050mm → 기준 미달',
    noteEn:'STA.14+800 tunnel actual 4,300×5,050mm → below standard'
  },
  '승강장 폭':{
    clause:'철도건설규칙 제23조 / KDS 47 10 15',
    title:'승강장 설치 기준',titleEn:'Platform Requirements',
    desc:'승객의 안전한 승하차 및 군중 관리를 위해 승강장 폭과 설치 기준을 규정합니다.',
    descEn:'Platform width and installation standards for passenger safety.',
    table:[
      ['유형','최소 폭'],
      ['섬식 승강장(도시철도)','8.0m'],['상대식 승강장(도시철도)','4.0m'],
      ['일반철도 유효폭','≥3.0m'],['승강장 유효길이','열차편성 길이 이상']
    ],
    note:'죽령역 승강장 실측폭 2.8m → 최소 3.0m 기준 미달 0.2m',
    noteEn:'Jungnyeong station platform 2.8m → 0.2m below 3.0m min'
  },
  '곡선부 캔트량':{
    clause:'철도건설규칙 제8조 / KDS 47 10 15',
    title:'캔트(Cant/Superelevation)',titleEn:'Cant / Superelevation',
    desc:'곡선 구간에서 원심력을 보상하여 탈선을 방지하고 승차감을 향상시킵니다.',
    descEn:'Compensates centrifugal force on curves to prevent derailment and improve comfort.',
    table:[
      ['항목','값'],
      ['최대 설정캔트','160mm'],['최대 부족캔트','100mm'],
      ['캔트 산정공식','C = 11.8 × V²/R'],['설정캔트 공식','C = 11.8(V²/R) - Cd']
    ],
    note:'STA.15+200 실측 캔트량 145mm ≤ 160mm 기준 적합',
    noteEn:'STA.15+200 actual cant 145mm ≤ 160mm standard → pass'
  },
  '종구배 한계(측선)':{
    clause:'철도건설규칙 제11조 / KDS 47 10 15',
    title:'측선 기울기 한계',titleEn:'Siding Gradient Limit',
    desc:'측선에서의 차량 안전 및 운행 효율성을 위한 구배 제한.',
    descEn:'Gradient limits for safe vehicle operation on sidings.',
    table:[['구분','최대 구배'],['측선','35‰'],['본선','25‰'],['정거장 내','2‰ (기본)']],
    note:'분기부 실측 32‰ ≤ 35‰ 기준 적합',
    noteEn:'Turnout actual 32‰ ≤ 35‰ → pass'
  },
  '궤도중심간격':{
    clause:'철도건설규칙 제15조 / KDS 47 10 15',
    title:'궤도 중심간격',titleEn:'Track Center Spacing',
    desc:'교행 열차 간 안전한 이격거리를 확보하기 위한 궤도 중심 간 최소 간격.',
    descEn:'Minimum track center-to-center distance for safe passing trains.',
    table:[['구분','간격'],['직선구간(일반철도)','4,000mm'],['직선구간(고속철도)','4,500mm'],['곡선구간','직선구간값 + 확대량']],
    note:'본선 실측 4,300mm ≥ 4,000mm 기준 적합',
    noteEn:'Main track actual 4,300mm ≥ 4,000mm → pass'
  },
  '터널 내공단면적':{
    clause:'KDS 47 27 00 (철도터널 설계)',
    title:'터널 내공단면적',titleEn:'Tunnel Cross-Section Area',
    desc:'열차 주행 시 미기압파와 공기역학적 영향을 억제하기 위한 최소 유효단면적 기준.',
    descEn:'Minimum effective cross-section to suppress micro-pressure waves during train passage.',
    table:[['구분','유효단면적'],['고속철도 단선','약 107㎡'],['고속철도 복선','약 161㎡'],['일반철도 단선','52~58㎡'],['일반철도 복선','88~92㎡']],
    note:'STA.12+500 터널 실측 62㎡ — 일반철도 복선 88㎡ 기준 주의 필요',
    noteEn:'STA.12+500 actual 62㎡ — general double-track 88㎡ min → caution'
  },
  '교량 활하중':{
    clause:'KDS 24 14 21 / 철도교 설계기준',
    title:'철도교 활하중',titleEn:'Railway Bridge Live Load',
    desc:'철도교에 작용하는 열차 하중 규격. LS-22는 축중 22톤 표준열차하중.',
    descEn:'Standard train load class. LS-22 = 22-ton axle load standard.',
    table:[['하중등급','적용'],['LS-22','일반철도 (표준)'],['LS-25','고속철도 / 특수교량'],['EL(특수)','군사, 특수 화물']],
    note:'교량#3 LS-22 적용 — 일반철도 표준 적합',
    noteEn:'Bridge#3 LS-22 applied — meets general railway standard'
  },
  '배수구배':{
    clause:'철도설계기준(노반편) / KDS 47 10 25',
    title:'배수구배',titleEn:'Drainage Gradient',
    desc:'터널 및 지하 구간에서 적절한 배수를 위한 최소 종단구배 기준.',
    descEn:'Minimum longitudinal gradient for proper drainage in tunnels and underground sections.',
    table:[['구분','최소 구배'],['지하구간 종단구배','최소 2‰'],['터널 내 배수(개통 후)','최소 1‰'],['터널 시공 중(용출수 적음)','3‰ 이상'],['터널 시공 중(용출수 많음)','5‰ 이상']],
    note:'STA.16+000 터널 실측 1.5‰ < 2‰ 기준 → 주의',
    noteEn:'STA.16+000 tunnel actual 1.5‰ < 2‰ min → caution'
  }
};

const SCHEDULE_GANTT = [
  {id:1,wbs:'1',name:'중앙선 제3공구 전체',nameEn:'Jungang Line Sec.3 Total',start:'2026-03-01',end:'2027-06-30',duration:487,pct:38,level:0,type:'summary'},
  {id:2,wbs:'1.1',name:'NATM 터널 공사',nameEn:'NATM Tunnel Work',start:'2026-03-01',end:'2027-02-28',duration:365,pct:25,level:1,type:'summary'},
  {id:3,wbs:'1.1.1',name:'터널굴착 (STA.8+000~10+000)',nameEn:'Tunnel Excavation (STA.8~10k)',start:'2026-03-01',end:'2026-08-15',duration:168,pct:55,level:2,type:'task',resource:'크루A',status:'inprogress'},
  {id:4,wbs:'1.1.2',name:'터널굴착 (STA.10+000~12+000)',nameEn:'Tunnel Excavation (STA.10~12k)',start:'2026-04-15',end:'2026-10-30',duration:199,pct:35,level:2,type:'task',resource:'크루B',status:'inprogress'},
  {id:5,wbs:'1.1.3',name:'1차 숏크리트 (STA.8+000~10+000)',nameEn:'Primary Shotcrete (STA.8~10k)',start:'2026-05-01',end:'2026-09-30',duration:153,pct:20,level:2,type:'task',resource:'크루A',status:'inprogress'},
  {id:6,wbs:'1.1.4',name:'터널라이닝 (STA.8+000~12+000)',nameEn:'Tunnel Lining (STA.8~12k)',start:'2026-08-01',end:'2027-01-15',duration:168,pct:0,level:2,type:'task',resource:'크루C',status:'waiting'},
  {id:7,wbs:'1.1.5',name:'터널 방수공',nameEn:'Tunnel Waterproofing',start:'2026-10-01',end:'2027-02-28',duration:151,pct:0,level:2,type:'task',resource:'외주',status:'waiting'},
  {id:8,wbs:'1.2',name:'교량 공사',nameEn:'Bridge Work',start:'2026-05-01',end:'2027-03-31',duration:335,pct:15,level:1,type:'summary'},
  {id:9,wbs:'1.2.1',name:'교각 기초 (STA.14+000~15+500)',nameEn:'Pier Foundation (STA.14~15.5k)',start:'2026-05-01',end:'2026-08-31',duration:123,pct:40,level:2,type:'task',resource:'크루D',status:'inprogress'},
  {id:10,wbs:'1.2.2',name:'교각 시공',nameEn:'Pier Construction',start:'2026-07-15',end:'2026-12-15',duration:154,pct:10,level:2,type:'task',resource:'크루D',status:'inprogress'},
  {id:11,wbs:'1.2.3',name:'상부공 PSC-I 거더',nameEn:'PSC-I Girder Erection',start:'2026-11-01',end:'2027-03-31',duration:151,pct:0,level:2,type:'task',resource:'외주',status:'waiting'},
  {id:12,wbs:'1.3',name:'노반 토공',nameEn:'Earthwork',start:'2026-03-15',end:'2026-10-31',duration:230,pct:65,level:1,type:'summary'},
  {id:13,wbs:'1.3.1',name:'토사깎기 (STA.15+500~17+000)',nameEn:'Earth Cutting (STA.15.5~17k)',start:'2026-03-15',end:'2026-07-31',duration:139,pct:100,level:2,type:'task',resource:'크루E',status:'completed'},
  {id:14,wbs:'1.3.2',name:'성토 및 다짐',nameEn:'Embankment & Compaction',start:'2026-06-01',end:'2026-09-30',duration:122,pct:45,level:2,type:'task',resource:'크루E',status:'inprogress'},
  {id:15,wbs:'1.3.3',name:'강화노반 시공',nameEn:'Reinforced Subgrade',start:'2026-08-15',end:'2026-10-31',duration:77,pct:0,level:2,type:'task',resource:'크루E',status:'waiting'},
  {id:16,wbs:'1.4',name:'궤도 공사',nameEn:'Track Work',start:'2026-11-01',end:'2027-05-31',duration:212,pct:0,level:1,type:'summary'},
  {id:17,wbs:'1.4.1',name:'콘크리트궤도 부설',nameEn:'Concrete Track Laying',start:'2026-11-01',end:'2027-03-31',duration:151,pct:0,level:2,type:'task',resource:'궤도팀',status:'waiting'},
  {id:18,wbs:'1.4.2',name:'레일 체결 및 정정',nameEn:'Rail Fastening & Alignment',start:'2027-02-01',end:'2027-05-31',duration:120,pct:0,level:2,type:'task',resource:'궤도팀',status:'waiting'},
  {id:19,wbs:'1.5',name:'전기/신호 공사',nameEn:'E&M / Signal Work',start:'2027-01-01',end:'2027-06-30',duration:181,pct:0,level:1,type:'summary'},
  {id:20,wbs:'1.5.1',name:'전차선로 설치',nameEn:'Catenary Installation',start:'2027-01-01',end:'2027-04-30',duration:120,pct:0,level:2,type:'task',resource:'전기팀',status:'waiting'},
  {id:21,wbs:'1.5.2',name:'신호설비 설치',nameEn:'Signal Equipment Install',start:'2027-03-01',end:'2027-06-30',duration:122,pct:0,level:2,type:'task',resource:'신호팀',status:'waiting'},
  {id:22,wbs:'',name:'마일스톤: 터널 관통',nameEn:'Milestone: Tunnel Breakthrough',start:'2027-01-15',end:'2027-01-15',duration:0,pct:0,level:1,type:'milestone',status:'waiting'},
  {id:23,wbs:'',name:'마일스톤: 궤도완료',nameEn:'Milestone: Track Complete',start:'2027-05-31',end:'2027-05-31',duration:0,pct:0,level:1,type:'milestone',status:'waiting'}
];

const SCHEDULE_CONSTRAINTS = [
  {section:'STA.8+000~10+000',distance:15,window:'23:00~05:00',windowEn:'23:00~05:00',restriction:'야간 작업만 허용',restrictionEn:'Night work only'},
  {section:'STA.14+000~15+500',distance:8,window:'02:00~04:30',windowEn:'02:00~04:30',restriction:'전차선 차단 필요',restrictionEn:'Catenary shutdown required'},
  {section:'STA.15+500~17+000',distance:25,window:'제한 없음',windowEn:'No restriction',restriction:'정상 작업 가능',restrictionEn:'Normal work allowed'},
  {section:'STA.17+000~18+500',distance:12,window:'23:00~05:00',windowEn:'23:00~05:00',restriction:'서행 운전 병행',restrictionEn:'Slow operation required'}
];

const SAFETY_RISKS = [
  {work:'NATM 터널 굴착',workEn:'NATM Tunnel Excavation',hazard:'낙반 및 붕괴 위험',hazardEn:'Rockfall & collapse',level:'veryhigh',measure:'천단보강볼트, 숏크리트 즉시 타설',measureEn:'Crown bolts, immediate shotcrete',regulation:'철도건설규칙 제45조',status:'inprogress'},
  {work:'궤도부설 작업',workEn:'Track Laying',hazard:'중량물 취급 부상',hazardEn:'Heavy object injuries',level:'high',measure:'장비 사용 의무화, 2인1조 작업',measureEn:'Mandatory equipment, 2-person teams',regulation:'산안법 제38조',status:'resolved'},
  {work:'전차선 작업',workEn:'Catenary Work',hazard:'감전 위험',hazardEn:'Electrocution risk',level:'veryhigh',measure:'정전 확인 후 접지, 절연장갑 착용',measureEn:'Power-off verify, grounding, insulated gloves',regulation:'철도안전법 제39조',status:'inprogress'},
  {work:'신호기 설치',workEn:'Signal Installation',hazard:'열차 접촉 위험',hazardEn:'Train contact risk',level:'high',measure:'운행선 차단, 안전펜스 설치',measureEn:'Track closure, safety fence',regulation:'철도안전법 제40조',status:'pending'},
  {work:'교량 상부공',workEn:'Bridge Superstructure',hazard:'추락 위험',hazardEn:'Fall risk',level:'high',measure:'안전난간 설치, 안전대 착용',measureEn:'Safety railing, harness',regulation:'산안법 제42조',status:'resolved'},
  {work:'터널 방수공',workEn:'Tunnel Waterproofing',hazard:'유해가스 질식',hazardEn:'Toxic gas asphyxiation',level:'medium',measure:'환기설비 가동, 가스측정',measureEn:'Ventilation, gas monitoring',regulation:'산안법 제618조',status:'inprogress'},
  {work:'노반 토공',workEn:'Earthwork',hazard:'지반 함몰',hazardEn:'Ground subsidence',level:'medium',measure:'굴착면 기울기 준수, 흙막이 설치',measureEn:'Slope compliance, retaining walls',regulation:'산안법 제339조',status:'resolved'},
  {work:'가시설 해체',workEn:'Temp Structure Removal',hazard:'구조물 전도',hazardEn:'Structure overturning',level:'high',measure:'해체계획서 작성, 장비 사용',measureEn:'Demolition plan, equipment use',regulation:'건설기술진흥법 제62조',status:'pending'}
];

const SAFETY_CHECKLIST = [
  {item:'천단부 안정성 확인',itemEn:'Crown stability check',checked:true},
  {item:'숏크리트 두께 측정 (t≥200mm)',itemEn:'Shotcrete thickness (t≥200mm)',checked:true},
  {item:'록볼트 설치 확인 (L=4.0m, 간격 1.2m)',itemEn:'Rockbolt check (L=4.0m, spacing 1.2m)',checked:true},
  {item:'환기상태 점검 (CO<30ppm)',itemEn:'Ventilation check (CO<30ppm)',checked:false},
  {item:'발파 안전거리 확인 (≥300m)',itemEn:'Blast safe distance (≥300m)',checked:true},
  {item:'막장면 지질 관찰 기록',itemEn:'Face geology observation log',checked:false},
  {item:'지보재 설치 상태 확인',itemEn:'Support material check',checked:true},
  {item:'용수 발생 여부 확인',itemEn:'Water inflow check',checked:false},
  {item:'계측기 데이터 확인 (내공변위, 천단침하)',itemEn:'Instrument data (convergence, settlement)',checked:true},
  {item:'비상대피로 확보 상태 확인',itemEn:'Emergency exit route check',checked:true}
];

const SAFETY_COST = {total:4200,items:[
  {cat:'NATM 터널',catEn:'NATM Tunnel',amount:1850,pct:44,color:'var(--danger)'},
  {cat:'교량',catEn:'Bridge',amount:820,pct:20,color:'var(--warning)'},
  {cat:'궤도',catEn:'Track',amount:630,pct:15,color:'var(--info)'},
  {cat:'전기',catEn:'Electrical',amount:480,pct:11,color:'var(--primary-600)'},
  {cat:'기타',catEn:'Others',amount:420,pct:10,color:'var(--gray-400)'}
]};

const GEO_PROFILE = [
  {station:'STA.8+000',nvalue:5,rock:'풍화토',rockEn:'Weathered Soil',structure:'터널(NATM)',structureEn:'Tunnel(NATM)',foundation:'말뚝기초',foundationEn:'Pile',risk:'높음',riskEn:'High',color:'#ef4444'},
  {station:'STA.9+500',nvalue:15,rock:'풍화암',rockEn:'Weathered Rock',structure:'터널(NATM)',structureEn:'Tunnel(NATM)',foundation:'직접기초',foundationEn:'Direct',risk:'보통',riskEn:'Medium',color:'#eab308'},
  {station:'STA.11+000',nvalue:35,rock:'연암',rockEn:'Soft Rock',structure:'터널(NATM)',structureEn:'Tunnel(NATM)',foundation:'직접기초',foundationEn:'Direct',risk:'낮음',riskEn:'Low',color:'#22c55e'},
  {station:'STA.12+500',nvalue:50,rock:'경암',rockEn:'Hard Rock',structure:'터널(NATM)',structureEn:'Tunnel(NATM)',foundation:'직접기초',foundationEn:'Direct',risk:'매우낮음',riskEn:'Very Low',color:'#16a34a'},
  {station:'STA.14+000',nvalue:8,rock:'풍화토',rockEn:'Weathered Soil',structure:'교량',structureEn:'Bridge',foundation:'말뚝기초',foundationEn:'Pile',risk:'높음',riskEn:'High',color:'#ef4444'},
  {station:'STA.15+500',nvalue:20,rock:'풍화암',rockEn:'Weathered Rock',structure:'성토',structureEn:'Embankment',foundation:'직접기초',foundationEn:'Direct',risk:'보통',riskEn:'Medium',color:'#eab308'},
  {station:'STA.17+000',nvalue:12,rock:'충적토',rockEn:'Alluvial Soil',structure:'교량',structureEn:'Bridge',foundation:'말뚝기초',foundationEn:'Pile',risk:'높음',riskEn:'High',color:'#ef4444'},
  {station:'STA.18+500',nvalue:30,rock:'연암',rockEn:'Soft Rock',structure:'절토',structureEn:'Cut',foundation:'직접기초',foundationEn:'Direct',risk:'낮음',riskEn:'Low',color:'#22c55e'}
];

const GEO_IMPACT = [
  {station:'STA.8+000',issue:'풍화토 구간 N값 예상보다 낮음',issueEn:'N-value lower than expected',impact:'파일 길이 증가 12m→18m',impactEn:'Pile length 12m→18m',schedule:'+2주',scheduleEn:'+2 weeks',cost:'+3.2억원',costEn:'+320M KRW'},
  {station:'STA.14+000',issue:'풍화토 연약지반',issueEn:'Soft ground in weathered soil',impact:'지반개량 추가',impactEn:'Ground improvement added',schedule:'+4주',scheduleEn:'+4 weeks',cost:'+8.5억원',costEn:'+850M KRW'}
];

const QA_RESPONSES = {
  '죽령터널 NATM 굴착 총 연장과 ㎥당 단가는?':{
    answer:'죽령터널 NATM 굴착 총 물량은 623,000㎥이며, ㎥당 단가는 11,753원입니다. 총 금액은 약 73.2억원으로, 전체 공사비(2,771억원)의 26.4%를 차지합니다.',
    answerEn:'NATM excavation total: 623,000㎥, unit price: 11,753 KRW/㎥. Total ~7.32B KRW, 26.4% of contract (277.1B KRW).',
    sources:['공사비_내역서_3공구_v5.xlsx — WBS 1-1-10-40-20','죽령터널_본선_v3.2.ifc'],confidence:'high',engine:'Math Engine + IFC Parser'},
  '곡선 반경 최소값 기준은?':{
    answer:'KDS 47 10 05에 따르면, 설계속도 250km/h 기준 곡선반경 최소값은 R≥2,000m입니다. 본 프로젝트 STA.15+200 구간의 실측값은 R=2,200m으로 기준을 충족합니다.',
    answerEn:'Per KDS 47 10 05, min curve radius at 250km/h is R≥2,000m. STA.15+200 actual R=2,200m meets standard.',
    sources:['KDS_47_철도설계기준.pdf — 제10장','Design Intelligence 검토 결과'],confidence:'high',engine:'Rule-as-Code + LLM'},
  '설계변경 시 계약 조항은?':{
    answer:'설계변경에 관한 계약 조항은 「공사계약일반조건」 제19조에 규정되어 있습니다. 설계변경 사유 발생 시 감독관은 30일 이내 설계변경을 하여야 하며, 공사금액 조정은 제19조의2에 따릅니다.',
    answerEn:'Design change provisions in General Contract Conditions Art.19. Supervisor must process within 30 days, cost per Art.19-2.',
    sources:['공사계약일반조건 제19조','조달청 계약예규'],confidence:'high',engine:'Rule-as-Code + LLM'},
  '전차선 작업 시 안전 기준은?':{
    answer:'전차선 작업 시 「철도안전법」 제39조에 따라 반드시 정전 확인 후 접지 작업을 실시해야 하며, 절연장갑(1kV 이상) 착용이 의무입니다.',
    answerEn:'Per Railway Safety Act Art.39, catenary work requires verified power shutdown, grounding, and insulated gloves (≥1kV).',
    sources:['철도안전법 제39조','철도안전법_시행규칙.pdf'],confidence:'high',engine:'Rule-as-Code + LLM'}
};
const QA_SUGGESTED=['죽령터널 NATM 굴착 총 연장과 ㎥당 단가는?','곡선 반경 최소값 기준은?','설계변경 시 계약 조항은?','전차선 작업 시 안전 기준은?'];

const USERS_DATA = [
  {name:'박준혁',email:'reviewer@kr.go.kr',role:'reviewer',org:'국가철도공단',status:'active',lastLogin:'2026-03-16 09:30'},
  {name:'김설계',email:'designer@yusin.co.kr',role:'designer',org:'유신엔지니어링',status:'active',lastLogin:'2026-03-16 08:45'},
  {name:'이시공',email:'constructor@daewoo.co.kr',role:'constructor',org:'대우건설',status:'active',lastLogin:'2026-03-15 17:20'},
  {name:'정안전',email:'safety@kr.go.kr',role:'reviewer',org:'국가철도공단',status:'active',lastLogin:'2026-03-16 09:10'},
  {name:'최감리',email:'manager@samahn.co.kr',role:'designer',org:'삼안기술',status:'active',lastLogin:'2026-03-15 16:55'},
  {name:'강연구',email:'research@doaz.co.kr',role:'admin',org:'Doaz Inc.',status:'active',lastLogin:'2026-03-16 10:00'}
];

const VIEW_TITLES = {
  'dashboard':['통합 대시보드','Dashboard'],'bimhub':['BIM 모델 허브','BIM Model Hub'],
  'bimqa':['BIM Q&A 봇','BIM Q&A Bot'],'ifc-qaqc':['IFC QA/QC','IFC QA/QC'],
  'cost-ai':['Cost AI (5D)','Cost AI (5D)'],'design-intel':['Design Intelligence','Design Intelligence'],
  'schedule-rail':['ScheduleAI Rail','ScheduleAI Rail'],'safety-rail':['Safety AIgent Rail','Safety AIgent Rail'],
  'geo-rail':['GeoAI Rail','GeoAI Rail'],'admin-users':['사용자 관리','User Management'],
  'project-settings':['프로젝트 설정','Project Settings']
};

// 공사비내역서 기반 상세 원가 데이터 (6공구 실데이터 기반 3공구 추정)
const COST_DETAIL = {
  summary:{
    projectName:'중앙선(도담~영천) 복선전철 제3공구',
    totalAmount:277100,// 백만원
    materialPct:35.8,laborPct:26.3,expensePct:37.9,
    totalItems:3017, leafItems:1613
  },
  majorCategories:[
    {name:'NATM 터널',nameEn:'NATM Tunnel',amount:73100,pct:26.4,material:34200,labor:28500,expense:10400,items:487},
    {name:'토공',nameEn:'Earthwork',amount:24800,pct:8.9,material:9400,labor:6300,expense:9100,items:312},
    {name:'궤도',nameEn:'Track',amount:21200,pct:7.7,material:18200,labor:2500,expense:500,items:156},
    {name:'교량',nameEn:'Bridge',amount:11100,pct:4.0,material:5600,labor:3900,expense:1600,items:284},
    {name:'전기/신호',nameEn:'Elec/Signal',amount:21400,pct:7.7,material:12800,labor:5100,expense:3500,items:198},
    {name:'건축',nameEn:'Architecture',amount:8500,pct:3.1,material:5300,labor:3100,expense:100,items:124},
    {name:'가시설',nameEn:'Temporary',amount:4200,pct:1.5,material:1900,labor:1400,expense:900,items:89},
    {name:'간접비 등',nameEn:'Overhead etc.',amount:112800,pct:40.7,material:0,labor:0,expense:112800,items:0}
  ],
  // 6공구 실데이터 vs 3공구 추정 비교 (유사 항목 단가 비교)
  benchmarkItems:[
    {item:'토사깎기(대규모)',itemEn:'Earth Cutting(Large)',unit:'㎥',sec3Price:8750,sec6Price:8420,marketAvg:8580,diff:'+3.9%',flag:'normal'},
    {item:'암깎기(풍화암)',itemEn:'Rock Cutting(WR)',unit:'㎥',sec3Price:12400,sec6Price:11980,marketAvg:12150,diff:'+2.1%',flag:'normal'},
    {item:'NATM 굴착(경암)',itemEn:'NATM Excav.(Hard)',unit:'㎥',sec3Price:11753,sec6Price:11290,marketAvg:11500,diff:'+2.2%',flag:'normal'},
    {item:'NATM 굴착(연암)',itemEn:'NATM Excav.(Soft)',unit:'㎥',sec3Price:9819,sec6Price:9450,marketAvg:9600,diff:'+2.3%',flag:'normal'},
    {item:'터널 숏크리트(t=200)',itemEn:'Shotcrete(t=200)',unit:'㎡',sec3Price:28600,sec6Price:24200,marketAvg:24800,diff:'+18.2%',flag:'danger'},
    {item:'터널 록볼트(L=4.0m)',itemEn:'Rockbolt(L=4.0m)',unit:'본',sec3Price:45200,sec6Price:42000,marketAvg:41500,diff:'+7.6%',flag:'warning'},
    {item:'터널 라이닝(t=400)',itemEn:'Lining(t=400)',unit:'㎥',sec3Price:185000,sec6Price:178000,marketAvg:180000,diff:'+2.8%',flag:'normal'},
    {item:'콘크리트궤도 부설',itemEn:'Concrete Track',unit:'m',sec3Price:171000,sec6Price:165000,marketAvg:168000,diff:'+1.8%',flag:'normal'},
    {item:'PSC-I거더 가설',itemEn:'PSC-I Girder',unit:'m',sec3Price:1450000,sec6Price:1380000,marketAvg:1410000,diff:'+2.8%',flag:'normal'},
    {item:'강관파일(SDA+T4)',itemEn:'Steel Pipe Pile',unit:'m',sec3Price:285000,sec6Price:312000,marketAvg:298000,diff:'-4.4%',flag:'good'},
    {item:'전차선로(AT급전)',itemEn:'Catenary(AT)',unit:'km',sec3Price:85000000,sec6Price:82000000,marketAvg:83500000,diff:'+1.8%',flag:'normal'},
    {item:'신호설비(ATP/ATO)',itemEn:'Signal(ATP/ATO)',unit:'식',sec3Price:1250000000,sec6Price:1180000000,marketAvg:1220000000,diff:'+2.5%',flag:'normal'}
  ],
  // 원가절감 AI 인사이트
  insights:[
    {title:'터널 숏크리트 단가 이상',titleEn:'Shotcrete Price Anomaly',
     desc:'3공구 숏크리트 단가 28,600원/㎡은 6공구 대비 18.2% 높으며, 시장 평균(24,800원) 대비 15.3% 초과. 총 48,500㎡ 적용 시 약 18.4억원 차이.',
     descEn:'Section 3 shotcrete ₩28,600/㎡ is 18.2% above Section 6 and 15.3% above market avg. Total 48,500㎡ = ~₩1.84B difference.',
     saving:1840,savingLabel:'약 18.4억원 절감 가능',savingLabelEn:'~₩1.84B potential savings',
     action:'단가 협상 또는 재견적 권고',actionEn:'Price renegotiation or re-estimation recommended',
     priority:'high'},
    {title:'록볼트 단가 검토',titleEn:'Rockbolt Price Review',
     desc:'록볼트 단가 45,200원/본은 6공구(42,000원) 대비 7.6% 높음. 12,400본 적용 시 약 3.97억원 차이.',
     descEn:'Rockbolt ₩45,200/ea is 7.6% above Section 6 (₩42,000). 12,400 ea = ~₩397M difference.',
     saving:397,savingLabel:'약 4.0억원 절감 가능',savingLabelEn:'~₩397M potential savings',
     action:'시장단가 대비 적정성 검토',actionEn:'Review market price adequacy',
     priority:'medium'},
    {title:'강관파일 단가 우수',titleEn:'Steel Pipe Pile Good Price',
     desc:'강관파일 단가 285,000원/m은 6공구(312,000원) 대비 8.7% 저렴. 시장 평균(298,000원)보다도 4.4% 낮아 원가경쟁력 확보.',
     descEn:'Steel pipe pile ₩285,000/m is 8.7% below Section 6 (₩312,000) and 4.4% below market.',
     saving:0,savingLabel:'단가 경쟁력 확보',savingLabelEn:'Price competitive',
     action:'우수 사례로 타 공종 벤치마킹',actionEn:'Benchmark for other work types',
     priority:'good'},
    {title:'총 원가절감 잠재액',titleEn:'Total Savings Potential',
     desc:'AI 분석 결과 이상단가 항목 교정 시 총 약 22.4억원(직접공사비의 1.4%) 절감 가능. 터널 공종에서 가장 큰 절감 기회.',
     descEn:'AI analysis: correcting anomalous prices could save ~₩2.24B (1.4% of direct cost). Tunnel work has largest opportunity.',
     saving:2237,savingLabel:'총 약 22.4억원 절감 잠재',savingLabelEn:'~₩2.24B total potential',
     action:'원가검토위원회 상정 권고',actionEn:'Recommend cost review committee agenda',
     priority:'high'}
  ]
};

const COST_DIST = [
  {label:'NATM 터널',labelEn:'NATM Tunnel',amount:731,pct:26.4,color:'var(--danger)'},
  {label:'토공',labelEn:'Earthwork',amount:248,pct:8.9,color:'var(--warning)'},
  {label:'궤도',labelEn:'Track',amount:212,pct:7.7,color:'var(--info)'},
  {label:'교량',labelEn:'Bridge',amount:111,pct:4.0,color:'var(--primary-600)'},
  {label:'전기/신호',labelEn:'Elec/Signal',amount:214,pct:7.7,color:'#8b5cf6'},
  {label:'기타',labelEn:'Others',amount:1255,pct:45.3,color:'var(--gray-400)'}
];

const WBS_TOP = [
  {code:'1-1-10-40',name:'NATM 터널',nameEn:'NATM Tunnel',amount:12636},
  {code:'1-1-20-10',name:'콘크리트궤도',nameEn:'Concrete Track',amount:2120},
  {code:'1-1-10-10',name:'토사깎기',nameEn:'Earth Cutting',amount:1619},
  {code:'1-4-10-10',name:'신호설비',nameEn:'Signal Equipment',amount:1250},
  {code:'1-2-10',name:'교량공',nameEn:'Bridge Work',amount:1112}
];

// ─── HELPERS ─────────────────────────────────────────────────
const ko=()=>currentLang==='ko';
function statusBadge(s){
  const m={approved:['승인됨','Approved','var(--success-light)','var(--success)'],review:['검토중','Review','var(--warning-light)','var(--warning)'],indexed:['색인완료','Indexed','var(--info-light)','var(--info)'],active:['활성','Active','var(--success-light)','var(--success)'],inactive:['비활성','Inactive','var(--gray-100)','var(--gray-500)']};
  const v=m[s]||['','','var(--gray-100)','var(--gray-500)'];
  return '<span class="status-badge" style="background:'+v[2]+';color:'+v[3]+'">'+( ko()?v[0]:v[1])+'</span>';
}
function severityBadge(sev,sevEn){
  var txt=ko()?sev:(sevEn||sev);
  var c=sev==='높음'?'var(--danger)':sev==='보통'?'var(--warning)':'var(--info)';
  var bg=sev==='높음'?'var(--danger-light)':sev==='보통'?'var(--warning-light)':'var(--info-light)';
  return '<span class="status-badge" style="background:'+bg+';color:'+c+'">'+txt+'</span>';
}
function riskBadge(level){
  var m={veryhigh:['매우높음','Very High','very-high'],high:['높음','High','high'],medium:['보통','Medium','medium'],low:['낮음','Low','low']};
  var v=m[level]||m.medium;
  return '<span class="risk-level '+v[2]+'">'+(ko()?v[0]:v[1])+'</span>';
}
function safetyStatusBadge(s){
  var m={resolved:['조치완료','Resolved','var(--success-light)','var(--success)'],inprogress:['진행중','In Progress','var(--warning-light)','var(--warning)'],pending:['대기','Pending','var(--gray-100)','var(--gray-500)']};
  var v=m[s]||m.pending;
  return '<span class="status-badge" style="background:'+v[2]+';color:'+v[3]+'">'+(ko()?v[0]:v[1])+'</span>';
}
function scheduleStatusBadge(s){
  var m={inprogress:['진행중','In Progress','var(--primary-50)','var(--primary-700)'],completed:['완료','Completed','var(--success-light)','var(--success)'],waiting:['대기','Waiting','var(--gray-100)','var(--gray-500)']};
  var v=m[s]||m.waiting;
  return '<span class="status-badge" style="background:'+v[2]+';color:'+v[3]+'">'+(ko()?v[0]:v[1])+'</span>';
}
function designResultBadge(r){
  var m={pass:['적합','Pass','var(--success-light)','var(--success)'],warning:['주의','Warning','var(--warning-light)','var(--warning)'],fail:['부적합','Fail','var(--danger-light)','var(--danger)']};
  var v=m[r]||m.pass;
  return '<span class="status-badge" style="background:'+v[2]+';color:'+v[3]+'">'+(ko()?v[0]:v[1])+'</span>';
}
function fmtN(n){return formatNumber(n);}
function fmtD(d){return formatDate(d,'short');}

// ─── CORE FUNCTIONS ──────────────────────────────────────────
function simulateLogin(){
  var btn=document.getElementById('login-btn');
  if(btn) btn.textContent=t('login.loading');
  setTimeout(function(){
    document.getElementById('login-screen').style.display='none';
    document.getElementById('main-app').style.display='grid';
    renderAll();
  },800);
}
function skipLogin(){simulateLogin();}

var currentView='dashboard';
function switchView(viewId){
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active');});
  var el=document.getElementById('view-'+viewId);
  if(el) el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active');});
  var nav=document.getElementById('nav-'+viewId);
  if(nav) nav.classList.add('active');
  var titles=VIEW_TITLES[viewId];
  if(titles){
    var tb=document.getElementById('topbar-title');
    if(tb) tb.textContent=ko()?titles[0]:titles[1];
  }
  currentView=viewId;
  renderView(viewId);
}

function renderView(viewId){
  var renderers={
    'dashboard':renderDashboard,'bimhub':renderBIMHub,'bimqa':renderQAWelcome,
    'ifc-qaqc':renderQAQCContent,'cost-ai':renderCostContent,'design-intel':renderDesignContent,
    'schedule-rail':renderScheduleContent,'safety-rail':renderSafetyContent,'geo-rail':renderGeoContent,
    'admin-users':renderUsersTable,'project-settings':renderProjectSettings
  };
  if(renderers[viewId]) renderers[viewId]();
}

function renderAll(){
  renderDashboard();
  updateStaticI18n();
}
function rerenderAll(){
  updateStaticI18n();
  var titles=VIEW_TITLES[currentView];
  if(titles){
    var tb=document.getElementById('topbar-title');
    if(tb) tb.textContent=ko()?titles[0]:titles[1];
  }
  renderView(currentView);
}

// ─── PROJECT SELECTOR ────────────────────────────────────────
function toggleProjectDrop(){
  var dd=document.getElementById('project-dropdown');
  dd.style.display=dd.style.display==='none'?'block':'none';
}
function selectProject(idx){
  currentProject=idx;
  document.getElementById('current-project-name').textContent=PROJECTS[idx].name;
  document.getElementById('project-dropdown').style.display='none';
  document.querySelectorAll('.project-dropdown-item').forEach(function(el,i){el.classList.toggle('active',i===idx);});
}

// ─── NOTIFICATIONS ───────────────────────────────────────────
function toggleNotifications(){
  var p=document.getElementById('notification-panel');
  p.style.display=p.style.display==='none'?'block':'none';
  renderNotifications();
}
function renderNotifications(){
  var list=document.getElementById('notif-list');
  if(!list) return;
  var colors={danger:'var(--danger)',warning:'var(--warning)',info:'var(--info)',success:'var(--success)'};
  var icons={danger:'!',warning:'⚠',info:'ℹ',success:'✓'};
  list.innerHTML=NOTIFICATIONS.map(function(n){
    return '<div class="ai-alert-item" style="border-left-color:'+colors[n.type]+';'+(n.read?'opacity:0.6':'')+'">'+
      '<div class="ai-alert-icon" style="background:'+colors[n.type]+'20;color:'+colors[n.type]+'">'+icons[n.type]+'</div>'+
      '<div class="ai-alert-body"><div class="ai-alert-desc" style="white-space:normal">'+(ko()?n.msg:n.msgEn)+'</div></div>'+
      '<div class="ai-alert-time">'+(ko()?n.time:n.timeEn)+'</div></div>';
  }).join('');
}
function markAllRead(){
  NOTIFICATIONS.forEach(function(n){n.read=true;});
  var badge=document.getElementById('notif-badge');
  if(badge) badge.style.display='none';
  renderNotifications();
}

// ─── COMMAND PALETTE ─────────────────────────────────────────
function openCommandPalette(){
  document.getElementById('cmd-overlay').style.display='flex';
  var inp=document.getElementById('cmd-input');
  inp.value=''; inp.focus();
  searchCommands('');
}
function closeCommandPalette(){document.getElementById('cmd-overlay').style.display='none';}
document.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();openCommandPalette();}
  if(e.key==='Escape') closeCommandPalette();
});

function searchCommands(q){
  var el=document.getElementById('cmd-results');
  var items=[
    {label:t('nav.dashboard'),view:'dashboard',icon:'i-grid'},
    {label:t('nav.bimhub'),view:'bimhub',icon:'i-box'},
    {label:t('nav.bimqa'),view:'bimqa',icon:'i-message'},
    {label:t('nav.ifc-qaqc'),view:'ifc-qaqc',icon:'i-check'},
    {label:t('nav.cost-ai'),view:'cost-ai',icon:'i-bar-chart'},
    {label:t('nav.design-intel'),view:'design-intel',icon:'i-cpu'},
    {label:t('nav.schedule-rail'),view:'schedule-rail',icon:'i-calendar'},
    {label:t('nav.safety-rail'),view:'safety-rail',icon:'i-shield'},
    {label:t('nav.geo-rail'),view:'geo-rail',icon:'i-map'},
    {label:'KDS 47 철도설계기준',view:'design-intel',icon:'i-book'},
    {label:'IFC QA/QC 검증 실행',view:'ifc-qaqc',icon:'i-check'},
    {label:'설계변경 영향분석',view:'cost-ai',icon:'i-bar-chart'}
  ];
  var ql=q.toLowerCase();
  var filtered=q?items.filter(function(i){return i.label.toLowerCase().indexOf(ql)>=0;}):items;
  el.innerHTML='<div style="padding:8px 16px;font-size:11px;color:var(--gray-400);text-transform:uppercase">'+(q?t('cmd.results'):t('cmd.quicknav'))+'</div>'+
    filtered.map(function(i){return '<div style="display:flex;align-items:center;gap:10px;padding:10px 16px;cursor:pointer;border-radius:var(--r-md);font-size:13px;color:var(--gray-700)" onmouseover="this.style.background=\'var(--gray-100)\'" onmouseout="this.style.background=\'\'" onclick="switchView(\''+i.view+'\');closeCommandPalette()">'+
      '<svg style="width:16px;height:16px;color:var(--gray-400)"><use href="#'+i.icon+'"/></svg>'+i.label+'</div>';}).join('');
}

function toggleProfileMenu(){}

// ─── DASHBOARD ───────────────────────────────────────────────
function renderDashboard(){
  renderEngineMonitor();renderAIAlerts();renderPhaseTimeline();
  renderModuleQuickLaunch();renderCostDistribution();renderActivityLog();renderWBSSummary();
  var po=document.getElementById('phase-overall');
  if(po) po.textContent=t('dash.phase.overall')+': 38%';
}

function renderEngineMonitor(){
  var el=document.getElementById('engine-monitor'); if(!el) return;
  var html='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">';
  ENGINE_STATUS.forEach(function(e){
    var sc={active:['var(--success)','enginePulse 2s infinite'],idle:['var(--gray-400)','none'],processing:['var(--warning)','enginePulse 2s infinite']};
    var s=sc[e.status]||sc.idle;
    var slabel={active:t('dash.engine.status.active'),idle:t('dash.engine.status.idle'),processing:t('dash.engine.status.processing')};
    html+='<div style="padding:12px 14px;border:1px solid var(--gray-200);border-radius:var(--r-md);display:flex;align-items:center;gap:10px">'+
      '<div style="width:8px;height:8px;border-radius:50%;background:'+s[0]+';flex-shrink:0;animation:'+s[1]+'"></div>'+
      '<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600;color:var(--gray-800)">'+e.name+'</div>'+
      '<div style="font-size:11px;color:var(--gray-500);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(ko()?e.detail:e.detailEn)+'</div></div>'+
      '<span class="status-badge" style="font-size:10px;padding:2px 6px;background:'+s[0]+'20;color:'+s[0]+'">'+slabel[e.status]+'</span></div>';
  });
  html+='</div><style>@keyframes enginePulse{0%,100%{opacity:1}50%{opacity:.4}}</style>';
  el.innerHTML=html;
}

function renderAIAlerts(){
  var el=document.getElementById('ai-alerts-panel'); if(!el) return;
  var colors={danger:'var(--danger)',warning:'var(--warning)',info:'var(--info)',success:'var(--success)'};
  var icons={danger:'!',warning:'⚠',info:'ℹ',success:'✓'};
  el.innerHTML=NOTIFICATIONS.map(function(n){
    return '<div class="ai-alert-item" style="border-left-color:'+colors[n.type]+';margin-bottom:8px">'+
      '<div class="ai-alert-icon" style="background:'+colors[n.type]+'20;color:'+colors[n.type]+'">'+icons[n.type]+'</div>'+
      '<div class="ai-alert-body"><div class="ai-alert-desc" style="white-space:normal">'+(ko()?n.msg:n.msgEn)+'</div></div>'+
      '<div class="ai-alert-time">'+(ko()?n.time:n.timeEn)+'</div></div>';
  }).join('');
}

function renderPhaseTimeline(){
  var el=document.getElementById('phase-timeline'); if(!el) return;
  el.innerHTML=CM_PHASES.map(function(p){
    var tag=p.status==='done'?t('phase.done'):p.status==='active'?t('phase.active'):t('phase.wait');
    return '<div class="phase-row"><div class="ph-label'+(p.status==='active'?' cur':'')+'">'+t(p.key)+'</div>'+
      '<div class="ph-track"><div class="ph-fill '+p.status+'" style="width:'+p.pct+'%"></div></div>'+
      '<div class="ph-pct">'+p.pct+'%</div><div class="ph-tag '+p.status+'">'+tag+'</div></div>';
  }).join('');
}

function renderModuleQuickLaunch(){
  var el=document.getElementById('module-quick-launch'); if(!el) return;
  var mods=[
    {abbr:'QC',color:'#2563eb',view:'ifc-qaqc',key:'mod.ifc-qaqc'},
    {abbr:'5D',color:'#7c3aed',view:'cost-ai',key:'mod.cost-ai'},
    {abbr:'DI',color:'#0891b2',view:'design-intel',key:'mod.design-intel'},
    {abbr:'SC',color:'#059669',view:'schedule-rail',key:'mod.schedule-rail'},
    {abbr:'SF',color:'#dc2626',view:'safety-rail',key:'mod.safety-rail'},
    {abbr:'GE',color:'#d97706',view:'geo-rail',key:'mod.geo-rail'}
  ];
  el.innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+mods.map(function(m){
    return '<div style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--gray-200);border-radius:var(--r-md);cursor:pointer;transition:all 0.15s" onmouseover="this.style.borderColor=\''+m.color+'\';this.style.background=\''+m.color+'08\'" onmouseout="this.style.borderColor=\'var(--gray-200)\';this.style.background=\'transparent\'" onclick="switchView(\''+m.view+'\')">'+
      '<div style="width:36px;height:36px;border-radius:8px;background:'+m.color+'12;color:'+m.color+';display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;letter-spacing:-0.5px">'+m.abbr+'</div>'+
      '<div style="font-size:12px;font-weight:600;color:var(--gray-700);line-height:1.3">'+t(m.key)+'</div></div>';
  }).join('')+'</div>';
}

function renderCostDistribution(){
  var el=document.getElementById('cost-distribution'); if(!el) return;
  el.innerHTML=COST_DIST.map(function(c){
    return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">'+
      '<span style="color:var(--gray-700)">'+(ko()?c.label:c.labelEn)+'</span>'+
      '<span style="color:var(--gray-500)">'+c.amount+(ko()?'억':'B')+' ('+c.pct+'%)</span></div>'+
      '<div style="height:8px;background:var(--gray-100);border-radius:4px;overflow:hidden">'+
      '<div style="height:100%;width:'+(c.pct/45.3*100)+'%;background:'+c.color+';border-radius:4px"></div></div></div>';
  }).join('');
}

function renderActivityLog(){
  var el=document.getElementById('activity-log'); if(!el) return;
  el.innerHTML='<div class="activity-list">'+ACTIVITY_LOG.map(function(a){
    return '<div class="activity-item"><div class="activity-dot" style="background:'+a.color+'"></div>'+
      '<div class="activity-content"><div class="activity-text">'+(ko()?a.text:a.textEn)+'</div>'+
      '<div class="activity-time">'+a.time+'</div></div></div>';
  }).join('')+'</div>';
}

function renderWBSSummary(){
  var el=document.getElementById('wbs-summary'); if(!el) return;
  el.innerHTML='<table style="width:100%;font-size:13px;border-collapse:collapse">'+
    '<tr style="border-bottom:2px solid var(--gray-200)"><th style="text-align:left;padding:8px;font-size:11px;color:var(--gray-500)">WBS</th>'+
    '<th style="text-align:left;padding:8px;font-size:11px;color:var(--gray-500)">'+(ko()?'항목':'Item')+'</th>'+
    '<th style="text-align:right;padding:8px;font-size:11px;color:var(--gray-500)">'+(ko()?'금액(백만원)':'Amount(M)')+'</th></tr>'+
    WBS_TOP.map(function(w){
      return '<tr style="border-bottom:1px solid var(--gray-100)"><td style="padding:8px;color:var(--gray-500);font-size:12px">'+w.code+'</td>'+
        '<td style="padding:8px;color:var(--gray-700)">'+(ko()?w.name:w.nameEn)+'</td>'+
        '<td style="padding:8px;text-align:right;font-weight:600;color:var(--gray-800)">'+fmtN(w.amount)+'</td></tr>';
    }).join('')+'</table>';
}

// ─── BIM HUB ─────────────────────────────────────────────────
var bimCat='all';
function renderBIMHub(){
  var tabs=document.getElementById('bimhub-tabs');
  if(tabs){
    var cats=[['all','bimhub.cat.all'],['ifc','bimhub.cat.ifc'],['design','bimhub.cat.design'],['regulation','bimhub.cat.regulation'],['cost','bimhub.cat.cost']];
    tabs.innerHTML=cats.map(function(c){return '<button class="store-tab'+(bimCat===c[0]?' active':'')+'" onclick="bimCat=\''+c[0]+'\';renderBIMHub()">'+t(c[1])+'</button>';}).join('');
  }
  var tbl=document.getElementById('bimhub-table'); if(!tbl) return;
  var files=bimCat==='all'?BIM_HUB_FILES:BIM_HUB_FILES.filter(function(f){return f.cat===bimCat;});
  tbl.innerHTML='<table class="dochub-table"><thead><tr><th>'+t('bimhub.col.status')+'</th><th>'+t('bimhub.col.name')+'</th><th>'+t('bimhub.col.type')+'</th>'+
    '<th>'+t('bimhub.col.size')+'</th><th>'+t('bimhub.col.modified')+'</th><th>'+t('bimhub.col.uploader')+'</th><th>'+t('bimhub.col.action')+'</th></tr></thead><tbody>'+
    files.map(function(f){
      return '<tr class="dochub-row"><td>'+statusBadge(f.status)+'</td><td style="font-weight:500">'+f.name+'</td>'+
        '<td><span class="doc-type-badge" style="background:var(--primary-50);color:var(--primary-600)">'+f.type+'</span></td>'+
        '<td>'+f.size+'</td><td>'+fmtD(f.date)+'</td><td>'+f.uploader+'</td>'+
        '<td><button class="btn btn-outline" style="padding:4px 10px;font-size:11px"><svg style="width:14px;height:14px"><use href="#i-download"/></svg></button></td></tr>';
    }).join('')+'</tbody></table>';
}

// ─── BIM Q&A BOT ─────────────────────────────────────────────
function renderQAWelcome(){
  var el=document.getElementById('qa-welcome'); if(!el) return;
  el.innerHTML='<div style="text-align:center;padding:40px 20px">'+
    '<div style="font-size:48px;margin-bottom:16px">&#129302;</div>'+
    '<h3 style="margin-bottom:8px;color:var(--gray-800)">'+t('qa.welcome')+'</h3>'+
    '<p style="color:var(--gray-500);font-size:13px;margin-bottom:24px">&#128218; 47 '+t('qa.indexed')+'</p>'+
    '<div style="font-size:12px;color:var(--gray-500);margin-bottom:12px">'+t('qa.suggest')+'</div>'+
    '<div class="qa-suggest-chips" style="justify-content:center">'+
    QA_SUGGESTED.map(function(q){return '<span class="qa-chip" onclick="document.getElementById(\'qa-input\').value=\''+q.replace(/'/g,"\\'")+'\';sendQA()">'+q+'</span>';}).join('')+
    '</div></div>';
}

function sendQA(){
  var inp=document.getElementById('qa-input');
  var q=inp.value.trim(); if(!q) return;
  inp.value='';
  var chat=document.getElementById('qa-chat');
  var welcome=document.getElementById('qa-welcome');
  if(welcome) welcome.style.display='none';
  chat.innerHTML+='<div class="qa-msg user"><div class="qa-msg-content">'+q+'</div></div>';
  var typingId='typing-'+Date.now();
  chat.innerHTML+='<div class="qa-msg bot" id="'+typingId+'"><div class="qa-msg-content" style="color:var(--gray-400)">&#11044; &#11044; &#11044;</div></div>';
  chat.scrollTop=chat.scrollHeight;
  var resp=null;
  var keys=Object.keys(QA_RESPONSES);
  for(var ki=0;ki<keys.length;ki++){
    var key=keys[ki];
    if(q.indexOf(key.substring(0,8))>=0||key.indexOf(q.substring(0,8))>=0){resp=QA_RESPONSES[key];break;}
  }
  if(!resp){
    resp={answer:'해당 질문에 대해 프로젝트 데이터를 분석 중입니다. 현재 색인된 47건의 문서와 IFC 모델 데이터를 기반으로 답변을 준비하고 있습니다.',
      answerEn:'Analyzing project data. Preparing answer based on 47 indexed documents and IFC model data.',
      sources:['프로젝트 문서 DB','IFC 모델 데이터'],confidence:'medium',engine:'LLM Reasoning'};
  }
  setTimeout(function(){
    var te=document.getElementById(typingId);
    if(!te) return;
    var answer=ko()?resp.answer:resp.answerEn;
    var confLabel={high:t('qa.confidence.high'),medium:t('qa.confidence.medium'),low:t('qa.confidence.low')};
    var confColor=resp.confidence==='high'?'var(--success)':'var(--warning)';
    te.innerHTML='<div class="qa-msg-content"><div style="margin-bottom:8px">'+answer+'</div>'+
      '<div style="font-size:11px;color:var(--gray-500);border-top:1px solid var(--gray-200);padding-top:8px;margin-top:8px">'+
      '<div><strong>'+t('qa.sources')+':</strong> '+resp.sources.join(', ')+'</div>'+
      '<div style="margin-top:4px"><strong>'+t('qa.confidence.label')+':</strong> <span style="color:'+confColor+'">'+confLabel[resp.confidence]+'</span>'+
      ' · <strong>'+t('qa.engine')+':</strong> '+resp.engine+'</div></div></div>';
    chat.scrollTop=chat.scrollHeight;
  },1500);
}

// ─── IFC QA/QC ───────────────────────────────────────────────
var qaqcRan=false;
function renderQAQCContent(){
  var el=document.getElementById('qaqc-content'); if(!el) return;
  el.innerHTML='<div style="margin-bottom:20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">'+
    '<div class="form-group" style="margin:0;flex:1;min-width:200px"><label class="form-label">'+t('qaqc.upload')+'</label>'+
    '<select class="form-select"><option>죽령터널_본선_v3.2.ifc (487 MB)</option><option>교량#3_상부공_v2.1.ifc (124 MB)</option><option>궤도부설_선형_v1.8.ifc (95 MB)</option></select></div>'+
    '<button class="btn btn-primary" onclick="runQAQC()" style="margin-top:20px"><svg style="width:16px;height:16px"><use href="#i-play"/></svg> '+t('qaqc.run')+'</button></div>'+
    '<div id="qaqc-progress" style="display:none;margin-bottom:20px"><div style="font-size:13px;color:var(--gray-600);margin-bottom:8px">'+t('qaqc.running')+'</div>'+
    '<div style="height:8px;background:var(--gray-100);border-radius:4px;overflow:hidden"><div id="qaqc-bar" style="height:100%;width:0%;background:var(--primary-600);border-radius:4px;transition:width 0.1s"></div></div>'+
    '<div id="qaqc-pct" style="font-size:11px;color:var(--gray-500);margin-top:4px">0%</div></div>'+
    '<div id="qaqc-results" style="display:'+(qaqcRan?'block':'none')+'">'+(qaqcRan?getQAQCResultsHTML():'')+'</div>';
}

function runQAQC(){
  var prog=document.getElementById('qaqc-progress');
  var bar=document.getElementById('qaqc-bar');
  var pct=document.getElementById('qaqc-pct');
  var res=document.getElementById('qaqc-results');
  prog.style.display='block'; res.style.display='none';
  var p=0;
  var iv=setInterval(function(){
    p+=Math.random()*8+2; if(p>100) p=100;
    bar.style.width=p+'%'; pct.textContent=Math.round(p)+'%';
    if(p>=100){clearInterval(iv);setTimeout(function(){prog.style.display='none';qaqcRan=true;res.style.display='block';res.innerHTML=getQAQCResultsHTML();},300);}
  },100);
}

function getQAQCResultsHTML(){
  var r=IFC_QAQC_RESULTS;
  var passRate=(r.pass/r.total*100).toFixed(1);
  return '<h3 style="margin-bottom:16px;font-size:15px">'+t('qaqc.result.title')+'</h3>'+
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px">'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--gray-800)">'+fmtN(r.total)+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('qaqc.result.total')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--success)">'+fmtN(r.pass)+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('qaqc.result.pass')+' ('+passRate+'%)</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--warning)">'+r.warning+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('qaqc.result.warning')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--danger)">'+r.fail+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('qaqc.result.fail')+'</div></div></div>'+
    '<div style="display:flex;gap:4px;margin-bottom:16px;background:var(--gray-100);padding:4px;border-radius:var(--r-md)">'+
    '<button class="store-tab active">'+t('qaqc.tab.property')+'</button><button class="store-tab">'+t('qaqc.tab.spatial')+'</button><button class="store-tab">'+t('qaqc.tab.coord')+'</button></div>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('qaqc.col.entity')+'</th><th>'+t('qaqc.col.id')+'</th><th>'+t('qaqc.col.property')+'</th><th>'+t('qaqc.col.severity')+'</th><th>'+t('qaqc.col.guideline')+'</th></tr></thead><tbody>'+
    r.violations.map(function(v){
      return '<tr><td style="font-family:monospace;font-size:12px">'+v.entity+'</td><td style="font-family:monospace;font-size:12px">'+v.id+'</td><td>'+v.property+'</td><td>'+severityBadge(v.severity,v.severityEn)+'</td><td><span class="regulation-tag">'+v.guideline+'</span></td></tr>';
    }).join('')+'</tbody></table></div>'+
    '<div style="margin-top:16px;text-align:right"><button class="btn btn-outline"><svg style="width:14px;height:14px"><use href="#i-download"/></svg> '+t('qaqc.export')+'</button></div>';
}

// ─── COST AI ─────────────────────────────────────────────────
var costTab='mapping';
function renderCostContent(){
  var el=document.getElementById('cost-content'); if(!el) return;
  var tabs=[['mapping','cost.tab.mapping'],['change','cost.tab.change'],['benchmark',ko()?'공구간 단가비교':'Cross-Section Benchmark'],['anomaly','cost.tab.anomaly'],['insights',ko()?'AI 인사이트':'AI Insights'],['scurve','cost.tab.scurve']];
  el.innerHTML='<div style="display:flex;gap:4px;margin-bottom:20px;background:var(--gray-100);padding:4px;border-radius:var(--r-md);overflow-x:auto">'+
    tabs.map(function(tb){return '<button class="store-tab'+(costTab===tb[0]?' active':'')+'" onclick="costTab=\''+tb[0]+'\';renderCostContent()" style="white-space:nowrap">'+(tb[1].indexOf('.')>=0?t(tb[1]):tb[1])+'</button>';}).join('')+'</div><div id="cost-tab-content"></div>';
  var content=document.getElementById('cost-tab-content');
  if(costTab==='mapping') content.innerHTML=getCostMappingHTML();
  else if(costTab==='change') content.innerHTML=getCostChangeHTML();
  else if(costTab==='benchmark') content.innerHTML=getCostBenchmarkHTML();
  else if(costTab==='anomaly') content.innerHTML=getCostAnomalyHTML();
  else if(costTab==='insights') content.innerHTML=getCostInsightsHTML();
  else content.innerHTML=getCostSCurveHTML();
}

function getCostMappingHTML(){
  return '<h3 style="margin-bottom:12px;font-size:14px">'+t('cost.mapping.title')+'</h3>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('cost.mapping.col.wbs')+'</th><th>'+t('cost.mapping.col.item')+'</th><th>'+t('cost.mapping.col.spec')+'</th><th>'+t('cost.mapping.col.unit')+'</th><th>'+t('cost.mapping.col.ifc')+'</th><th>'+t('cost.mapping.col.qto')+'</th><th style="text-align:right">'+t('cost.mapping.col.qty')+'</th><th style="text-align:right">'+t('cost.mapping.col.price')+'</th><th style="text-align:right">'+t('cost.mapping.col.amount')+'</th></tr></thead><tbody>'+
    COST_WBS.map(function(w){
      return '<tr><td style="font-family:monospace;font-size:12px">'+w.wbs+'</td><td style="font-weight:500">'+(ko()?w.item:w.itemEn)+'</td><td>'+w.spec+'</td><td>'+w.unit+'</td><td><span class="regulation-tag">'+w.ifc+'</span></td><td>'+w.qto+'</td><td style="text-align:right">'+fmtN(w.qty)+'</td><td style="text-align:right">'+fmtN(w.price)+'</td><td style="text-align:right;font-weight:600">'+fmtN(w.amount)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getCostChangeHTML(){
  var c=COST_CHANGE;
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('cost.change.title')+'</h3>'+
    '<div class="card" style="margin-bottom:20px;padding:20px">'+
    '<div style="font-size:13px;font-weight:600;color:var(--gray-800);margin-bottom:12px">'+t('cost.change.scenario')+'</div>'+
    '<div style="padding:12px;background:var(--warning-light);border-radius:var(--r-md);font-size:13px;color:var(--gray-700);margin-bottom:16px">'+(ko()?c.title:c.titleEn)+'</div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px">'+
    '<div class="card" style="padding:16px"><div style="font-size:11px;color:var(--gray-500);margin-bottom:8px">'+t('cost.change.before')+': '+(ko()?c.before.label:c.before.labelEn)+'</div><div style="font-size:12px;color:var(--gray-600)">'+(ko()?'단가':'Price')+': '+fmtN(c.before.price)+(ko()?'원/㎥':' KRW/㎥')+'</div><div style="font-size:12px;color:var(--gray-600)">'+(ko()?'물량':'Qty')+': '+fmtN(c.before.qty)+'㎥</div><div style="font-size:16px;font-weight:700;margin-top:8px">'+fmtN(c.before.amount)+(ko()?'백만원':'M')+'</div></div>'+
    '<div class="card" style="padding:16px"><div style="font-size:11px;color:var(--gray-500);margin-bottom:8px">'+t('cost.change.after')+': '+(ko()?c.after.label:c.after.labelEn)+'</div><div style="font-size:12px;color:var(--gray-600)">'+(ko()?'단가':'Price')+': '+fmtN(c.after.price)+(ko()?'원/㎥':' KRW/㎥')+'</div><div style="font-size:12px;color:var(--gray-600)">'+(ko()?'물량':'Qty')+': '+fmtN(c.after.qty)+'㎥</div><div style="font-size:16px;font-weight:700;margin-top:8px">'+fmtN(c.after.amount)+(ko()?'백만원':'M')+'</div></div>'+
    '<div class="card" style="padding:16px;border-color:var(--success)"><div style="font-size:11px;color:var(--gray-500);margin-bottom:8px">'+t('cost.change.diff')+'</div><div style="font-size:24px;font-weight:700;color:var(--success)">'+fmtN(c.diff)+(ko()?'백만원':'M')+'</div><div style="font-size:13px;color:var(--success);margin-top:4px">'+c.diffPct+'%</div></div></div>'+
    '<button class="btn btn-primary" onclick="runChangeAnalysis()"><svg style="width:16px;height:16px"><use href="#i-play"/></svg> '+t('cost.change.run')+'</button>'+
    '<div id="change-result" style="margin-top:16px"></div></div>';
}

function runChangeAnalysis(){
  var el=document.getElementById('change-result');
  el.innerHTML='<div style="padding:12px;background:var(--gray-50);border-radius:var(--r-md);color:var(--gray-400)">AI '+(ko()?'분석 중':'analyzing')+'...</div>';
  var c=COST_CHANGE;
  setTimeout(function(){
    el.innerHTML='<div class="card" style="padding:16px;border-left:3px solid var(--success)">'+
      '<div style="font-size:13px;font-weight:600;margin-bottom:8px"><span class="ai-tag">AI</span> '+t('cost.change.result')+'</div>'+
      '<div style="font-size:13px;color:var(--gray-700);line-height:1.8">'+
      '<div>&#8226; '+(ko()?'공사비 절감':'Cost reduction')+': <strong style="color:var(--success)">'+fmtN(Math.abs(c.diff))+(ko()?'백만원':'M KRW')+' ('+c.diffPct+'%)</strong></div>'+
      '<div>&#8226; '+(ko()?'근거 조항':'Legal basis')+': <span class="regulation-tag">'+(ko()?c.clause:c.clauseEn)+'</span></div>'+
      '<div>&#8226; '+(ko()?'공정 영향':'Schedule')+': <strong>'+(ko()?c.scheduleImpact:c.scheduleImpactEn)+'</strong></div></div></div>';
  },2000);
}

function getCostBenchmarkHTML(){
  var d=COST_DETAIL;
  return '<h3 style="margin-bottom:8px;font-size:14px">'+(ko()?'공구간 단가 비교 분석':'Cross-Section Unit Price Benchmark')+'</h3>'+
    '<div style="font-size:11px;color:var(--gray-500);margin-bottom:16px">'+(ko()?'3공구 vs 6공구(실데이터) vs 시장평균 — 공사비내역서 기반 AI 자동 비교':'Section 3 vs Section 6 (actual) vs Market Avg — AI auto-comparison from cost breakdown')+'</div>'+
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">'+
    '<div class="card" style="text-align:center;padding:14px"><div style="font-size:20px;font-weight:700;color:var(--gray-800)">'+d.benchmarkItems.length+'</div><div style="font-size:11px;color:var(--gray-500)">'+(ko()?'비교 항목':'Items Compared')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:14px"><div style="font-size:20px;font-weight:700;color:var(--danger)">'+d.benchmarkItems.filter(function(b){return b.flag==='danger';}).length+'</div><div style="font-size:11px;color:var(--gray-500)">'+(ko()?'이상 단가':'Anomalies')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:14px"><div style="font-size:20px;font-weight:700;color:var(--success)">'+d.benchmarkItems.filter(function(b){return b.flag==='good';}).length+'</div><div style="font-size:11px;color:var(--gray-500)">'+(ko()?'우수 단가':'Good Prices')+'</div></div></div>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr>'+
    '<th>'+(ko()?'내역항목':'Item')+'</th><th>'+(ko()?'단위':'Unit')+'</th>'+
    '<th style="text-align:right">'+(ko()?'3공구 단가':'Sec.3 Price')+'</th>'+
    '<th style="text-align:right">'+(ko()?'6공구 단가':'Sec.6 Price')+'</th>'+
    '<th style="text-align:right">'+(ko()?'시장평균':'Market Avg')+'</th>'+
    '<th style="text-align:center">'+(ko()?'차이':'Diff')+'</th>'+
    '<th style="text-align:center">'+(ko()?'판정':'Status')+'</th></tr></thead><tbody>'+
    d.benchmarkItems.map(function(b){
      var flagColor=b.flag==='danger'?'var(--danger)':b.flag==='warning'?'var(--warning)':b.flag==='good'?'var(--success)':'var(--gray-500)';
      var flagBg=b.flag==='danger'?'var(--danger-light)':b.flag==='warning'?'var(--warning-light)':b.flag==='good'?'var(--success-light)':'var(--gray-50)';
      var flagLabel=b.flag==='danger'?(ko()?'이상':'Anomaly'):b.flag==='warning'?(ko()?'주의':'Caution'):b.flag==='good'?(ko()?'우수':'Good'):(ko()?'정상':'Normal');
      return '<tr><td style="font-weight:500">'+(ko()?b.item:b.itemEn)+'</td><td>'+b.unit+'</td>'+
        '<td style="text-align:right;font-family:monospace;font-size:12px">'+fmtN(b.sec3Price)+'</td>'+
        '<td style="text-align:right;font-family:monospace;font-size:12px">'+fmtN(b.sec6Price)+'</td>'+
        '<td style="text-align:right;font-family:monospace;font-size:12px">'+fmtN(b.marketAvg)+'</td>'+
        '<td style="text-align:center;font-weight:600;color:'+flagColor+'">'+b.diff+'</td>'+
        '<td style="text-align:center"><span class="status-badge" style="background:'+flagBg+';color:'+flagColor+'">'+flagLabel+'</span></td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getCostInsightsHTML(){
  var insights=COST_DETAIL.insights;
  return '<h3 style="margin-bottom:8px;font-size:14px">'+(ko()?'AI 원가 인사이트':'AI Cost Insights')+'</h3>'+
    '<div style="font-size:11px;color:var(--gray-500);margin-bottom:16px">'+(ko()?'4중 엔진(Math Engine + Rule-as-Code + LLM)이 공사비내역서를 교차분석하여 도출한 인사이트':'Insights from 4-engine cross-analysis (Math Engine + Rule-as-Code + LLM) of cost breakdown')+'</div>'+
    insights.map(function(ins){
      var pColor=ins.priority==='high'?'var(--danger)':ins.priority==='medium'?'var(--warning)':'var(--success)';
      var pBg=ins.priority==='high'?'var(--danger-light)':ins.priority==='medium'?'var(--warning-light)':'var(--success-light)';
      var pLabel=ins.priority==='high'?(ko()?'높음':'High'):ins.priority==='medium'?(ko()?'보통':'Medium'):(ko()?'우수':'Good');
      return '<div class="card" style="padding:16px;margin-bottom:12px;border-left:3px solid '+pColor+'">'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'+
        '<div style="font-size:13px;font-weight:600;color:var(--gray-800)"><span class="ai-tag">AI</span> '+(ko()?ins.title:ins.titleEn)+'</div>'+
        '<span class="status-badge" style="background:'+pBg+';color:'+pColor+'">'+pLabel+'</span></div>'+
        '<div style="font-size:12px;color:var(--gray-600);line-height:1.6;margin-bottom:10px">'+(ko()?ins.desc:ins.descEn)+'</div>'+
        (ins.saving>0?'<div style="display:flex;gap:16px;padding:8px 12px;background:var(--gray-50);border-radius:var(--r-md);font-size:12px">'+
        '<div><span style="color:var(--gray-500)">'+(ko()?'절감 잠재액':'Savings')+':</span> <strong style="color:'+pColor+'">'+(ko()?ins.savingLabel:ins.savingLabelEn)+'</strong></div>'+
        '<div><span style="color:var(--gray-500)">'+(ko()?'권고 조치':'Action')+':</span> '+(ko()?ins.action:ins.actionEn)+'</div></div>':
        '<div style="padding:8px 12px;background:var(--success-light);border-radius:var(--r-md);font-size:12px;color:var(--success)">'+(ko()?ins.action:ins.actionEn)+'</div>')+
        '</div>';
    }).join('');
}

function getCostAnomalyHTML(){
  var anomalies=COST_DETAIL.benchmarkItems.filter(function(b){return b.flag==='danger'||b.flag==='warning';});
  return '<h3 style="margin-bottom:8px;font-size:14px">'+t('cost.anomaly.title')+'</h3>'+
    '<div style="font-size:11px;color:var(--gray-500);margin-bottom:16px">'+(ko()?'시장단가 대비 ±5% 이상 차이 항목을 자동 탐지합니다':'Auto-detects items with ±5% deviation from market price')+'</div>'+
    anomalies.map(function(b){
      var isHigh=b.flag==='danger';
      return '<div class="card" style="padding:16px;border-left:3px solid '+(isHigh?'var(--danger)':'var(--warning)')+';margin-bottom:10px">'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'+
        '<div style="font-size:13px;font-weight:600;color:var(--gray-800)"><span class="ai-tag">AI</span> '+(ko()?b.item:b.itemEn)+' ('+b.unit+')</div>'+
        '<span class="status-badge" style="background:'+(isHigh?'var(--danger-light)':'var(--warning-light)')+';color:'+(isHigh?'var(--danger)':'var(--warning)')+'">'+b.diff+'</span></div>'+
        '<div style="font-size:12px;color:var(--gray-600);line-height:1.7">'+
        '<div>'+(ko()?'3공구 단가':'Sec.3')+': <strong>'+fmtN(b.sec3Price)+(ko()?'원':'₩')+'</strong> vs '+(ko()?'6공구':'Sec.6')+': '+fmtN(b.sec6Price)+(ko()?'원':'₩')+' vs '+(ko()?'시장평균':'Market')+': '+fmtN(b.marketAvg)+(ko()?'원':'₩')+'</div></div></div>';
    }).join('')+
    '<div style="margin-top:16px;padding:12px;background:var(--info-light);border-radius:var(--r-md);font-size:12px;color:var(--gray-700)">'+
    '<strong>'+(ko()?'총 이상단가 영향금액':'Total anomaly impact')+':</strong> '+(ko()?'약 22.4억원 (직접공사비의 1.4%)':'~₩2.24B (1.4% of direct cost)')+'</div>';
}

function getCostSCurveHTML(){
  var months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var plan=[2,5,10,18,28,40,52,64,74,83,91,100];
  var actual=[2,5,9,15,22,32,0,0,0,0,0,0];
  return '<h3 style="margin-bottom:12px;font-size:14px">'+t('cost.scurve.title')+'</h3>'+
    '<div class="card" style="padding:20px"><div style="display:flex;align-items:flex-end;height:200px;gap:4px;padding-bottom:24px;border-bottom:1px solid var(--gray-200);position:relative">'+
    months.map(function(m,i){
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;height:100%">'+
        '<div style="flex:1;display:flex;align-items:flex-end;gap:2px;width:100%">'+
        '<div style="flex:1;background:var(--primary-200);height:'+plan[i]+'%;border-radius:2px 2px 0 0"></div>'+
        (actual[i]?'<div style="flex:1;background:var(--primary-600);height:'+actual[i]+'%;border-radius:2px 2px 0 0"></div>':'<div style="flex:1"></div>')+
        '</div><div style="font-size:10px;color:var(--gray-500);position:absolute;bottom:-20px">'+m+'</div></div>';
    }).join('')+'</div>'+
    '<div style="display:flex;gap:16px;margin-top:24px;font-size:12px">'+
    '<div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;background:var(--primary-200);border-radius:2px"></div>'+(ko()?'계획':'Plan')+'</div>'+
    '<div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;background:var(--primary-600);border-radius:2px"></div>'+(ko()?'실적':'Actual')+'</div></div></div>';
}

// ─── DESIGN INTELLIGENCE ─────────────────────────────────────
var designRan=false;
function renderDesignContent(){
  var el=document.getElementById('design-content'); if(!el) return;
  el.innerHTML='<div style="margin-bottom:20px"><button class="btn btn-primary" onclick="runDesignReview()"><svg style="width:16px;height:16px"><use href="#i-play"/></svg> '+t('design.run')+'</button></div>'+
    '<div id="design-progress" style="display:none;margin-bottom:20px"><div style="font-size:13px;color:var(--gray-600);margin-bottom:8px">'+t('design.running')+'</div>'+
    '<div style="height:8px;background:var(--gray-100);border-radius:4px;overflow:hidden"><div id="design-bar" style="height:100%;width:0%;background:var(--primary-600);border-radius:4px;transition:width 0.1s"></div></div></div>'+
    '<div id="design-results" style="display:'+(designRan?'block':'none')+'">'+(designRan?getDesignResultsHTML():'')+'</div>';
}

function runDesignReview(){
  var prog=document.getElementById('design-progress');
  var bar=document.getElementById('design-bar');
  var res=document.getElementById('design-results');
  prog.style.display='block'; res.style.display='none';
  var p=0;
  var iv=setInterval(function(){
    p+=Math.random()*6+3; if(p>100) p=100;
    bar.style.width=p+'%';
    if(p>=100){clearInterval(iv);setTimeout(function(){prog.style.display='none';designRan=true;res.style.display='block';res.innerHTML=getDesignResultsHTML();},300);}
  },80);
}

function getDesignResultsHTML(){
  var pass=DESIGN_REVIEW.filter(function(d){return d.result==='pass';}).length;
  var warn=DESIGN_REVIEW.filter(function(d){return d.result==='warning';}).length;
  var fail=DESIGN_REVIEW.filter(function(d){return d.result==='fail';}).length;
  return '<h3 style="margin-bottom:16px;font-size:15px">'+t('design.result.title')+'</h3>'+
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px">'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700">'+DESIGN_REVIEW.length+'</div><div style="font-size:12px;color:var(--gray-500)">'+(ko()?'총 항목':'Total')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--success)">'+pass+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('design.status.pass')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--warning)">'+warn+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('design.status.warning')+'</div></div>'+
    '<div class="card" style="text-align:center;padding:16px"><div style="font-size:24px;font-weight:700;color:var(--danger)">'+fail+'</div><div style="font-size:12px;color:var(--gray-500)">'+t('design.status.fail')+'</div></div></div>'+
    '<div style="font-size:11px;color:var(--gray-500);margin-bottom:8px;padding:6px 10px;background:var(--info-light);border-radius:var(--r-md)">'+(ko()?'&#9432; 검토 항목을 클릭하면 KDS 47 기준값 상세를 확인할 수 있습니다.':'&#9432; Click a review item to see KDS 47 standard details.')+'</div>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('design.col.item')+'</th><th>'+t('design.col.standard')+'</th><th>'+t('design.col.actual')+'</th><th>'+t('design.col.location')+'</th><th>'+t('design.col.result')+'</th><th style="width:60px">'+(ko()?'기준':'Ref.')+'</th></tr></thead><tbody>'+
    DESIGN_REVIEW.map(function(d){
      var hasRef=!!KDS_REFERENCE[ko()?d.item:d.itemEn] || !!KDS_REFERENCE[d.item];
      var refKey=KDS_REFERENCE[d.item]?d.item:(KDS_REFERENCE[d.itemEn]?d.itemEn:'');
      return '<tr style="cursor:'+(hasRef?'pointer':'default')+'" '+(hasRef?'onclick="showKDSPopup(\''+refKey.replace(/'/g,"\\'")+'\')"':'')+'>'+
        '<td style="font-weight:500;color:'+(hasRef?'var(--primary-600)':'inherit')+'">'+(ko()?d.item:d.itemEn)+(hasRef?' &#128279;':'')+'</td>'+
        '<td>'+d.standard+'</td><td>'+d.actual+'</td><td>'+d.location+'</td><td>'+designResultBadge(d.result)+'</td>'+
        '<td>'+(hasRef?'<button class="btn btn-outline" style="padding:2px 8px;font-size:10px" onclick="event.stopPropagation();showKDSPopup(\''+refKey.replace(/'/g,"\\'")+'\')">'+(ko()?'조회':'View')+'</button>':'—')+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}

function showKDSPopup(key){
  var ref=KDS_REFERENCE[key]; if(!ref) return;
  var overlay=document.getElementById('kds-overlay');
  if(!overlay){
    overlay=document.createElement('div');overlay.id='kds-overlay';
    overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:1000;backdrop-filter:blur(2px)';
    overlay.onclick=function(e){if(e.target===overlay)closeKDSPopup();};
    document.body.appendChild(overlay);
  }
  var tableHTML='';
  if(ref.table&&ref.table.length>0){
    tableHTML='<table style="width:100%;border-collapse:collapse;font-size:12px;margin:12px 0">';
    ref.table.forEach(function(row,ri){
      var tag=ri===0?'th':'td';
      var bg=ri===0?'background:var(--gray-100);font-weight:600':'';
      tableHTML+='<tr>'+row.map(function(cell){return '<'+tag+' style="padding:6px 10px;border:1px solid var(--gray-200);text-align:left;'+bg+'">'+cell+'</'+tag+'>';}).join('')+'</tr>';
    });
    tableHTML+='</table>';
  }
  overlay.style.display='flex';
  overlay.innerHTML='<div style="background:#fff;border-radius:12px;width:560px;max-width:90vw;max-height:85vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,0.3)">'+
    '<div style="padding:20px 24px;border-bottom:1px solid var(--gray-200);display:flex;justify-content:space-between;align-items:flex-start">'+
    '<div><div style="font-size:10px;color:var(--primary-600);font-weight:600;margin-bottom:4px;letter-spacing:0.5px">'+ref.clause+'</div>'+
    '<h3 style="font-size:16px;font-weight:700;color:var(--gray-900);margin:0">'+(ko()?ref.title:ref.titleEn)+'</h3></div>'+
    '<button onclick="closeKDSPopup()" style="background:none;border:none;font-size:20px;cursor:pointer;color:var(--gray-400);padding:0;line-height:1">&times;</button></div>'+
    '<div style="padding:20px 24px">'+
    '<div style="font-size:13px;color:var(--gray-600);line-height:1.6;margin-bottom:16px">'+(ko()?ref.desc:ref.descEn)+'</div>'+
    tableHTML+
    '<div style="padding:10px 14px;background:var(--warning-light);border-radius:var(--r-md);font-size:12px;color:var(--gray-700);line-height:1.5;margin-top:12px">'+
    '<strong>'+(ko()?'본 프로젝트 적용:':'Project application:')+'</strong> '+(ko()?ref.note:ref.noteEn)+'</div></div></div>';
}
function closeKDSPopup(){
  var overlay=document.getElementById('kds-overlay');
  if(overlay) overlay.style.display='none';
}

// ─── SCHEDULE AI ─────────────────────────────────────────────
var schedTab='lob';
function renderScheduleContent(){
  var el=document.getElementById('schedule-content'); if(!el) return;
  var tabs=[['lob','schedule.tab.lob'],['constraint','schedule.tab.constraint'],['cpm','schedule.tab.cpm']];
  el.innerHTML='<div style="display:flex;gap:4px;margin-bottom:20px;background:var(--gray-100);padding:4px;border-radius:var(--r-md)">'+
    tabs.map(function(tb){return '<button class="store-tab'+(schedTab===tb[0]?' active':'')+'" onclick="schedTab=\''+tb[0]+'\';renderScheduleContent()">'+t(tb[1])+'</button>';}).join('')+'</div><div id="sched-tab-content"></div>';
  var content=document.getElementById('sched-tab-content');
  if(schedTab==='lob') content.innerHTML=getScheduleLOBHTML();
  else if(schedTab==='constraint') content.innerHTML=getScheduleConstraintsHTML();
  else content.innerHTML=getScheduleCPMHTML();
}

function getScheduleLOBHTML(){
  var timeStart=new Date('2026-03-01').getTime();
  var timeEnd=new Date('2027-07-01').getTime();
  var totalMs=timeEnd-timeStart;
  var months=ko()?["'26.3","4","5","6","7","8","9","10","11","12","'27.1","2","3","4","5","6"]:["M3'26","A","M","J","J","A","S","O","N","D","J'27","F","M","A","M","J"];
  var today=new Date('2026-03-16').getTime();
  var todayPct=((today-timeStart)/totalMs*100).toFixed(2);
  var colors={summary:'var(--gray-700)',task:'var(--primary-600)',milestone:'var(--danger)',completed:'var(--success)',inprogress:'var(--primary-600)',waiting:'var(--gray-300)'};

  var html='<h3 style="margin-bottom:12px;font-size:14px">'+(ko()?'MS Project 스타일 공정표':'MS Project-Style Schedule')+'</h3>';
  html+='<div class="card" style="padding:0;overflow-x:auto"><div style="min-width:900px">';

  // Header
  html+='<div style="display:flex;border-bottom:2px solid var(--gray-300);background:var(--gray-50)">';
  html+='<div style="width:40px;padding:6px 4px;font-size:10px;font-weight:600;color:var(--gray-500);border-right:1px solid var(--gray-200);text-align:center">ID</div>';
  html+='<div style="width:50px;padding:6px 4px;font-size:10px;font-weight:600;color:var(--gray-500);border-right:1px solid var(--gray-200);text-align:center">WBS</div>';
  html+='<div style="width:220px;padding:6px 8px;font-size:10px;font-weight:600;color:var(--gray-500);border-right:1px solid var(--gray-200)">'+(ko()?'작업명':'Task Name')+'</div>';
  html+='<div style="width:55px;padding:6px 4px;font-size:10px;font-weight:600;color:var(--gray-500);border-right:1px solid var(--gray-200);text-align:center">'+(ko()?'공기':'Dur.')+'</div>';
  html+='<div style="width:45px;padding:6px 4px;font-size:10px;font-weight:600;color:var(--gray-500);border-right:1px solid var(--gray-200);text-align:center">%</div>';
  html+='<div style="flex:1;display:flex;border-left:1px solid var(--gray-200)">';
  months.forEach(function(m){html+='<div style="flex:1;padding:6px 2px;font-size:9px;color:var(--gray-500);text-align:center;border-right:1px solid var(--gray-100)">'+m+'</div>';});
  html+='</div></div>';

  // Rows
  SCHEDULE_GANTT.forEach(function(task){
    var isSummary=task.type==='summary';
    var isMilestone=task.type==='milestone';
    var rowBg=isSummary?'var(--gray-50)':'#fff';
    var nameStyle=isSummary?'font-weight:700;color:var(--gray-800)':'font-weight:400;color:var(--gray-700)';
    var indent=task.level*16;
    var sMs=new Date(task.start).getTime();var eMs=new Date(task.end).getTime();
    var left=Math.max(0,((sMs-timeStart)/totalMs*100));
    var width=isMilestone?0:Math.max(0.5,((eMs-sMs)/totalMs*100));
    var barColor=task.status==='completed'?colors.completed:task.status==='inprogress'?colors.inprogress:task.status==='waiting'?colors.waiting:colors.summary;
    var pctWidth=task.pct>0?(width*task.pct/100):0;

    html+='<div style="display:flex;border-bottom:1px solid var(--gray-100);background:'+rowBg+';min-height:26px;align-items:center">';
    html+='<div style="width:40px;padding:3px 4px;font-size:10px;color:var(--gray-400);border-right:1px solid var(--gray-100);text-align:center">'+task.id+'</div>';
    html+='<div style="width:50px;padding:3px 4px;font-size:10px;color:var(--gray-500);border-right:1px solid var(--gray-100);text-align:center;font-family:monospace">'+task.wbs+'</div>';
    html+='<div style="width:220px;padding:3px 8px;font-size:11px;border-right:1px solid var(--gray-100);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'+nameStyle+';padding-left:'+(8+indent)+'px">';
    if(isSummary) html+='&#9660; ';
    if(isMilestone) html+='&#9670; ';
    html+=(ko()?task.name:task.nameEn)+'</div>';
    html+='<div style="width:55px;padding:3px 4px;font-size:10px;color:var(--gray-600);border-right:1px solid var(--gray-100);text-align:center">'+
      (isMilestone?'—':task.duration+(ko()?'일':'d'))+'</div>';
    html+='<div style="width:45px;padding:3px 4px;font-size:10px;color:var(--gray-600);border-right:1px solid var(--gray-100);text-align:center;font-weight:'+(task.pct>0?'600':'400')+'">'+task.pct+'%</div>';

    // Gantt bar area
    html+='<div style="flex:1;position:relative;height:26px;border-left:1px solid var(--gray-200)">';
    // month gridlines
    for(var gi=0;gi<months.length;gi++){html+='<div style="position:absolute;left:'+(gi/months.length*100)+'%;top:0;bottom:0;border-right:1px solid var(--gray-50)"></div>';}
    // today line
    html+='<div style="position:absolute;left:'+todayPct+'%;top:0;bottom:0;width:1px;background:var(--danger);z-index:2"></div>';

    if(isMilestone){
      html+='<div style="position:absolute;left:calc('+left.toFixed(1)+'% - 5px);top:50%;transform:translateY(-50%);width:10px;height:10px;background:var(--danger);transform:translateY(-50%) rotate(45deg)"></div>';
    } else if(isSummary){
      html+='<div style="position:absolute;left:'+left.toFixed(1)+'%;width:'+width.toFixed(1)+'%;top:50%;transform:translateY(-50%);height:6px;background:var(--gray-700);border-radius:1px">';
      html+='<div style="position:absolute;left:0;top:-3px;width:4px;height:12px;background:var(--gray-700)"></div>';
      html+='<div style="position:absolute;right:0;top:-3px;width:4px;height:12px;background:var(--gray-700)"></div></div>';
    } else {
      // Task bar
      html+='<div style="position:absolute;left:'+left.toFixed(1)+'%;width:'+width.toFixed(1)+'%;top:50%;transform:translateY(-50%);height:14px;background:'+barColor+'30;border:1px solid '+barColor+';border-radius:2px;overflow:hidden">';
      if(pctWidth>0){
        html+='<div style="height:100%;width:'+task.pct+'%;background:'+barColor+';border-radius:1px"></div>';
      }
      html+='</div>';
      // Resource label
      if(task.resource){
        html+='<div style="position:absolute;left:'+(left+width+0.3).toFixed(1)+'%;top:50%;transform:translateY(-50%);font-size:9px;color:var(--gray-400);white-space:nowrap">'+(task.resource||'')+'</div>';
      }
    }
    html+='</div></div>';
  });

  // Legend
  html+='<div style="display:flex;gap:16px;padding:8px 12px;border-top:1px solid var(--gray-200);font-size:10px;color:var(--gray-500);align-items:center">';
  html+='<span style="display:flex;align-items:center;gap:4px"><span style="width:20px;height:6px;background:var(--gray-700);display:inline-block;border-radius:1px"></span>'+(ko()?'요약':'Summary')+'</span>';
  html+='<span style="display:flex;align-items:center;gap:4px"><span style="width:20px;height:10px;border:1px solid var(--primary-600);background:var(--primary-600)30;display:inline-block;border-radius:2px"></span>'+(ko()?'작업':'Task')+'</span>';
  html+='<span style="display:flex;align-items:center;gap:4px"><span style="width:20px;height:10px;background:var(--success);display:inline-block;border-radius:2px"></span>'+(ko()?'완료':'Done')+'</span>';
  html+='<span style="display:flex;align-items:center;gap:4px"><span style="width:8px;height:8px;background:var(--danger);display:inline-block;transform:rotate(45deg)"></span>'+(ko()?'마일스톤':'Milestone')+'</span>';
  html+='<span style="display:flex;align-items:center;gap:4px"><span style="width:1px;height:14px;background:var(--danger);display:inline-block"></span>'+(ko()?'오늘':'Today')+'</span>';
  html+='</div></div></div>';
  return html;
}

function getScheduleConstraintsHTML(){
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('schedule.constraint.title')+'</h3>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('schedule.constraint.col.section')+'</th><th>'+t('schedule.constraint.col.distance')+'</th><th>'+t('schedule.constraint.col.window')+'</th><th>'+t('schedule.constraint.col.restriction')+'</th></tr></thead><tbody>'+
    SCHEDULE_CONSTRAINTS.map(function(c){
      var dc=c.distance<10?'var(--danger)':c.distance<20?'var(--warning)':'var(--success)';
      return '<tr><td>'+c.section+'</td><td><span style="color:'+dc+';font-weight:600">'+c.distance+'m</span></td><td>'+(ko()?c.window:(c.windowEn||c.window))+'</td><td>'+(ko()?c.restriction:c.restrictionEn)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getScheduleCPMHTML(){
  return '<h3 style="margin-bottom:16px;font-size:14px">CPM '+(ko()?'네트워크':'Network')+'</h3>'+
    '<div class="card" style="padding:40px;text-align:center;color:var(--gray-500)">'+
    '<div style="font-size:14px;font-weight:600;margin-bottom:4px;color:var(--gray-600)">'+(ko()?'CPM 네트워크 다이어그램':'CPM Network Diagram')+'</div>'+
    '<div style="font-size:13px">'+(ko()?'LOB 공정표 데이터 기반으로 자동 생성됩니다':'Auto-generated from LOB schedule data')+'</div></div>';
}

// ─── SAFETY AIGENT ───────────────────────────────────────────
var safetyTab='risk';
function renderSafetyContent(){
  var el=document.getElementById('safety-content'); if(!el) return;
  var tabs=[['risk','safety.tab.risk'],['checklist','safety.tab.checklist'],['zone','safety.tab.zone'],['cost','safety.tab.cost']];
  var checkDone=SAFETY_CHECKLIST.filter(function(c){return c.checked;}).length;
  var checkPct=Math.round(checkDone/SAFETY_CHECKLIST.length*100);
  el.innerHTML='<div class="safety-kpi-row">'+
    '<div class="card safety-kpi"><div class="safety-kpi-value" style="color:var(--danger)">'+(ko()?'매우높음':'Very High')+'</div><div class="safety-kpi-label">'+t('safety.kpi.level')+'</div></div>'+
    '<div class="card safety-kpi"><div class="safety-kpi-value" style="color:var(--primary-700)">'+checkPct+'%</div><div class="safety-kpi-label">'+t('safety.kpi.checklist')+' ('+checkDone+'/'+SAFETY_CHECKLIST.length+')</div></div>'+
    '<div class="card safety-kpi"><div class="safety-kpi-value" style="color:var(--success)">247</div><div class="safety-kpi-label">'+t('safety.kpi.incident')+'</div></div></div>'+
    '<div style="display:flex;gap:4px;margin-bottom:20px;background:var(--gray-100);padding:4px;border-radius:var(--r-md)">'+
    tabs.map(function(tb){return '<button class="store-tab'+(safetyTab===tb[0]?' active':'')+'" onclick="safetyTab=\''+tb[0]+'\';renderSafetyContent()">'+t(tb[1])+'</button>';}).join('')+'</div><div id="safety-tab-content"></div>';
  var content=document.getElementById('safety-tab-content');
  if(safetyTab==='risk') content.innerHTML=getSafetyRiskHTML();
  else if(safetyTab==='checklist') content.innerHTML=getSafetyChecklistHTML();
  else if(safetyTab==='zone') content.innerHTML=getSafetyZoneHTML();
  else content.innerHTML=getSafetyCostHTML();
}

function getSafetyRiskHTML(){
  return '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h3 style="font-size:14px">'+t('safety.risk.title')+'</h3>'+
    '<button class="btn btn-primary" style="font-size:12px"><svg style="width:14px;height:14px"><use href="#i-zap"/></svg> '+t('safety.risk.generate')+'</button></div>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('safety.risk.col.work')+'</th><th>'+t('safety.risk.col.hazard')+'</th><th>'+t('safety.risk.col.level')+'</th><th>'+t('safety.risk.col.measure')+'</th><th>'+t('safety.risk.col.regulation')+'</th><th>'+t('safety.risk.col.status')+'</th></tr></thead><tbody>'+
    SAFETY_RISKS.map(function(r){
      return '<tr><td style="font-weight:500">'+(ko()?r.work:r.workEn)+'</td><td>'+(ko()?r.hazard:r.hazardEn)+'</td><td>'+riskBadge(r.level)+'</td><td style="font-size:12px">'+(ko()?r.measure:r.measureEn)+'</td><td><span class="regulation-tag">'+r.regulation+'</span></td><td>'+safetyStatusBadge(r.status)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getSafetyChecklistHTML(){
  return '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h3 style="font-size:14px">'+t('safety.checklist.title')+' — NATM '+(ko()?'터널':'Tunnel')+'</h3>'+
    '<button class="btn btn-outline" style="font-size:12px"><svg style="width:14px;height:14px"><use href="#i-zap"/></svg> '+t('safety.checklist.generate')+'</button></div>'+
    '<div class="card" style="padding:0"><table class="checklist-table"><tbody>'+
    SAFETY_CHECKLIST.map(function(c,i){
      return '<tr><td style="width:40px;text-align:center"><div style="width:20px;height:20px;border:2px solid '+(c.checked?'var(--success)':'var(--gray-300)')+';border-radius:4px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:'+(c.checked?'var(--success)':'transparent')+';color:#fff;font-size:12px" onclick="SAFETY_CHECKLIST['+i+'].checked=!SAFETY_CHECKLIST['+i+'].checked;renderSafetyContent()">'+(c.checked?'&#10003;':'')+'</div></td><td style="'+(c.checked?'text-decoration:line-through;color:var(--gray-400)':'')+'">'+(ko()?c.item:c.itemEn)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getSafetyZoneHTML(){
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('safety.zone.title')+'</h3>'+
    '<div class="card" style="padding:40px;text-align:center;color:var(--gray-500)">'+
    '<div style="font-size:14px;font-weight:600;margin-bottom:4px;color:var(--gray-600)">'+(ko()?'운행선 인접 안전 구역 분석':'Adjacent Track Safety Zone Analysis')+'</div>'+
    '<div style="font-size:13px">'+(ko()?'IFC 모델과 운행선 데이터 기반으로 안전 구역을 자동 산정합니다':'Safety zones auto-calculated from IFC model and track data')+'</div></div>';
}

function getSafetyCostHTML(){
  var sc=SAFETY_COST;
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('safety.costcheck.title')+'</h3>'+
    '<div class="card" style="padding:20px;margin-bottom:16px;text-align:center"><div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">'+(ko()?'총 안전관리비':'Total Safety Cost')+'</div>'+
    '<div style="font-size:28px;font-weight:700;color:var(--primary-700)">'+(sc.total/100).toFixed(0)+(ko()?'억원':'B KRW')+'</div></div>'+
    sc.items.map(function(i){
      return '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">'+
        '<span style="color:var(--gray-700)">'+(ko()?i.cat:i.catEn)+'</span>'+
        '<span style="color:var(--gray-500)">'+(i.amount/100).toFixed(1)+(ko()?'억원':'B')+' ('+i.pct+'%)</span></div>'+
        '<div style="height:8px;background:var(--gray-100);border-radius:4px;overflow:hidden"><div style="height:100%;width:'+i.pct+'%;background:'+i.color+';border-radius:4px"></div></div></div>';
    }).join('');
}

// ─── GEO AI ──────────────────────────────────────────────────
var geoTab='profile';
function renderGeoContent(){
  var el=document.getElementById('geo-content'); if(!el) return;
  var tabs=[['profile','geo.tab.profile'],['auto','geo.tab.auto'],['impact','geo.tab.impact']];
  el.innerHTML='<div style="display:flex;gap:4px;margin-bottom:20px;background:var(--gray-100);padding:4px;border-radius:var(--r-md)">'+
    tabs.map(function(tb){return '<button class="store-tab'+(geoTab===tb[0]?' active':'')+'" onclick="geoTab=\''+tb[0]+'\';renderGeoContent()">'+t(tb[1])+'</button>';}).join('')+'</div><div id="geo-tab-content"></div>';
  var content=document.getElementById('geo-tab-content');
  if(geoTab==='profile') content.innerHTML=getGeoProfileHTML();
  else if(geoTab==='auto') content.innerHTML=getGeoAutoHTML();
  else content.innerHTML=getGeoImpactHTML();
}

function getGeoProfileHTML(){
  var maxN=50;
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('geo.profile.title')+'</h3>'+
    '<div class="card" style="padding:20px;margin-bottom:16px"><div style="display:flex;align-items:flex-end;height:160px;gap:8px;padding-bottom:24px;border-bottom:1px solid var(--gray-200);position:relative">'+
    GEO_PROFILE.map(function(g){
      return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;position:relative;height:100%">'+
        '<div style="font-size:10px;color:var(--gray-500);margin-bottom:4px">N='+g.nvalue+'</div>'+
        '<div style="flex:1;display:flex;align-items:flex-end;width:100%"><div style="width:100%;background:'+g.color+';height:'+(g.nvalue/maxN*100)+'%;border-radius:4px 4px 0 0;min-height:8px;opacity:0.7"></div></div>'+
        '<div style="font-size:9px;color:var(--gray-500);position:absolute;bottom:-20px;white-space:nowrap">'+g.station.replace('STA.','')+'</div></div>';
    }).join('')+'</div>'+
    '<div style="display:flex;gap:12px;margin-top:24px;font-size:11px;flex-wrap:wrap">'+
    '<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:#ef4444;border-radius:2px;display:inline-block"></span>'+(ko()?'풍화토/충적토':'Weathered/Alluvial')+'</span>'+
    '<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:#eab308;border-radius:2px;display:inline-block"></span>'+(ko()?'풍화암':'Weathered Rock')+'</span>'+
    '<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:#22c55e;border-radius:2px;display:inline-block"></span>'+(ko()?'연암':'Soft Rock')+'</span>'+
    '<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;background:#16a34a;border-radius:2px;display:inline-block"></span>'+(ko()?'경암':'Hard Rock')+'</span></div></div>';
}

function getGeoAutoHTML(){
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('geo.auto.title')+'</h3>'+
    '<div style="overflow-x:auto"><table class="dochub-table"><thead><tr><th>'+t('geo.col.station')+'</th><th>'+t('geo.col.nvalue')+'</th><th>'+t('geo.col.rock')+'</th><th>'+t('geo.col.structure')+'</th><th>'+t('geo.col.foundation')+'</th><th>'+t('geo.col.risk')+'</th></tr></thead><tbody>'+
    GEO_PROFILE.map(function(g){
      var riskColors={'높음':'var(--danger)','보통':'var(--warning)','낮음':'var(--success)','매우낮음':'var(--success)'};
      var rc=riskColors[g.risk]||'var(--gray-500)';
      return '<tr><td style="font-weight:500">'+g.station+'</td><td>'+g.nvalue+(g.nvalue>=50?'+':'')+'</td><td>'+(ko()?g.rock:g.rockEn)+'</td><td>'+(ko()?g.structure:g.structureEn)+'</td><td>'+(ko()?g.foundation:g.foundationEn)+'</td><td><span class="status-badge" style="background:'+rc+'20;color:'+rc+'">'+(ko()?g.risk:g.riskEn)+'</span></td></tr>';
    }).join('')+'</tbody></table></div>';
}

function getGeoImpactHTML(){
  return '<h3 style="margin-bottom:16px;font-size:14px">'+t('geo.impact.title')+'</h3>'+
    GEO_IMPACT.map(function(g){
      return '<div class="card" style="padding:20px;margin-bottom:12px;border-left:3px solid var(--danger)">'+
        '<div style="font-size:13px;font-weight:600;color:var(--gray-800);margin-bottom:8px"><span class="ai-tag">AI</span> '+g.station+'</div>'+
        '<div style="font-size:13px;color:var(--gray-700);line-height:1.8">'+
        '<div>&#8226; '+(ko()?'현상':'Issue')+': '+(ko()?g.issue:g.issueEn)+'</div>'+
        '<div>&#8226; '+(ko()?'영향':'Impact')+': '+(ko()?g.impact:g.impactEn)+'</div>'+
        '<div>&#8226; '+(ko()?'공기 영향':'Schedule')+': <strong style="color:var(--warning)">'+(ko()?g.schedule:g.scheduleEn)+'</strong></div>'+
        '<div>&#8226; '+(ko()?'원가 영향':'Cost')+': <strong style="color:var(--danger)">'+(ko()?g.cost:g.costEn)+'</strong></div></div></div>';
    }).join('');
}

// ─── USERS TABLE ─────────────────────────────────────────────
function renderUsersTable(){
  var el=document.getElementById('users-table'); if(!el) return;
  var roleMap={admin:t('users.role.admin'),reviewer:t('users.role.reviewer'),designer:t('users.role.designer'),constructor:t('users.role.constructor')};
  el.innerHTML='<table class="dochub-table"><thead><tr><th>'+t('users.col.user')+'</th><th>'+t('users.col.email')+'</th><th>'+t('users.col.role')+'</th><th>'+t('users.col.org')+'</th><th>'+t('users.col.status')+'</th><th>'+t('users.col.lastlogin')+'</th></tr></thead><tbody>'+
    USERS_DATA.map(function(u){
      return '<tr><td style="font-weight:500"><div style="display:flex;align-items:center;gap:8px"><div style="width:32px;height:32px;border-radius:50%;background:var(--primary-600);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">'+u.name[0]+'</div>'+u.name+'</div></td><td>'+u.email+'</td><td>'+(roleMap[u.role]||u.role)+'</td><td>'+u.org+'</td><td>'+statusBadge(u.status)+'</td><td style="font-size:12px;color:var(--gray-500)">'+u.lastLogin+'</td></tr>';
    }).join('')+'</tbody></table>';
}

// ─── PROJECT SETTINGS ────────────────────────────────────────
function renderProjectSettings(){
  var el=document.getElementById('project-settings-content'); if(!el) return;
  var p=PROJECTS[currentProject];
  el.innerHTML='<div class="card" style="padding:24px;max-width:640px">'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.name')+'</label><input class="form-input" value="'+p.name+'"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.code')+'</label><input class="form-input" value="'+p.code+'"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.location')+'</label><input class="form-input" value="'+(ko()?'경북 영주시 ~ 경북 영천시 (죽령터널 구간)':'Yeongju ~ Yeongcheon, Gyeongbuk (Jungnyeong Tunnel)')+'"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.client')+'</label><input class="form-input" value="'+(ko()?'국가철도공단':'Korea National Railway')+'"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.contractor')+'</label><input class="form-input" value="'+(ko()?'대우건설(주)':'Daewoo E&C')+'"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.designer')+'</label><input class="form-input" value="'+(ko()?'(주)유신엔지니어링':'Yooshin Engineering')+'"></div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.startdate')+'</label><input class="form-input" type="date" value="2025-06-01"></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.enddate')+'</label><input class="form-input" type="date" value="2028-12-31"></div></div>'+
    '<div class="form-group"><label class="form-label">'+t('projsettings.budget')+'</label><input class="form-input" value="2,771'+(ko()?'억원 (277,100,000,000 KRW)':'B KRW (277,100,000,000)')+'"></div>'+
    '<div style="margin-top:16px"><button class="btn btn-primary">'+t('projsettings.save')+'</button></div></div>';
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',function(){
  updateStaticI18n();
  document.addEventListener('click',function(e){
    var np=document.getElementById('notification-panel');
    var pd=document.getElementById('project-dropdown');
    if(np&&np.style.display==='block'&&!np.contains(e.target)&&!e.target.closest('.topbar-icon-btn')) np.style.display='none';
    if(pd&&pd.style.display==='block'&&!pd.contains(e.target)&&!e.target.closest('.project-selector')) pd.style.display='none';
  });
});
