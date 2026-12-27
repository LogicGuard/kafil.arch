export type CatalogLayerCode = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7';

export interface CatalogModuleEntry {
  id: string;
  layer: CatalogLayerCode;
  name: string;
  mission: string;
  algorithmOrStack: string;
  slaOrTarget: string;
}

export interface ModuleLayerGroup {
  layer: CatalogLayerCode;
  titleFa: string;
  summaryRange: string;
  count: number;
  modules: CatalogModuleEntry[];
}

export interface DetailedModuleCardSpec {
  id: string;
  title: string;
  accentColor: string;
  mission: string;
  inputs: string;
  processing: string;
  outputs: string;
  dependencies: string;
  kpi: string;
}

export interface CommercialPackage {
  id: 'Bootstrap' | 'Analysis' | 'Decision' | 'Full';
  name: string;
  recommended?: boolean;
  priceBillion: number;
  priceLabel: string;
  durationWeeks: number;
  durationLabel: string;
  dayOneSummary: string;
  scopeDetail: string;
  priceFloorBillion: number;
  prepayGuaranteeLabel: string;
  performanceGuaranteeLabel: string;
}

export interface SoftwarePhasePricing {
  phase: string;
  title: string;
  durationWeeks: number;
  personMonths: number;
  sharePercent: string;
  deliverable: string;
  priceMT: number;
  priceLabel: string;
  gateId: string;
  gateCriterion: string;
  gateWeek: number;
}

export interface SoftwareTrancheItem {
  stage: string;
  event: string;
  percent: number;
  amountLabel: string;
  amountMT: number;
}

export const FULL_69_MODULE_GROUPS: ModuleLayerGroup[] = [
  {
    layer: 'L1',
    titleFa: 'لایه L1 — گردآوری هوشمند چندمنبعی',
    summaryRange: 'M1, M1-A تا M1-K',
    count: 12,
    modules: [
      { id: 'M1', layer: 'L1', name: 'S-Watch (نگهبان تحریم)', mission: 'رصد و هشدار زودهنگام تعیین‌ها', algorithmOrStack: 'Streaming Anomaly + NLP Classifier', slaOrTarget: '< 60s' },
      { id: 'M1-A', layer: 'L1', name: 'رادار تعیین (Designation Radar)', mission: 'پیش‌بینی تعیین‌های جدید OFAC/EU/UK', algorithmOrStack: 'Gradient Boosted Survival Model', slaOrTarget: 'دقت > ۷۰٪ · ۳۰ روز زودتر' },
      { id: 'M1-B', layer: 'L1', name: 'رصد فشار سیاسی', mission: 'پایش فشار کنگره، دولت، متحدان', algorithmOrStack: 'Multilingual Transformer NER', slaOrTarget: '< 5m' },
      { id: 'M1-C', layer: 'L1', name: 'ردیاب انطباق کشور ثالث', mission: 'رفتار بانک‌ها و شرکت‌های واسط', algorithmOrStack: 'Behavioral Drift Detection', slaOrTarget: '< 1h' },
      { id: 'M1-D', layer: 'L1', name: 'رصد ناوگان (Maritime Tracker)', mission: 'ردیابی AIS، ماهواره، سوابق بندری', algorithmOrStack: 'Kalman Filter + Dark-Vessel Fusion', slaOrTarget: 'Hourly' },
      { id: 'M1-E', layer: 'L1', name: 'رصد کانال فروش', mission: 'حجم، قیمت، مشتری، کشتی، مسیر', algorithmOrStack: 'Time-Series Decomposition', slaOrTarget: 'Daily' },
      { id: 'M1-F', layer: 'L1', name: 'ردیاب کسب فناوری', mission: 'رکورد خرید، ثبت اختراع، داده تجاری', algorithmOrStack: 'Supply Graph Traversal', slaOrTarget: 'Daily' },
      { id: 'M1-G', layer: 'L1', name: 'رصد اهرم‌ها', mission: 'گلوگاه‌های اقتصادی-جغرافیایی', algorithmOrStack: 'Centrality Sensitivity', slaOrTarget: '< 1h' },
      { id: 'M1-H', layer: 'L1', name: 'رصد کریپتو', mission: 'کیف‌پول، صرافی، بلاکچین', algorithmOrStack: 'Heuristic Clustering + GNN', slaOrTarget: '< 30s' },
      { id: 'M1-I', layer: 'L1', name: 'رصد استانداردها', mission: 'FATF، سازمان ملل، تصمیمات', algorithmOrStack: 'Semantic Diff Engine', slaOrTarget: 'Daily' },
      { id: 'M1-J', layer: 'L1', name: 'رصد رسانه و روایت', mission: 'رسانه‌های غربی و روایت غالب', algorithmOrStack: 'Cross-Lingual Narrative Tracking', slaOrTarget: 'Stream' },
      { id: 'M1-K', layer: 'L1', name: 'رصد منطقه‌ای', mission: 'فعالیت در کشورهای همسایه', algorithmOrStack: 'Geo-Corridor Event Aggregator', slaOrTarget: '< 15m' },
    ],
  },
  {
    layer: 'L2',
    titleFa: 'لایه L2 — همجوشی چنددامنه‌ای',
    summaryRange: 'M2, M4, M2-A تا M2-H',
    count: 10,
    modules: [
      { id: 'M2', layer: 'L2', name: 'S-Net (شبکه‌نگار اقتصادی)', mission: 'نگاشت شبکه اقتصادی-مالی', algorithmOrStack: 'TGN + Link Prediction', slaOrTarget: '< 100ms' },
      { id: 'M4', layer: 'L2', name: 'S-Fusion (موتور همجوشی)', mission: 'همجوشی اطلاعات چنددامنه‌ای', algorithmOrStack: 'Multimodal Cross-Attention + Bayes', slaOrTarget: '< 100ms' },
      { id: 'M2-A', layer: 'L2', name: 'ممیزی مواجهه', mission: 'سنجش مواجهه هر نهاد ایرانی (۳۰/۹۰/۱۸۰ روز)', algorithmOrStack: 'Personalized PageRank Risk', slaOrTarget: '< 1s' },
      { id: 'M2-B', layer: 'L2', name: 'ردیاب تبادل', mission: 'ترازنامه تبادل کالا', algorithmOrStack: 'Bipartite Flow Balancing', slaOrTarget: '< 5s' },
      { id: 'M2-C', layer: 'L2', name: 'ردیاب ریل', mission: 'SPFS، CIPS، INSTEX', algorithmOrStack: 'Max-Flow Min-Cut Capacity', slaOrTarget: '< 2s' },
      { id: 'M2-D', layer: 'L2', name: 'حل موجودیت (Entity Resolution)', mission: 'تشخیص هویت واحد با عدم‌قطعیت', algorithmOrStack: 'Active Learning + Fellegi-Sunter + GNN', slaOrTarget: 'F1 > 94%' },
      { id: 'M2-E', layer: 'L2', name: 'گراف زمان‌مند (Temporal KG)', mission: 'نگهداری گراف با بُعد زمان', algorithmOrStack: 'TGAT / TGN / RE-NET', slaOrTarget: '10^7 Nodes' },
      { id: 'M2-F', layer: 'L2', name: 'شبکه مرتبه بالاتر', mission: 'گروه‌ساختارها و ابرگراف کارتل‌ها', algorithmOrStack: 'Hypergraph NN + Simplex2Vec', slaOrTarget: 'Betti-1 TDA' },
      { id: 'M2-G', layer: 'L2', name: 'همجوشی چندوجهی', mission: 'ادغام چندرسانه‌ای متن/تصویر/عدد', algorithmOrStack: 'Economic CLIP-like Encoder', slaOrTarget: '< 200ms' },
      { id: 'M2-H', layer: 'L2', name: 'مدیر زنجیره شواهد', mission: 'زنجیره شواهد کامل و تغییرناپذیر', algorithmOrStack: 'SHA-3 Merkle Evidence Chain', slaOrTarget: '100% Audit' },
    ],
  },
  {
    layer: 'L3',
    titleFa: 'لایه L3 — تولید دانش راهبردی',
    summaryRange: 'M3-A تا M3-J',
    count: 10,
    modules: [
      { id: 'M3-A', layer: 'L3', name: 'Hypothesis Generator', mission: 'تولید فرضیه از مشاهدات', algorithmOrStack: 'Abduction + LLM + KG Grounding', slaOrTarget: '< 10s' },
      { id: 'M3-B', layer: 'L3', name: 'Causal Engine', mission: 'کشف روابط علّی و حذف مخدوش‌گر', algorithmOrStack: 'PC + FCI + Do-Calculus', slaOrTarget: '< 30s' },
      { id: 'M3-C', layer: 'L3', name: 'Theory Extractor', mission: 'استخراج نظریه و ناوردا از موارد', algorithmOrStack: 'Pattern Mining + Invariants', slaOrTarget: 'Batch/Event' },
      { id: 'M3-D', layer: 'L3', name: 'Pattern Library', mission: 'کتابخانه الگوهای زنده (۳۳ تکنیک فرار)', algorithmOrStack: 'Online Subgraph Mining', slaOrTarget: 'Real-time' },
      { id: 'M3-E', layer: 'L3', name: 'Adversary Mirror', mission: 'مدل‌سازی دشمن از منظر ما (۴ سطح)', algorithmOrStack: 'Inverse Observation Modeling', slaOrTarget: 'Daily / <5s' },
      { id: 'M3-F', layer: 'L3', name: 'Doctrine Extractor', mission: 'استخراج دکترین دشمن', algorithmOrStack: 'Inverse Reinforcement Learning', slaOrTarget: '< 1m' },
      { id: 'M3-G', layer: 'L3', name: 'Threat Assessment', mission: 'ارزیابی جامع تهدید', algorithmOrStack: 'Multi-Vector Bayesian Scoring', slaOrTarget: '< 15s' },
      { id: 'M3-H', layer: 'L3', name: 'Vulnerability Analyzer', mission: 'تحلیل آسیب‌پذیری شبکه‌ها و زنجیره‌ها', algorithmOrStack: 'Min-Cut & Bottleneck Sensitivity', slaOrTarget: '< 30s' },
      { id: 'M3-I', layer: 'L3', name: 'Trend Analyzer', mission: 'تحلیل روند بلندمدت', algorithmOrStack: 'Informer / TFT Long-Horizon', slaOrTarget: 'Hourly' },
      { id: 'M3-J', layer: 'L3', name: 'Counterfactual Reasoner', mission: 'استنتاج ضدواقع روی گراف علّی', algorithmOrStack: 'Structural Causal Counterfactual', slaOrTarget: '< 20s' },
    ],
  },
  {
    layer: 'L4',
    titleFa: 'لایه L4 — پشتیبانی تصمیم',
    summaryRange: 'M5, M7, M4-A تا M4-G',
    count: 9,
    modules: [
      { id: 'M5', layer: 'L4', name: 'S-Counter', mission: 'موتور طراحی ضدتحریم', algorithmOrStack: 'Constraint Satisfaction + LLM', slaOrTarget: '< 2m' },
      { id: 'M7', layer: 'L4', name: 'S-C2', mission: 'کنسول فرماندهی و تصمیم', algorithmOrStack: 'Interactive Pareto Workbench', slaOrTarget: '< 1s UI' },
      { id: 'M4-A', layer: 'L4', name: 'COA Generator', mission: 'تولید گزینه‌های اقدام (۱۰+ COA)', algorithmOrStack: 'Decompose + Retrieve + LLM + Rank', slaOrTarget: '< 5m' },
      { id: 'M4-B', layer: 'L4', name: 'MCDM Engine', mission: 'فیلترهای شش‌گانه تصمیم‌گیری', algorithmOrStack: 'TOPSIS + PROMETHEE + AHP', slaOrTarget: '< 2s' },
      { id: 'M4-C', layer: 'L4', name: 'DSI Calculator', mission: 'شاخص برتری تصمیم', algorithmOrStack: '(Speed×Qual×Adapt)/(Fric×Unc)', slaOrTarget: 'Real-time' },
      { id: 'M4-D', layer: 'L4', name: 'Explainability Engine', mission: 'توضیح‌پذیری تصمیم با شواهد', algorithmOrStack: 'SHAP + Conformal 95% + Chain', slaOrTarget: '< 5s' },
      { id: 'M4-E', layer: 'L4', name: 'Risk Assessment', mission: 'ارزیابی ریسک چندبعدی گزینه‌ها', algorithmOrStack: 'Probabilistic Risk Aggregation', slaOrTarget: '< 5s' },
      { id: 'M4-F', layer: 'L4', name: 'Decision Recording', mission: 'ثبت تصمیمات و تاریخچه ممیزی', algorithmOrStack: 'Immutable WORM Audit Log', slaOrTarget: 'Sync Write' },
      { id: 'M4-G', layer: 'L4', name: 'Human-Machine Interface', mission: 'رابط انسان-ماشین و دروازه HITL', algorithmOrStack: 'React TS + Command Sign-off', slaOrTarget: '< 100ms' },
    ],
  },
  {
    layer: 'L5',
    titleFa: 'لایه L5 — طرح‌ریزی و سناریوسازی',
    summaryRange: 'M3, M5-A تا M5-G',
    count: 8,
    modules: [
      { id: 'M3', layer: 'L5', name: 'S-Sim', mission: 'شبیه‌ساز سناریو و میز طرح‌ریزی', algorithmOrStack: 'Morphological + Monte Carlo', slaOrTarget: '< 2m' },
      { id: 'M5-A', layer: 'L5', name: 'Scenario Generator', mission: 'تولید سناریو (کیفی + کمی)', algorithmOrStack: 'Cross-Impact Balance + LLM', slaOrTarget: '< 60s' },
      { id: 'M5-B', layer: 'L5', name: 'Backcasting Engine', mission: 'پسنگر از آینده مطلوب تا امروز', algorithmOrStack: 'Backward Reachability Graph', slaOrTarget: '< 30s' },
      { id: 'M5-C', layer: 'L5', name: 'Wild Card Generator', mission: 'رویدادهای حدی و قوهای سیاه', algorithmOrStack: 'Extreme Value Sampling', slaOrTarget: '< 45s' },
      { id: 'M5-D', layer: 'L5', name: 'Robustness Analyzer', mission: 'تحلیل استحکام و الگوی شکست', algorithmOrStack: 'PRIM Scenario Discovery', slaOrTarget: '< 2m' },
      { id: 'M5-E', layer: 'L5', name: 'DMDU Engine', mission: 'موتور تصمیم تحت عدم‌قطعیت عمیق', algorithmOrStack: 'Info-Gap + Min-Max Regret', slaOrTarget: '< 3m' },
      { id: 'M5-F', layer: 'L5', name: 'Resource Allocation', mission: 'طرح‌ریزی تخصیص منابع بین سلول‌ها', algorithmOrStack: 'Convex / MILP Optimization', slaOrTarget: '< 60s' },
      { id: 'M5-G', layer: 'L5', name: 'Timeline Planner', mission: 'طرح‌ریزی زمان‌بندی و توالی فازها', algorithmOrStack: 'Critical Path & Dependency Graph', slaOrTarget: '< 15s' },
    ],
  },
  {
    layer: 'L6',
    titleFa: 'لایه L6 — شبیه‌سازی و دوقلوی دیجیتال',
    summaryRange: 'M6-A تا M6-J',
    count: 10,
    modules: [
      { id: 'M6-A', layer: 'L6', name: 'Digital Twin', mission: 'دوقلوی دیجیتال ۵ لایه اقتصاد', algorithmOrStack: 'Hybrid ABM + SD + GNN + Game', slaOrTarget: 'Continuous' },
      { id: 'M6-B', layer: 'L6', name: 'Impact Simulator', mission: 'شبیه‌ساز اثر تحریم پیش از اجرا', algorithmOrStack: 'Shock Propagation GNN', slaOrTarget: '< 3m' },
      { id: 'M6-C', layer: 'L6', name: 'Counterfactual Engine', mission: 'موتور ضدواقع برای ارزیابی اثر خالص', algorithmOrStack: 'Abduction-Action-Prediction', slaOrTarget: '< 1m' },
      { id: 'M6-D', layer: 'L6', name: 'Mean-Field Engine', mission: 'بازی‌های mean-field پیوسته', algorithmOrStack: 'Fokker-Planck + HJB PDE Solver', slaOrTarget: '< 2m' },
      { id: 'M6-E', layer: 'L6', name: 'MARL Engine', mission: 'یادگیری تقویتی چندعاملی', algorithmOrStack: 'MADDPG / QMIX / PPO Self-Play', slaOrTarget: 'Async GPU' },
      { id: 'M6-F', layer: 'L6', name: 'Economic ABM', mission: 'مدل عامل-محور اقتصادی (۱۰⁶–۱۰⁸ عامل)', algorithmOrStack: 'Mesa + Ray Distributed Core', slaOrTarget: '< 10m' },
      { id: 'M6-G', layer: 'L6', name: 'System Dynamics', mission: 'مدل کلان-اقتصادی (۱۰۰–۱۰۰۰ متغیر)', algorithmOrStack: 'Stock-Flow ODE Solver', slaOrTarget: '< 10s' },
      { id: 'M6-H', layer: 'L6', name: 'Network Simulation', mission: 'شبیه‌سازی شبکه مالی و تجاری (۱۰⁵–۱۰⁷ گره)', algorithmOrStack: 'PyTorch Geometric Simulation', slaOrTarget: '< 2m' },
      { id: 'M6-I', layer: 'L6', name: 'Game Theory Engine', mission: 'بازی راهبردی (۱۰–۱۰۰ بازیگر)', algorithmOrStack: 'Nash / Stackelberg Solver', slaOrTarget: '< 60s' },
      { id: 'M6-J', layer: 'L6', name: 'Calibration Engine', mission: 'کالیبراسیون مدل با بازخورد واقعیت', algorithmOrStack: 'Bayesian Parameter Calibration', slaOrTarget: 'MAPE < 20%' },
    ],
  },
  {
    layer: 'L7',
    titleFa: 'لایه L7 — فرماندهی و کنترل موزائیکی',
    summaryRange: 'M9, M7-A تا M7-I',
    count: 10,
    modules: [
      { id: 'M9', layer: 'L7', name: 'S-Red', mission: 'سلول سرخ و شبیه‌سازی تهاجمی', algorithmOrStack: 'Adversarial Wargaming Loop', slaOrTarget: 'Monthly+Live' },
      { id: 'M7-A', layer: 'L7', name: 'Mosaic C2 Engine', mission: 'موتور C2 موزائیکی (۱۴ سلول)', algorithmOrStack: 'Dynamic Intent + Self-Healing', slaOrTarget: '< 30s Sync' },
      { id: 'M7-B', layer: 'L7', name: 'Doctrine Runtime', mission: 'اجرای دکترین و خطوط قرمز ۵گانه', algorithmOrStack: 'OPA + Z3 SMT Policy Solver', slaOrTarget: '< 50ms' },
      { id: 'M7-C', layer: 'L7', name: 'Second-Order Engine', mission: 'مدل‌سازی مرتبه دوم (مدل رقیب از ما)', algorithmOrStack: 'Recursive Epistemic Loop', slaOrTarget: '< 10s' },
      { id: 'M7-D', layer: 'L7', name: 'Kill Web Engine', mission: 'وب کشتار سه‌گانه (سایبری/اقتصادی/شناختی)', algorithmOrStack: 'Sanctum Fusion Routing', slaOrTarget: '< 60s' },
      { id: 'M7-E', layer: 'L7', name: 'War Room UI', mission: 'رابط اتاق جنگ فرماندهی', algorithmOrStack: 'Cytoscape + Plotly + React', slaOrTarget: 'Real-time' },
      { id: 'M7-F', layer: 'L7', name: 'Team Coordination', mission: 'هماهنگی Red/Blue/White', algorithmOrStack: 'Multi-Team Exercise Channels', slaOrTarget: '< 5s' },
      { id: 'M7-G', layer: 'L7', name: 'Operational Log', mission: 'ثبت عملیات و وقایع کلیدی', algorithmOrStack: 'Immutable Event Ledger', slaOrTarget: 'Sync Write' },
      { id: 'M7-H', layer: 'L7', name: 'Alert & Escalation', mission: 'مدیریت هشدار و نردبان ۷ سطحی تشدید', algorithmOrStack: 'Automated Escalation Ladder', slaOrTarget: '< 60s' },
      { id: 'M7-I', layer: 'L7', name: 'After-Action Review', mission: 'بازبینی پس از اقدام و حلقه یادگیری', algorithmOrStack: 'Outcome Delta Analyzer', slaOrTarget: 'Daily 18:00' },
    ],
  },
];

export const TOTAL_69_MODULES_COUNT = FULL_69_MODULE_GROUPS.reduce((sum, g) => sum + g.modules.length, 0);

export const DETAILED_MODULE_CARDS: DetailedModuleCardSpec[] = [
  {
    id: 'M1-A',
    title: 'Designation Radar — رادار تعیین',
    accentColor: '#0ea5e9',
    mission: 'پیش‌بینی تعیین‌های جدید OFAC/EU/UK پیش از وقوع',
    inputs: 'تاریخچه تعیین‌ها، اسناد کنگره، گزارش‌های اندیشکده',
    processing: 'استخراج سیگنال + مدل توالی + پیش‌بینی + توضیح‌پذیری',
    outputs: 'فهرست رتبه‌بندی‌شده نهادهای در معرض خطر',
    dependencies: 'M1-B، M3-A، M3-E (لایه L1 ← L3)',
    kpi: 'دقت پیش‌بینی > ۷۰٪ · هشدار زودهنگام > ۳۰ روز',
  },
  {
    id: 'M3-E',
    title: 'Adversary Mirror — آینه دشمن',
    accentColor: '#d97706',
    mission: 'مدل‌سازی دشمن از ما در سه سطح مرتبه‌ای (به‌همراه سطح ۰ واقعیت)',
    inputs: 'M1-A، M1-B، M3-F، داده دیپلماتیک و لاگ عملیات',
    processing: 'مدل‌سازی سطح ۱-۲-۳ + به‌روزرسانی پیوسته',
    outputs: 'تصویر دشمن از ما + پیش‌بینی واکنش + نقاط کور',
    dependencies: 'M3-F، M4-A',
    kpi: 'به‌روزرسانی روزانه · پوشش کامل ۴ سطح ادراکی',
  },
  {
    id: 'M4-A',
    title: 'COA Generator — تولید گزینه اقدام',
    accentColor: '#059669',
    mission: 'تولید گزینه‌های اقدام از موقعیت، اهداف، و محدودیت‌ها',
    inputs: 'Situation + Objectives + Constraints + COA Library',
    processing: 'Decompose + Retrieve + Generate + Score + Rank',
    outputs: 'COAهای رتبه‌بندی‌شده با پروفایل کامل',
    dependencies: 'M2-E، M3-A، M3-B',
    kpi: 'تولید ۱۰+ COA در هر موقعیت با رتبه‌بندی زیر ۵ دقیقه',
  },
  {
    id: 'M7-A',
    title: 'Mosaic C2 Engine — موتور C2 موزائیکی',
    accentColor: '#7c3aed',
    mission: 'هماهنگی ۱۴ سلول با intent واحد و اختیار لبه',
    inputs: 'Intent + COAها + وضعیت سلول‌ها',
    processing: 'توزیع intent + هماهنگی + self-healing',
    outputs: 'وضعیت زنده سلول‌ها + هماهنگی + گزارش',
    dependencies: 'همه سلول‌های C1 تا C14',
    kpi: 'Latency هماهنگی < ۳۰ ثانیه · بازیابی اختلال < ۵ ثانیه',
  },
];

export const COMMERCIAL_PACKAGES: CommercialPackage[] = [
  {
    id: 'Bootstrap',
    name: 'Bootstrap',
    priceBillion: 3.0,
    priceLabel: '۳ میلیارد تومان',
    durationWeeks: 12,
    durationLabel: '۱۲ هفته',
    dayOneSummary: 'داشبورد زنده رصد تعیین‌ها + کاوشگر گراف',
    scopeDetail: 'فاز ۰ + فاز ۱ — داشبورد زنده + کاوشگر گراف و رادار تعیین OFAC/EU',
    priceFloorBillion: 2.5,
    prepayGuaranteeLabel: '۹۰۰ میلیون تومان',
    performanceGuaranteeLabel: '۳۰۰ میلیون تومان',
  },
  {
    id: 'Analysis',
    name: 'Analysis ⭐',
    recommended: true,
    priceBillion: 5.0,
    priceLabel: '۵ میلیارد تومان',
    durationWeeks: 20,
    durationLabel: '۲۰ هفته',
    dayOneSummary: '+ موتور دانش (فرضیه‌سازی، کشف علّی)',
    scopeDetail: 'Bootstrap + فاز ۲ — موتور دانش علّی، KG-RAG و آینه دشمن',
    priceFloorBillion: 4.2,
    prepayGuaranteeLabel: '۱.۲۵ میلیارد تومان',
    performanceGuaranteeLabel: '۵۰۰ میلیون تومان',
  },
  {
    id: 'Decision',
    name: 'Decision',
    priceBillion: 6.5,
    priceLabel: '۶.۵ میلیارد تومان',
    durationWeeks: 26,
    durationLabel: '۲۶ هفته',
    dayOneSummary: '+ موتور تولید COA و غربالگری MCDM',
    scopeDetail: 'Analysis + فاز ۳ — موتور COA، شش فیلتر MCDM و شاخص DSI',
    priceFloorBillion: 5.5,
    prepayGuaranteeLabel: '۱.۳ میلیارد تومان',
    performanceGuaranteeLabel: '۶۵۰ میلیون تومان',
  },
  {
    id: 'Full',
    name: 'Full',
    priceBillion: 12.0,
    priceLabel: '۱۲ میلیارد تومان',
    durationWeeks: 46,
    durationLabel: '۴۶ هفته',
    dayOneSummary: '+ دوقلوی دیجیتال + Mosaic C2 (۱۴ سلول)',
    scopeDetail: 'Decision + فاز ۴-۵-۶ — طرح‌ریزی DMDU + دوقلوی دیجیتال + Mosaic C2',
    priceFloorBillion: 10.0,
    prepayGuaranteeLabel: '۱.۸ میلیارد تومان',
    performanceGuaranteeLabel: '۶۰۰ میلیون تومان',
  },
];

export const SOFTWARE_PHASE_PRICING: SoftwarePhasePricing[] = [
  { phase: 'فاز ۰', title: 'تثبیت', durationWeeks: 4, personMonths: 3, sharePercent: '۶.۲۵٪', deliverable: 'سند معماری نهایی', priceMT: 750, priceLabel: '۷۵۰ میلیون', gateId: 'G0', gateCriterion: 'سند معماری تأیید شد', gateWeek: 4 },
  { phase: 'فاز ۱', title: 'L1-L2 (داده و همجوشی)', durationWeeks: 8, personMonths: 8, sharePercent: '۱۶.۷٪', deliverable: 'گراف زنده + رادار تعیین', priceMT: 2000, priceLabel: '۲ میلیارد', gateId: 'G1', gateCriterion: 'رادار تعیین کار می‌کند', gateWeek: 12 },
  { phase: 'فاز ۲', title: 'L3 (تولید دانش)', durationWeeks: 8, personMonths: 8, sharePercent: '۱۶.۷٪', deliverable: 'موتور دانش', priceMT: 2000, priceLabel: '۲ میلیارد', gateId: 'G2', gateCriterion: 'موتور دانش کار می‌کند', gateWeek: 20 },
  { phase: 'فاز ۳', title: 'L4 (پشتیبانی تصمیم)', durationWeeks: 6, personMonths: 6, sharePercent: '۱۲.۵٪', deliverable: 'موتور تصمیم', priceMT: 1500, priceLabel: '۱.۵ میلیارد', gateId: 'G3', gateCriterion: 'COA تولید می‌شود', gateWeek: 26 },
  { phase: 'فاز ۴', title: 'L5-L6 (طرح‌ریزی و شبیه‌سازی)', durationWeeks: 8, personMonths: 10, sharePercent: '۲۰.۸٪', deliverable: 'موتور شبیه‌سازی', priceMT: 2500, priceLabel: '۲.۵ میلیارد', gateId: 'G4', gateCriterion: 'شبیه‌سازی کار می‌کند', gateWeek: 34 },
  { phase: 'فاز ۵', title: 'L7 (فرماندهی و کنترل)', durationWeeks: 8, personMonths: 10, sharePercent: '۲۰.۸٪', deliverable: 'اتاق جنگ', priceMT: 2500, priceLabel: '۲.۵ میلیارد', gateId: 'G5', gateCriterion: 'اتاق جنگ کار می‌کند', gateWeek: 42 },
  { phase: 'فاز ۶', title: 'Integration', durationWeeks: 4, personMonths: 3, sharePercent: '۶.۲۵٪', deliverable: 'سیستم عملیاتی', priceMT: 750, priceLabel: '۷۵۰ میلیون', gateId: 'G6', gateCriterion: 'سیستم عملیاتی', gateWeek: 46 },
];

export const ANALYSIS_PACKAGE_TRANCHES: SoftwareTrancheItem[] = [
  { stage: 'پیش‌پرداخت', event: 'امضای قرارداد', percent: 25, amountLabel: '۱.۲۵ میلیارد', amountMT: 1250 },
  { stage: 'تحویل Bootstrap', event: 'تحویل فاز ۱', percent: 35, amountLabel: '۱.۷۵ میلیارد', amountMT: 1750 },
  { stage: 'تحویل فاز ۲', event: 'تحویل موتور دانش', percent: 30, amountLabel: '۱.۵ میلیارد', amountMT: 1500 },
  { stage: 'حسن انجام', event: '۳ ماه بعد', percent: 10, amountLabel: '۵۰۰ میلیون', amountMT: 500 },
];

export const FULL_PACKAGE_TRANCHES: SoftwareTrancheItem[] = [
  { stage: 'پیش‌پرداخت', event: 'امضای قرارداد', percent: 15, amountLabel: '۱.۸ میلیارد', amountMT: 1800 },
  { stage: 'تحویل فاز ۳', event: 'Decision', percent: 35, amountLabel: '۴.۲ میلیارد', amountMT: 4200 },
  { stage: 'تحویل فاز ۴', event: 'شبیه‌سازی', percent: 20, amountLabel: '۲.۴ میلیارد', amountMT: 2400 },
  { stage: 'تحویل فاز ۵', event: 'C2', percent: 20, amountLabel: '۲.۴ میلیارد', amountMT: 2400 },
  { stage: 'پذیرش نهایی', event: 'فاز ۶', percent: 5, amountLabel: '۶۰۰ میلیون', amountMT: 600 },
  { stage: 'حسن انجام', event: '۶ ماه بعد', percent: 5, amountLabel: '۶۰۰ میلیون', amountMT: 600 },
];

export const SCIENTIFIC_LITERATURE_POSITIONING = [
  { field: 'Hybrid Warfare', literature: 'Hoffman, Korybko', gap: 'فقدان مدل C2', contribution: 'Mosaic C2' },
  { field: 'Economic Statecraft', literature: 'Blackwill, Harris', gap: 'فقدان سیستم', contribution: 'SoS Model' },
  { field: 'Sanctions Evasion', literature: 'Nance, Nephew', gap: 'فقدان AI', contribution: 'GNN + LLM' },
  { field: 'Mosaic Warfare', literature: 'DARPA', gap: 'فقط نظامی', contribution: 'بسط اقتصادی' },
  { field: 'Digital Twin', literature: 'Industry 4.0', gap: 'فقط صنعتی', contribution: 'اقتصاد کلان' },
];

export const DIAGRAM_CATEGORY_1_STRATEGIC = [
  { id: 'S1', name: 'System Context Diagram', standard: 'C4-L1', rendered: true, figureNote: 'معماری کلان و تعامل ذی‌نفعان' },
  { id: 'S2', name: 'Capability Map', standard: 'ArchiMate', rendered: true, figureNote: 'نقشه قابلیت‌های ۶۹ ماژول' },
  { id: 'S3', name: 'Stakeholder Map', standard: 'ArchiMate', rendered: true, figureNote: 'ماتریس دسترسی ۷ نقش' },
  { id: 'S4', name: 'Value Stream', standard: 'TOGAF', rendered: true, figureNote: 'زنجیره ارزش پیش‌بینی-عمل' },
  { id: 'S5', name: 'Strategic Alignment', standard: 'TOGAF', rendered: true, figureNote: 'هم‌راستایی دکترین و سلول‌ها' },
];

export const DIAGRAM_CATEGORY_2_C4 = [
  { id: 'C1', name: 'System Context', level: 'C4-L1', count: 1, rendered: true },
  { id: 'C2', name: 'Container Diagram', level: 'C4-L2', count: 1, rendered: true },
  { id: 'C3a–C3g', name: 'Component Diagrams (۷ لایه L1 تا L7)', level: 'C4-L3', count: 7, rendered: true },
  { id: 'C4', name: 'Code Diagrams (طرح‌واره‌ها و قراردادهای داده C4a–C4b)', level: 'C4-L4', count: 2, rendered: true },
  { id: 'C5', name: 'Dynamic Diagram (جریان صعودی و نزولی)', level: 'C4', count: 1, rendered: true },
  { id: 'C6', name: 'Deployment Diagram (۴ الگوی استقرار)', level: 'C4', count: 1, rendered: true },
];

export const DIAGRAM_CATEGORY_3_SEPEHR = [
  { id: 'D1', name: 'معماری هفت لایه کفیل-KAFIL و بلوپرینت کلان', figRef: 'شکل ۲ و ۳ · اطلس ص ۷۶', rendered: true },
  { id: 'D2', name: 'Mosaic C2 (۱۴ سلول عملیاتی)', figRef: 'شکل ۱۸ و ۱۹ · اطلس ص ۷۶', rendered: true },
  { id: 'D3', name: 'آینه دشمن (۴ سطح ادراکی)', figRef: 'شکل ۹ و ۱۰ · اطلس ص ۷۷', rendered: true },
  { id: 'D4', name: 'بردار حالت-موجودیت (۱۰ مؤلفه)', figRef: 'شکل ۸ · اطلس ص ۷۷', rendered: true },
  { id: 'D5', name: 'وب کشتار سه‌گانه (Kill Web)', figRef: 'شکل ۱۸ و ۱۹ · اطلس ص ۷۷', rendered: true },
  { id: 'D6', name: 'حلقه دوقلوی دیجیتال ۵ لایه', figRef: 'شکل ۱۵ و ۱۶ · اطلس ص ۷۷', rendered: true },
  { id: 'D7', name: 'جریان تولید و ارزیابی COA', figRef: 'شکل ۱۱ · اطلس ص ۷۸', rendered: true },
  { id: 'D8', name: 'نردبان تشدید هفت‌سطحی', figRef: 'شکل ۲۵ · اطلس ص ۷۸', rendered: true },
  { id: 'D9', name: 'جریان داده صعودی L1 ← L7', figRef: 'شکل ۳ · اطلس ص ۷۸', rendered: true },
  { id: 'D10', name: 'جریان فرمان نزولی L7 ← L1', figRef: 'شکل ۳ · اطلس ص ۷۸', rendered: true },
  { id: 'D11–D20', name: '۱۰ دیاگرام ویژه لایه‌ای (Active Inference, Pipeline L1, Scenario Matrix, TDA, Conformal, Doctrine Z3, Zero-Trust, Clock, Gantt, S-Curve)', figRef: 'اشکال متعدد · اطلس ص ۷۹–۸۱', rendered: true },
  { id: 'D21', name: 'کاتالوگ جامع ۶۹ ماژول در ۷ لایه', figRef: 'فصل ۱۷ · اطلس ص ۸۱', rendered: true },
];

export const DIAGRAM_CATEGORIES_4_TO_15 = [
  { code: 'DA1–DA12', name: 'داده (مدل هسته، بردار حالت، ۶ موتور ذخیره، خط لوله ۸ مرحله‌ای)', count: 12, status: 'اطلس ص ۸۱–۸۴ · ترسیم کامل ✓' },
  { code: 'IA1–IA8', name: 'یکپارچه‌سازی (Event Streaming, FastAPI/GraphQL, Shared Store, Milvus, WebSocket)', count: 8, status: 'اطلس ص ۸۴–۸۶ · ترسیم کامل ✓' },
  { code: 'SA1–SA12', name: 'امنیت (Zero Trust, MLS سطح ۱ تا ۴, Data Diode, PQC, ZKP, Honeypot)', count: 12, status: 'اطلس ص ۸۶–۸۹ · ترسیم کامل ✓' },
  { code: 'DI1–DI10', name: 'استقرار (Full, Forward, Edge, Air-Gap, BOM سخت‌افزار و کلاستر)', count: 10, status: 'اطلس ص ۸۹–۹۲ · ترسیم کامل ✓' },
  { code: 'AI1–AI8', name: 'AI/ML (۷ رده مدل هوش مصنوعی از Foundation LLM تا Federated Learning)', count: 8, status: 'اطلس ص ۹۲–۹۴ · ترسیم کامل ✓' },
  { code: 'OP1–OP8', name: 'عملیاتی (ساعت روزانه ۰۶:۰۰–۲۰:۰۰، چرخه هفتگی/ماهانه، SLA)', count: 8, status: 'اطلس ص ۹۴–۹۶ · ترسیم کامل ✓' },
  { code: 'BD1–BD10', name: 'رفتاری (توالی سناریو، بازی MARL، خودترمیم‌شوندگی ۵ ثانیه‌ای)', count: 10, status: 'اطلس ص ۹۶–۹۸ · ترسیم کامل ✓' },
  { code: 'DO1–DO6', name: 'DevOps (CI/CD آفلاین، مخزن امضاشده Air-Gap، مانیتورینگ)', count: 6, status: 'اطلس ص ۹۸–۱۰۰ · ترسیم کامل ✓' },
  { code: 'GC1–GC5', name: 'حاکمیت (DataHub, Data Contracts, OpenLineage, DVC, RACI)', count: 5, status: 'اطلس ص ۱۰۰–۱۰۱ · ترسیم کامل ✓' },
  { code: 'QA1–QA6', name: 'کیفیت (۶ بسته آزمون V&V، Delphi 10 خبره، ۳ Wargame، SUS بالای ۸۰)', count: 6, status: 'اطلس ص ۱۰۱–۱۰۲ · ترسیم کامل ✓' },
  { code: 'BR1–BR5', name: 'کسب‌وکار (۴ بسته تجاری، ROI، کف قیمت و اقساط)', count: 5, status: 'اطلس ص ۱۰۳–۱۰۴ · ترسیم کامل ✓' },
  { code: 'DM1–DM4', name: 'DDD (محدوده‌های بافتار F0 و سلول‌های C1–C14)', count: 4, status: 'اطلس ص ۱۰۴–۱۰۵ · ترسیم کامل ✓' },
];

export interface GlossaryDomain {
  title: string;
  entries: { term: string; definition: string }[];
}

export const APPENDIX_B_GLOSSARY_DOMAINS: GlossaryDomain[] = [
  {
    title: 'اصطلاحات معماری',
    entries: [
      { term: 'Entity-State Vector', definition: 'بردار حالت احتمالی هر موجودیت — شامل ۱۰ مؤلفه (هویت، صفات، روابط، رفتار، نیت، مواجهه، جایگزین، نگاه دشمن، عدم‌قطعیت، شواهد)' },
      { term: 'Temporal KG', definition: 'گراف دانش زمان‌مند — هر یال بازه اعتبار زمانی دارد' },
      { term: 'Adversary Mirror', definition: 'آینه دشمن — مدل‌سازی دشمن از ما در سه سطح مرتبه‌ای (به‌همراه سطح ۰ واقعیت)' },
      { term: 'Common Data Fabric', definition: 'لایه داده مشترک (F0) که همه هفت لایه را به‌صورت جریان‌محور به هم متصل می‌کند' },
    ],
  },
  {
    title: 'اصطلاحات تصمیم‌سازی',
    entries: [
      { term: 'COA', definition: 'Course of Action — گزینه اقدام تولیدشده از موقعیت، اهداف و محدودیت‌ها' },
      { term: 'MCDM', definition: 'Multi-Criteria Decision Making — تصمیم‌گیری چندمعیاره با ۶ فیلتر تطبیقی' },
      { term: 'DSI', definition: 'Decision Superiority Index — شاخص کمی برتری و چابکی چرخه تصمیم' },
      { term: 'Doctrine-as-Code', definition: 'دکترین به‌عنوان قاعده اجرایی — قابل تست، نسخه‌پذیر و اثبات‌پذیر صوری' },
    ],
  },
  {
    title: 'اصطلاحات فرماندهی و کنترل (C2)',
    entries: [
      { term: 'Mosaic C2', definition: 'معماری فرماندهی موزائیکی با ۱۴ سلول تخصصی و خودترمیم‌شونده' },
      { term: 'Kill Web', definition: 'وب کشتار سه‌گانه — سایبری، اقتصادی، شناختی بدون گلوگاه متمرکز' },
      { term: 'Intent', definition: 'فرمان و نیت واحد فرمانده — چارچوبی که سلول‌ها در آن اختیار عمل در لبه دارند' },
      { term: 'Second-Order Modeling', definition: 'مدل‌سازی مرتبه دوم — مدل‌سازی دید دشمن از مدل ما از او' },
    ],
  },
  {
    title: 'اصطلاحات فنی و هوش مصنوعی',
    entries: [
      { term: 'ABM', definition: 'Agent-Based Model — مدل عامل-محور شبیه‌سازی کنشگران اقتصادی' },
      { term: 'GNN', definition: 'Graph Neural Network — شبکه عصبی گرافی برای کشف الگو و انتشار شوک' },
      { term: 'MARL', definition: 'Multi-Agent Reinforcement Learning — یادگیری تقویتی چندعاملی و خودبازی ۴ جناحه' },
      { term: 'LLM-grounded', definition: 'مدل زبانی بزرگ که در گراف دانش و شواهد لنگر انداخته است (KG-RAG)' },
      { term: 'Digital Twin', definition: 'دوقلوی دیجیتال ۵ لایه اقتصاد — شبیه‌سازی اثر تحریم و COA قبل از اجرای واقعی' },
    ],
  },
];
