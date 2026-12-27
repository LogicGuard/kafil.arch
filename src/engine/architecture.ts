export type LayerId = 'FABRIC' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7';

export interface ArchitectureModule {
  id: string;
  name: string;
  englishName: string;
  layerId: LayerId;
  mission: string;
  algorithm: string;
  inputs: string[];
  outputs: string[];
  slaTarget: string;
}

export interface LayerSpec {
  id: LayerId;
  order: number; // 0 = Fabric, 1..7 = L1..L7
  code: string;
  titleFa: string;
  titleEn: string;
  edgeTag: string;
  colorHex: string;
  secondaryHex: string;
  mission: string;
  paradigmNote: string;
  throughput: string;
  latencySla: string;
  protocols: string[];
  technologies: string[];
  coreMechanisms: { name: string; detail: string; metric: string }[];
  modules: ArchitectureModule[];
}

export interface MosaicCell {
  id: string;
  nameFa: string;
  domain: string;
  mission: string;
  authority: string;
  fabricChannel: string;
  cadence: string;
}

export interface McdmFilter {
  id: string;
  nameEn: string;
  nameFa: string;
  criterion: string;
  defaultWeight: number;
  direction: 'maximize' | 'minimize';
}

export interface CoaCandidate {
  id: string;
  titleFa: string;
  category: string;
  scores: Record<string, number>; // 0..100 for F1..F6 (for F3 Escalation: higher = higher escalation risk)
}

export interface EvaluatedCoa extends CoaCandidate {
  weightedScore: number;
  rank: number;
  doctrineStatus: 'approved' | 'conditional' | 'hold';
}

export interface DsiInputs {
  speed: number;       // 0.1 .. 10
  quality: number;     // 0.1 .. 1
  adaptation: number;  // 0.1 .. 1
  friction: number;    // 0.1 .. 5
  uncertainty: number; // 0.1 .. 5
}

export interface MultiIntStream {
  code: string;
  nameFa: string;
  content: string;
  frequency: string;
  granularity: string;
  ingestionProtocol: string;
}

export interface RoadmapPhase {
  id: number;
  title: string;
  startWeek: number;
  durationWeeks: number;
  personMonths: number;
  deliverable: string;
  gateId: string;
  gateCriterion: string;
}

export const MULTI_INT_STREAMS: MultiIntStream[] = [
  { code: 'FININT', nameFa: 'اطلاعات مالی', content: 'تراکنش‌های بانکی، جریان تسویه، بانکداری سایه، سوئیفت و ریل‌های جایگزین', frequency: 'جریان زنده', granularity: 'فرد–تراکنش', ingestionProtocol: 'Kafka ISO-20022 / FIX' },
  { code: 'TRADEINT', nameFa: 'اطلاعات تجاری', content: 'اسناد حمل، بارنامه‌ها، فاکتورها و کدهای تعرفه گمرکی (HS Codes)', frequency: 'روزانه', granularity: 'محموله', ingestionProtocol: 'REST / SFTP / Parquet' },
  { code: 'SIGINT', nameFa: 'اطلاعات سیگنالی قانونی', content: 'ترافیک شبکه مالی، فراداده ارتباطی و الگوهای تبادل دیجیتال مجاز', frequency: 'جریان زنده', granularity: 'سطح بسته', ingestionProtocol: 'gRPC Stream' },
  { code: 'OSINT', nameFa: 'اطلاعات منبع‌باز', content: 'اخبار اقتصادی، بولتن‌های رسمی، گزارش‌های تحلیلی و اسناد پژوهشی', frequency: 'جریان زنده', granularity: 'سند', ingestionProtocol: 'Playwright / RSS / NLP' },
  { code: 'SOCMINT', nameFa: 'اطلاعات رسانه‌های اجتماعی', content: 'شبکه‌های اجتماعی، تحلیل روایت، موج‌سنجی احساسات و بازیگران افکار عمومی', frequency: 'جریان زنده', granularity: 'پست–فرد', ingestionProtocol: 'Streaming WebSocket' },
  { code: 'GEOINT', nameFa: 'اطلاعات مکانی-ماهواره‌ای', content: 'تصاویر ماهواره‌ای، رادار SAR، سیگنال‌های AIS دریایی و RF', frequency: 'ساعتی', granularity: 'جسم/ناوگان', ingestionProtocol: 'GeoParquet / AIS Feed' },
  { code: 'HUMINT', nameFa: 'اطلاعات انسانی', content: 'گزارش‌های میدانی ساختاریافته و ارزیابی شبکه‌های انسانی مجاز', frequency: 'رویدادی', granularity: 'شبکه–فرد', ingestionProtocol: 'Air-Gapped Vault Sync' },
  { code: 'DESIGNINT', nameFa: 'اطلاعات تحریم‌گذاری', content: 'الگوهای لیست‌گذاری OFAC/EU/UK و منطق هدف‌گیری نهادها', frequency: 'روزانه', granularity: 'تعیین (Designation)', ingestionProtocol: 'Schema Registry XML/JSON' },
  { code: 'COUNTERINT', nameFa: 'ضدجاسوسی اقتصادی', content: 'پایش تلاش‌های نفوذ، شناسایی واسطه‌های ریسکی و نشت الگویی', frequency: 'جریان زنده', granularity: 'شبکه', ingestionProtocol: 'Zero-Trust Telemetry' },
];

export const ARCHITECTURE_LAYERS: LayerSpec[] = [
  {
    id: 'FABRIC',
    order: 0,
    code: 'F0',
    titleFa: 'لایه داده مشترک (بزرگراه اطلاعاتی)',
    titleEn: 'Common Data Fabric',
    edgeTag: 'SHARED DATA BACKBONE',
    colorHex: '#475569',
    secondaryHex: '#94a3b8',
    mission: 'اتصال افقی و بی‌درنگ تمام هفت لایه از طریق بردار حالت-موجودیت، گراف دانش زمان‌مند و زنجیره شواهد قابل ممیزی.',
    paradigmNote: 'هیچ جزیره داده مجزایی وجود ندارد؛ تمام ماژول‌ها بر روی قراردادهای داده هم‌تراز (Data Contracts) و خط لوله بدون‌بچ کار می‌کنند.',
    throughput: '1,000,000 msg/s',
    latencySla: '< 15 ms',
    protocols: ['Apache Kafka (Avro/Protobuf)', 'Confluent Schema Registry', 'OpenLineage', 'gRPC mTLS'],
    technologies: ['Apache Kafka', 'Neo4j Cluster', 'TimescaleDB', 'Milvus Vector DB', 'MinIO S3', 'DataHub'],
    coreMechanisms: [
      { name: 'Entity-State Vector', detail: 'بردار احتمالی حالت هر موجودیت با ماتریس کوواریانس و عدم‌قطعیت', metric: '10^7 موجودیت' },
      { name: 'Evidence Chain Ledger', detail: 'ثبت تغییرناپذیر منشأ ادعا، منبع و ضریب اطمینان برای توضیح‌پذیری', metric: '100% Traceable' },
      { name: 'Data Contracts & Lineage', detail: 'اعتبارسنجی خودکار Great Expectations و نسخه‌بندی DVC', metric: 'Zero Drift' },
    ],
    modules: [
      { id: 'F0-A', name: 'گذرگاه جریان رویداد', englishName: 'Event Streaming Bus', layerId: 'FABRIC', mission: 'انتقال رویدادهای چنددامنه‌ای با تضمین ترتیب و بدون پردازش بچ', algorithm: 'Partitioned Log Replication', inputs: ['L1-L7 Events'], outputs: ['Subscribed Microservices'], slaTarget: '< 10ms' },
      { id: 'F0-B', name: 'مخزن بردار حالت', englishName: 'Entity-State Store', layerId: 'FABRIC', mission: 'نگهداری توزیع احتمالی وضعیت فعلی تمام موجودیت‌ها و کانال‌ها', algorithm: 'Bayesian Incremental Update', inputs: ['Fusion Updates'], outputs: ['COP & Decision Engine'], slaTarget: '< 50ms' },
    ],
  },
  {
    id: 'L1',
    order: 1,
    code: 'L1',
    titleFa: 'گردآوری هوشمند چندمنبعی',
    titleEn: 'Collection Edge',
    edgeTag: 'MULTI-INT INGESTION',
    colorHex: '#2563eb',
    secondaryHex: '#60a5fa',
    mission: 'گردآوری هوشمند از ۹ جریان اطلاعاتی، نرمال‌سازی طرح‌واره، اولویت‌بندی منابع و شکار سیگنال‌های زودهنگام.',
    paradigmNote: 'تبدیل جریان ناهمگون منابع به رویدادهای استاندارد با نمونه‌گیری Active Learning.',
    throughput: '1,000,000 msg/s',
    latencySla: '< 100 ms',
    protocols: ['Kafka Streams', 'Apache Flink', 'WebSockets', 'ISO-20022'],
    technologies: ['Apache Kafka', 'Apache Flink', 'Playwright Collectors', 'Confluent Schema Registry'],
    coreMechanisms: [
      { name: 'Active Learning Sampler', detail: 'اولویت‌بندی خودکار حسگرها بر اساس ارزش اطلاعاتی (VOI)', metric: '4.2x Signal Gain' },
      { name: 'Schema Normalization', detail: 'نگاشت لحظه‌ای فرمت‌های مالی، گمرکی و ماهواره‌ای به طرح‌واره هسته', metric: '99.98% Valid' },
    ],
    modules: [
      { id: 'M1', name: 'نگهبان تحریم (S-Watch)', englishName: 'Sanctions Early Watch', layerId: 'L1', mission: 'رصد لحظه‌ای و هشدار زودهنگام لیست‌گذاری‌ها و تغییرات مقرراتی', algorithm: 'Streaming Anomaly + NLP Classifier', inputs: ['OSINT', 'DESIGNINT'], outputs: ['Early Warning Alert'], slaTarget: '< 60s' },
      { id: 'M1-A', name: 'رادار تعیین هدف', englishName: 'Designation Radar', layerId: 'L1', mission: 'پیش‌بینی تعیین‌های جدید OFAC/EU/UK پیش از انتشار رسمی', algorithm: 'Gradient Boosted Survival Model', inputs: ['DESIGNINT', 'SOCMINT'], outputs: ['Designation Risk Score'], slaTarget: 'Daily + Stream' },
      { id: 'M1-B', name: 'رصد فشار سیاسی', englishName: 'Political Pressure Monitor', layerId: 'L1', mission: 'پایش لوایح کنگره، بیانیه‌های اجرایی و مواضع ائتلاف‌های تحریمی', algorithm: 'Multilingual Transformer NER', inputs: ['OSINT', 'SOCMINT'], outputs: ['Policy Trajectory'], slaTarget: '< 5m' },
      { id: 'M1-C', name: 'ردیاب انطباق کشور ثالث', englishName: 'Third-Country Compliance Tracker', layerId: 'L1', mission: 'تحلیل رفتار انطباقی بانک‌ها و شرکت‌های واسط در حوزه‌های ثالث', algorithm: 'Behavioral Drift Detection', inputs: ['FININT', 'TRADEINT'], outputs: ['Over-Compliance Index'], slaTarget: '< 1h' },
      { id: 'M1-D', name: 'رصد ناوگان دریایی', englishName: 'Maritime Fleet Tracker', layerId: 'L1', mission: 'ردیابی AIS، تصاویر راداری SAR، تغییر پرچم و انتقال کشتی‌به‌کشتی', algorithm: 'Kalman Filter + Dark-Vessel Fusion', inputs: ['GEOINT'], outputs: ['Vessel Track Vector'], slaTarget: 'Hourly' },
      { id: 'M1-E', name: 'رصد کانال فروش', englishName: 'Sales Channel Monitor', layerId: 'L1', mission: 'پایش حجم، تخفیف قیمتی، مشتریان و مسیرهای جایگزین فروش', algorithm: 'Time-Series Decomposition', inputs: ['TRADEINT', 'FININT'], outputs: ['Channel Health'], slaTarget: 'Daily' },
      { id: 'M1-F', name: 'ردیاب کسب فناوری', englishName: 'Tech Acquisition Radar', layerId: 'L1', mission: 'تحلیل زنجیره تأمین اقلام دومنظوره، ثبت اختراعات و گلوگاه‌های فناوری', algorithm: 'Supply Graph Traversal', inputs: ['TRADEINT', 'OSINT'], outputs: ['Tech Bottleneck Map'], slaTarget: 'Daily' },
      { id: 'M1-G', name: 'رصد اهرم‌های راهبردی', englishName: 'Leverage Chokepoint Monitor', layerId: 'L1', mission: 'پایش گلوگاه‌های اقتصادی، انرژی، ترانزیت و وابستگی‌های متقابل', algorithm: 'Centrality Sensitivity', inputs: ['GEOINT', 'TRADEINT'], outputs: ['Leverage Index'], slaTarget: '< 1h' },
      { id: 'M1-H', name: 'رصد دارایی‌های دیجیتال', englishName: 'Crypto & Ledger Monitor', layerId: 'L1', mission: 'خوشه‌بندی کیف‌پول‌ها، ردیابی صرافی‌ها و جریان استیبل‌کوین‌ها', algorithm: 'Heuristic Address Clustering + GNN', inputs: ['FININT'], outputs: ['On-Chain Flow'], slaTarget: '< 30s' },
      { id: 'M1-I', name: 'رصد استانداردهای بین‌المللی', englishName: 'Global Standards Watch', layerId: 'L1', mission: 'پایش مصوبات FATF، شورای امنیت و دستورالعمل‌های تطبیق بانکی', algorithm: 'Semantic Diff Engine', inputs: ['OSINT', 'DESIGNINT'], outputs: ['Compliance Delta'], slaTarget: 'Daily' },
    ],
  },
  {
    id: 'L2',
    order: 2,
    code: 'L2',
    titleFa: 'همجوشی چنددامنه‌ای',
    titleEn: 'Fusion Edge',
    edgeTag: 'TEMPORAL KG & COP',
    colorHex: '#dc2626',
    secondaryHex: '#f87171',
    mission: 'همجوشی داده‌های چندمنبعی به تصویر عملیاتی مشترک (COP) با گراف دانش زمان‌مند و حل هویت احتمالی.',
    paradigmNote: 'فراتر از جداول رابطه‌ای: گراف‌های چندلایه با یال‌های زمان‌دار و عدم‌قطعیت کمی‌سازی‌شده.',
    throughput: '250,000 updates/s',
    latencySla: '< 100 ms',
    protocols: ['Bolt / Cypher', 'GraphQL Federation', 'gRPC'],
    technologies: ['Neo4j', 'TGAT / TGN / RE-NET', 'Hypergraph NN', 'Fellegi-Sunter + Active Learning'],
    coreMechanisms: [
      { name: 'Temporal Knowledge Graph', detail: 'مدل‌سازی تغییر روابط در گذر زمان با TGAT و TGN', metric: '10^7 گره / 10^8 یال' },
      { name: 'Probabilistic Entity Resolution', detail: 'ادغام هویت‌های پوششی و چنداسمی با ماتریس اطمینان', metric: 'F1 > 0.94' },
      { name: 'Higher-Order Hypergraph', detail: 'تشخیص ساختارهای گروهی چندنفره (کارتل، شبکه واسط)', metric: 'Simplex2Vec' },
    ],
    modules: [
      { id: 'M2', name: 'شبکه‌نگار کفیل (S-Net)', englishName: 'Economic-Financial Graph Mapper', layerId: 'L2', mission: 'نگاشت ۷ گراف تخصصی (مالی، تجاری، ناوگان، فناوری، منطقه‌ای، اهرم و زمان‌مند)', algorithm: 'TGN + Link Prediction', inputs: ['Normalized L1 Streams'], outputs: ['7 Domain Knowledge Graphs'], slaTarget: '< 100ms' },
      { id: 'M4', name: 'موتور همجوشی (S-Fusion)', englishName: 'Multimodal Bayesian Fusion', layerId: 'L2', mission: 'ادغام متن، تصویر ماهواره، عدد و سیگنال به بردار حالت واحد', algorithm: 'Multimodal Cross-Attention + Bayes', inputs: ['Multi-INT Signals'], outputs: ['Common Operational Picture'], slaTarget: '< 100ms' },
      { id: 'M2-A', name: 'ممیزی مواجهه', englishName: 'Exposure Audit Engine', layerId: 'L2', mission: 'محاسبه مواجهه مستقیم و غیرمستقیم نهادها در افق‌های ۳۰، ۹۰ و ۱۸۰ روزه', algorithm: 'Personalized PageRank Risk Propagation', inputs: ['Financial & Trade Graphs'], outputs: ['Exposure Tensor'], slaTarget: '< 1s' },
      { id: 'M2-B', name: 'ردیاب تبادل کالا', englishName: 'Barter & Clearing Tracker', layerId: 'L2', mission: 'ترازنامه تبادل پایاپای کالا و کشف عدم‌تعادل تسویه', algorithm: 'Bipartite Flow Balancing', inputs: ['TRADEINT', 'FININT'], outputs: ['Clearing Balance Sheet'], slaTarget: '< 5s' },
      { id: 'M2-C', name: 'ردیاب ریل‌های مالی', englishName: 'Alternative Rail Tracker', layerId: 'L2', mission: 'پایش ظرفیت و اصطکاک ریل‌های SPFS، CIPS، INSTEX و تسویه دوجانبه', algorithm: 'Max-Flow Min-Cut Capacity', inputs: ['FININT'], outputs: ['Rail Capacity Map'], slaTarget: '< 2s' },
    ],
  },
  {
    id: 'L3',
    order: 3,
    code: 'L3',
    titleFa: 'تولید دانش راهبردی',
    titleEn: 'Knowledge Edge',
    edgeTag: 'CAUSAL & HYPOTHESIS',
    colorHex: '#d97706',
    secondaryHex: '#fbbf24',
    mission: 'تولید فرضیه، کشف روابط علّی، استخراج نظریه و نگهداری کتابخانه زنده الگوهای فرار و مقابله.',
    paradigmNote: 'عبور از بازیابی صرف داده به استنتاج انفجاری (Abduction) با لنگر انداختن مدل‌های زبانی در گراف دانش.',
    throughput: '10,000 inferences/min',
    latencySla: '< 15 s',
    protocols: ['LangChain KG-RAG', 'DoWhy / Causal-Learn', 'gRPC'],
    technologies: ['LLM Grounded in KG', 'PC / FCI Algorithm', 'Do-Calculus', 'Online Pattern Mining'],
    coreMechanisms: [
      { name: 'Grounded Hypothesis Gen', detail: 'تولید فرضیه‌های رتبه‌بندی‌شده با پیشین بیزین از روی ناهنجاری‌ها', metric: 'Top-K Verified' },
      { name: 'Causal Discovery (SCM)', detail: 'تمایز علیت واقعی از همبستگی ظاهری با الگوریتم‌های PC و FCI', metric: 'Do-Calculus Ready' },
      { name: 'Pattern Library (33 Tactics)', detail: 'کتابخانه زنده ۳۳ تکنیک فرار و ضدتحریم با به‌روزرسانی پیوسته', metric: '33+ Active Patterns' },
    ],
    modules: [
      { id: 'M3-A', name: 'مولد فرضیه', englishName: 'Hypothesis Generator', layerId: 'L3', mission: 'تبدیل مشاهدات غیرعادی به فرضیه‌های رتبه‌بندی‌شده با شواهد پشتیبان', algorithm: 'Abductive LLM + Bayesian Prior', inputs: ['COP Anomalies'], outputs: ['Ranked Hypotheses + Evidence'], slaTarget: '< 10s' },
      { id: 'M3-B', name: 'موتور کشف علّی', englishName: 'Causal Discovery Engine', layerId: 'L3', mission: 'ساخت گراف علّی ساختاریافته برای پیش‌بینی اثر مداخلات', algorithm: 'PC + FCI + Do-Calculus', inputs: ['Time-Series + KG'], outputs: ['Structural Causal Model'], slaTarget: '< 30s' },
      { id: 'M3-C', name: 'استخراج‌گر نظریه', englishName: 'Theory Extractor', layerId: 'L3', mission: 'استخراج قواعد پایدار و ناورداها از مطالعه موردی بحران‌های گذشته', algorithm: 'Invariant Causal Prediction', inputs: ['Historical Cases'], outputs: ['Strategic Invariants'], slaTarget: 'Batch/Event' },
      { id: 'M3-D', name: 'کتابخانه زنده الگو', englishName: 'Living Pattern Library', layerId: 'L3', mission: 'مدیریت ۳۳ الگوی عملیاتی تحریم و ضدتحریم با یادگیری آنلاین', algorithm: 'Online Subgraph Mining', inputs: ['Verified Incidents'], outputs: ['Pattern Signatures'], slaTarget: 'Real-time' },
      { id: 'M3-E', name: 'آینه دشمن', englishName: 'Adversary Mirror', layerId: 'L3', mission: 'بازسازی تصویر عملیات ما از دید حسگرها و مدل‌های تحلیلگر رقیب', algorithm: 'Inverse Observation Modeling', inputs: ['All-Source + Op Logs'], outputs: ['Visibility Risk Map'], slaTarget: '< 5s' },
      { id: 'M3-F', name: 'استخراج‌گر دکترین دشمن', englishName: 'Adversary Doctrine Extractor', layerId: 'L3', mission: 'کشف قواعد تصمیم و خطوط قرمز احتمالی طرف تحریم‌کننده', algorithm: 'Inverse Reinforcement Learning', inputs: ['DESIGNINT', 'OSINT'], outputs: ['Adversary Policy Model'], slaTarget: '< 1m' },
    ],
  },
  {
    id: 'L4',
    order: 4,
    code: 'L4',
    titleFa: 'پشتیبانی تصمیم و طراحی اقدام',
    titleEn: 'Decision Edge',
    edgeTag: 'COA & MCDM ENGINE',
    colorHex: '#059669',
    secondaryHex: '#34d399',
    mission: 'تولید خلاقانه گزینه‌های اقدام (COA)، غربالگری با ۶ فیلتر MCDM، محاسبه شاخص DSI و ارائه زنجیره توضیح‌پذیری.',
    paradigmNote: 'ماشین گزینه‌های رتبه‌بندی‌شده با هزینه، مشروعیت و ریسک تشدید می‌آفریند؛ تصمیم نهایی همواره انسانی است.',
    throughput: '1,200 COA evals/min',
    latencySla: '< 5 min',
    protocols: ['FastAPI REST', 'GraphQL Subscriptions', 'Audit Event Log'],
    technologies: ['AHP / TOPSIS / ELECTRE / PROMETHEE', 'Constrained LLM Planner', 'SHAP / Evidence Graph'],
    coreMechanisms: [
      { name: 'COA Synthesis', detail: 'تجزیه هدف به زیرهدف، بازیابی سوابق و تولید گزینه‌های ترکیبی جدید', metric: '5–15 COA / Cycle' },
      { name: 'Adaptive 6-Filter MCDM', detail: 'تلفیق TOPSIS و PROMETHEE با یادگیری وزن از بازخورد عملیات', metric: '6 Weighted Axes' },
      { name: 'Decision Superiority Index', detail: 'کمی‌سازی سرعت، کیفیت و سازگاری چرخه تصمیم در برابر اصطکاک', metric: 'Live DSI Metric' },
    ],
    modules: [
      { id: 'M5', name: 'موتور ضدتحریم (S-Counter)', englishName: 'Counter-Sanctions Designer', layerId: 'L4', mission: 'طراحی بسته‌های اقدام اقتصادی، بانکی، حقوقی و لجستیکی', algorithm: 'Constraint Satisfaction + LLM', inputs: ['Situation S', 'Constraints C'], outputs: ['Action Packages'], slaTarget: '< 2m' },
      { id: 'M7', name: 'کنسول تصمیم (S-C2 Console)', englishName: 'Decision Workbench', layerId: 'L4', mission: 'ارائه گزینه‌های رتبه‌بندی‌شده با مقایسه چندمعیاره به فرمانده', algorithm: 'Interactive Pareto Frontier', inputs: ['Evaluated COAs'], outputs: ['Human Decision Record'], slaTarget: '< 1s UI' },
      { id: 'M4-A', name: 'مولد گزینه اقدام', englishName: 'COA Generator', layerId: 'L4', mission: 'ساخت گزینه‌های بدیع اقدام از ترکیب ابزارهای مجاز', algorithm: 'Hierarchical Task Network + LLM', inputs: ['Objectives', 'KG Cases'], outputs: ['Raw COA Set'], slaTarget: '< 60s' },
      { id: 'M4-B', name: 'موتور MCDM شش‌فیلتری', englishName: '6-Filter MCDM Engine', layerId: 'L4', mission: 'ارزیابی مشروعیت، انسجام، تشدید، اثربخشی، انتساب و برگشت‌پذیری', algorithm: 'TOPSIS + Adaptive AHP', inputs: ['Raw COAs', 'Weights'], outputs: ['Ranked COA Matrix'], slaTarget: '< 2s' },
      { id: 'M4-C', name: 'محاسبه‌گر DSI', englishName: 'DSI Calculator', layerId: 'L4', mission: 'پایش پیوسته شاخص برتری تصمیم و شناسایی گلوگاه‌های اصطکاک', algorithm: 'Composite Telemetry Formula', inputs: ['OODA Latency', 'Accuracy'], outputs: ['DSI Score'], slaTarget: 'Real-time' },
      { id: 'M4-D', name: 'موتور توضیح‌پذیری', englishName: 'Explainability Engine', layerId: 'L4', mission: 'تولید گزارش مستند مسیر علّی و شواهد پشتیبان هر توصیه', algorithm: 'Causal Attribution + Evidence Chain', inputs: ['COA + KG Subgraph'], outputs: ['Audit Explanation'], slaTarget: '< 5s' },
    ],
  },
  {
    id: 'L5',
    order: 5,
    code: 'L5',
    titleFa: 'طرح‌ریزی و سناریوسازی',
    titleEn: 'Planning Edge',
    edgeTag: 'SCENARIO & DMDU',
    colorHex: '#0d9488',
    secondaryHex: '#2dd4bf',
    mission: 'ساخت سناریوهای آینده، پسنگر (Backcasting)، شبیه‌سازی قوهای سیاه و آزمون استحکام طرح تحت عدم‌قطعیت عمیق.',
    paradigmNote: 'به جای پیش‌بینی یک آینده خطی، طرح‌ها در برابر صدها آینده متلاطم و رویدادهای حدی مقاوم‌سازی می‌شوند.',
    throughput: '500 Scenarios/run',
    latencySla: '< 3 min',
    protocols: ['Prefect / Airflow DAG', 'Ray Distributed', 'JSON Scenario Spec'],
    technologies: ['DMDU / Info-Gap', 'Min-Max Regret', 'Scenario Discovery (PRIM)', 'Generative Narrative'],
    coreMechanisms: [
      { name: 'DMDU Robustness', detail: 'بهینه‌سازی Min-Max Regret و Info-Gap برای بدترین سناریوهای ممکن', metric: '1000+ Futures' },
      { name: 'Backcasting Engine', detail: 'مسیرسازی معکوس از وضعیت مطلوب هدف تا اقدامات امروز', metric: 'Goal-Backward' },
    ],
    modules: [
      { id: 'M3', name: 'شبیه‌ساز سناریو (S-Sim)', englishName: 'Scenario Workbench', layerId: 'L5', mission: 'تلفیق روایت کیفی و مسیر کمی متغیرها در تقاطع عدم‌قطعیت‌ها', algorithm: 'Morphological Analysis + Monte Carlo', inputs: ['Drivers', 'Uncertainties'], outputs: ['Scenario Matrix'], slaTarget: '< 2m' },
      { id: 'M5-A', name: 'مولد سناریو', englishName: 'Scenario Generator', layerId: 'L5', mission: 'تولید سناریوهای سازگار حول ۲ تا ۳ محور عدم‌قطعیت کلیدی', algorithm: 'Cross-Impact Balance', inputs: ['L3 Causal Graph'], outputs: ['Scenario Set'], slaTarget: '< 60s' },
      { id: 'M5-B', name: 'موتور پسنگر', englishName: 'Backcasting Engine', layerId: 'L5', mission: 'تعیین نقاط عطف و پیش‌نیازهای زمانی برای رسیدن به وضعیت مطلوب', algorithm: 'Backward Reachability Graph', inputs: ['End State', 'Constraints'], outputs: ['Milestone Roadmap'], slaTarget: '< 30s' },
      { id: 'M5-C', name: 'مولد رویداد حدی', englishName: 'Wild Card Generator', layerId: 'L5', mission: 'تولید شوک‌های نادر اما ویرانگر برای تست تاب‌آوری سیستم', algorithm: 'Extreme Value Sampling', inputs: ['Tail Risks'], outputs: ['Stress Scenarios'], slaTarget: '< 45s' },
      { id: 'M5-D', name: 'تحلیلگر استحکام', englishName: 'Robustness Analyzer', layerId: 'L5', mission: 'کشف الگوهای شکست طرح (Scenario Discovery) با PRIM و Info-Gap', algorithm: 'Patient Rule Induction Method', inputs: ['Plan + Futures'], outputs: ['Failure Boundaries'], slaTarget: '< 2m' },
    ],
  },
  {
    id: 'L6',
    order: 6,
    code: 'L6',
    titleFa: 'شبیه‌سازی و دوقلوی دیجیتال',
    titleEn: 'Simulation Edge',
    edgeTag: 'DIGITAL TWIN & MARL',
    colorHex: '#0891b2',
    secondaryHex: '#22d3ee',
    mission: 'اجرای نبردهای اقتصادی پیش از وقوع در دوقلوی دیجیتال اقتصاد با تلفیق ABM، پویایی سیستم، GNN، نظریه بازی و MARL.',
    paradigmNote: 'هر COA پیش از صدور فرمان در L7، در دوقلوی دیجیتال آزموده می‌شود تا پیامدهای مرتبه دوم و سوم آن آشکار شود.',
    throughput: '10^8 Agents / Sim',
    latencySla: '< 10 min (Full Twin)',
    protocols: ['Ray Core', 'PyTorch Distributed', 'gRPC Twin Sync'],
    technologies: ['Mesa ABM', 'System Dynamics', 'PyTorch Geometric (GNN)', 'PPO / MADDPG / QMIX', 'Mean-Field PDE'],
    coreMechanisms: [
      { name: '5-Layer Digital Twin', detail: 'هم‌افزایی لایه عامل (ABM)، کلان (SD)، شبکه (GNN)، بازی و علیت', metric: 'MAPE < 20%' },
      { name: 'Mean-Field Games (HJB)', detail: 'کاهش میلیون‌ها بنگاه به معادلات دیفرانسیل جزئی پیوسته', metric: 'O(1) Macro Scale' },
      { name: 'MARL Self-Play', detail: 'آموزش راهبردهای ضدتحریم با بازی خودکار چندعاملی (PPO/QMIX)', metric: 'Zero-Sum + Mixed' },
    ],
    modules: [
      { id: 'M6-A', name: 'دوقلوی دیجیتال اقتصاد', englishName: 'Economic Digital Twin', layerId: 'L6', mission: 'نگهداری کپی زنده و کالیبره‌شده اقتصاد تحت تحریم با بازخورد حسگرها', algorithm: 'Hybrid ABM + System Dynamics', inputs: ['L2 COP', 'Macro Telemetry'], outputs: ['Twin State Snapshot'], slaTarget: 'Continuous' },
      { id: 'M6-B', name: 'شبیه‌ساز اثر تحریم', englishName: 'Sanction Impact Simulator', layerId: 'L6', mission: 'سنجش موج شوک تحریم جدید بر زنجیره تأمین، ارز و تجارت', algorithm: 'Shock Propagation GNN', inputs: ['Proposed Sanction', 'Twin'], outputs: ['Sector Impact Curves'], slaTarget: '< 3m' },
      { id: 'M6-C', name: 'موتور ضدواقع', englishName: 'Counterfactual Engine', layerId: 'L6', mission: 'پاسخ به پرسش «اگر اقدام X را نمی‌کردیم چه می‌شد؟» با SCM', algorithm: 'Abduction-Action-Prediction', inputs: ['SCM', 'Historical Trace'], outputs: ['Counterfactual Delta'], slaTarget: '< 1m' },
      { id: 'M6-D', name: 'موتور بازی میدان-میانگین', englishName: 'Mean-Field Game Engine', layerId: 'L6', mission: 'حل همزمان معادلات پیوستگی و همیلتون-ژاکوبی-بلمن برای بازیگران انبوه', algorithm: 'Finite Difference HJB Solver', inputs: ['Population Density'], outputs: ['Equilibrium Trajectory'], slaTarget: '< 2m' },
      { id: 'M6-E', name: 'موتور یادگیری چندعاملی', englishName: 'MARL Self-Play Engine', layerId: 'L6', mission: 'کشف استراتژی‌های نوظهور در بازی‌های ۴نفره (ما، رقیب، متحد، بی‌طرف)', algorithm: 'MADDPG / QMIX / PPO', inputs: ['Reward Shaping', 'Twin'], outputs: ['Learned Policy Weights'], slaTarget: 'Async Training' },
    ],
  },
  {
    id: 'L7',
    order: 7,
    code: 'L7',
    titleFa: 'فرماندهی و کنترل موزائیکی',
    titleEn: 'C2 Edge',
    edgeTag: 'MOSAIC C2 & DOCTRINE',
    colorHex: '#7c3aed',
    secondaryHex: '#a78bfa',
    mission: 'هدایت ۱۴ سلول عملیات مستقل با نیت فرمانده واحد، اجرای دکترین به‌عنوان کد، وب کشتار شبکه‌ای و مدل‌سازی مرتبه دوم.',
    paradigmNote: 'نه سلسله‌مراتب شکننده و نه شبکه بی‌سر؛ فرماندهی موزائیکی خودترمیم‌شونده با اختیار در لبه.',
    throughput: '14 Autonomous Cells',
    latencySla: '< 60 s Command Sync',
    protocols: ['Doctrine Runtime API', 'Zero-Trust mTLS Mesh', 'Air-Gapped Command Bus'],
    technologies: ['Mosaic C2 Engine', 'Doctrine-as-Code DSL', 'Kill Web Orchestrator', 'Second-Order Cybernetics'],
    coreMechanisms: [
      { name: '14 Mosaic C2 Cells', detail: 'تفکیک حوزه‌ای (مالی، انرژی، ناوگان، حقوقی، روایت...) با یکپارچگی Intent', metric: '14 Cells / Self-Healing' },
      { name: 'Doctrine-as-Code', detail: 'قواعد حقوقی، خطوط قرمز و نردبان تشدید به صورت کد قابل تست و ممیزی', metric: '100% Red-Line Gate' },
      { name: 'Second-Order Modeling', detail: 'مدل‌سازی ۳ لایه ادراک: ما، رقیب، و مدل رقیب از مدل ما', metric: '3-Depth Cybernetics' },
    ],
    modules: [
      { id: 'M9', name: 'سلول سرخ (S-Red)', englishName: 'Adversarial Red Cell', layerId: 'L7', mission: 'شبیه‌سازی مداوم ذهنیت و حملات رقیب برای کشف آسیب‌پذیری‌های سامانه', algorithm: 'Adversarial Wargaming Loop', inputs: ['L3-L6 State'], outputs: ['Vulnerability Reports'], slaTarget: 'Monthly + Live' },
      { id: 'M7-A', name: 'موتور فرماندهی موزائیکی', englishName: 'Mosaic C2 Engine', layerId: 'L7', mission: 'هماهنگی ۱۴ سلول C1 تا C14 و بازپیکربندی خودکار هنگام اختلال یک سلول', algorithm: 'Dynamic Task Reallocation', inputs: ['Commander Intent', 'Cell Health'], outputs: ['Cell Directives'], slaTarget: '< 5s' },
      { id: 'M7-B', name: 'موتور اجرای دکترین', englishName: 'Doctrine Runtime', layerId: 'L7', mission: 'اعمال محدودیت‌های سخت، خطوط قرمز و حل تعارض قواعد پیش از اجرا', algorithm: 'Deterministic Policy Engine', inputs: ['COA', 'Context'], outputs: ['Verified / Hold Verdict'], slaTarget: '< 50ms' },
      { id: 'M7-C', name: 'موتور مرتبه دوم', englishName: 'Second-Order Cybernetics', layerId: 'L7', mission: 'تحلیل اثر مشاهده‌شدن اقدامات ما توسط حسگرهای دشمن (Foerster Loop)', algorithm: 'Recursive Epistemic Game', inputs: ['Adversary Mirror', 'Op Plan'], outputs: ['Signature Countermeasures'], slaTarget: '< 10s' },
      { id: 'M7-D', name: 'موتور وب کشتار سه‌گانه', englishName: 'Networked Kill Web', layerId: 'L7', mission: 'تبدیل زنجیره خطی به شبکه انعطاف‌پذیر حسگر-همجوشی-تصمیم-اثر-ارزیابی', algorithm: 'Any-Sensor-to-Any-Effector Routing', inputs: ['L1-L7 Mesh'], outputs: ['Closed-Loop Effects'], slaTarget: '< 60s' },
    ],
  },
];

export const MOSAIC_CELLS: MosaicCell[] = [
  { id: 'C1', nameFa: 'مالی–بانکی', domain: 'مالی', mission: 'مدیریت ریل‌های جایگزین، تسویه و شبکه‌های SPFS و CIPS', authority: 'کامل بر اتصالات بانکی', fabricChannel: 'fabric.c2.fin', cadence: 'پیوسته' },
  { id: 'C2', nameFa: 'انرژی', domain: 'اقتصادی', mission: 'بهینه‌سازی مسیرهای فروش، قیمت‌گذاری و قراردادهای پایدار', authority: 'کامل بر مسیریابی', fabricChannel: 'fabric.c2.nrg', cadence: 'ساعتی' },
  { id: 'C3', nameFa: 'حمل‌ونقل', domain: 'لجستیک', mission: 'مدیریت ناوگان، مسیرهای دریایی، پوشش بیمه و سیگنال AIS', authority: 'کامل بر عملیات ناوگان', fabricChannel: 'fabric.c2.mar', cadence: 'ساعتی' },
  { id: 'C4', nameFa: 'واسطه‌ها', domain: 'تجاری', mission: 'پایش، جایگزینی و کاهش ریسک شبکه‌های واسط تجاری', authority: 'کامل بر روابط شبکه', fabricChannel: 'fabric.c2.brk', cadence: 'روزانه' },
  { id: 'C5', nameFa: 'تبادل کالا', domain: 'تجاری', mission: 'توازن ترازنامه‌های پایاپای و شبکه‌های تهاتر بین‌المللی', authority: 'کامل بر عملیات تهاتر', fabricChannel: 'fabric.c2.brt', cadence: 'روزانه' },
  { id: 'C6', nameFa: 'دارایی دیجیتال', domain: 'فناوری مالی', mission: 'مدیریت نقدینگی دیجیتال، ریل‌های رمزنگاری و کیف‌پول‌ها', authority: 'کامل بر عملیات زنجیره‌ای', fabricChannel: 'fabric.c2.crp', cadence: 'پیوسته' },
  { id: 'C7', nameFa: 'حقوقی', domain: 'حاکمیتی', mission: 'طراحی دعاوی ICJ، قوانین مسدودسازی و دفاع مقرراتی', authority: 'کامل بر طراحی حقوقی', fabricChannel: 'fabric.c2.leg', cadence: 'رویدادی' },
  { id: 'C8', nameFa: 'روایت و رسانه', domain: 'شناختی', mission: 'عملیات روایی، شفاف‌سازی افکار عمومی و خنثی‌سازی جنگ روانی', authority: 'کامل بر عملیات رسانه‌ای', fabricChannel: 'fabric.c2.nar', cadence: 'پیوسته' },
  { id: 'C9', nameFa: 'اهرم دیپلماتیک', domain: 'ژئوپلیتیک', mission: 'مدیریت گلوگاه‌های راهبردی و سیگنالینگ حساب‌شده دیپلماتیک', authority: 'کامل بر سیگنالینگ', fabricChannel: 'fabric.c2.dip', cadence: 'رویدادی' },
  { id: 'C10', nameFa: 'اتحاد منطقه‌ای', domain: 'ائتلافی', mission: 'هماهنگی پیمان‌های دوجانبه و زنجیره‌های منطقه‌ای مقاوم', authority: 'کامل بر هم‌افزایی اتحاد', fabricChannel: 'fabric.c2.reg', cadence: 'هفتگی' },
  { id: 'C11', nameFa: 'فناوری', domain: 'صنعتی', mission: 'تأمین فناوری‌های کلیدی، بومی‌سازی و تاب‌آوری زنجیره دانش', authority: 'کامل بر کسب فناوری', fabricChannel: 'fabric.c2.tch', cadence: 'هفتگی' },
  { id: 'C12', nameFa: 'پاسخ نامتقارن', domain: 'بازدارندگی', mission: 'طراحی پاسخ‌های نامتقارن و تحمیل هزینه متقابل به تحریم‌گر', authority: 'کامل بر طراحی بازدارندگی', fabricChannel: 'fabric.c2.asm', cadence: 'رویدادی' },
  { id: 'C13', nameFa: 'ضدجاسوسی', domain: 'امنیتی', mission: 'حفاظت از شبکه‌ها، کشف نفوذ داخلی و فریب حساب‌شده (Deception)', authority: 'کامل بر عملیات حفاظت', fabricChannel: 'fabric.c2.ci', cadence: 'پیوسته' },
  { id: 'C14', nameFa: 'طرح‌ریزی بازسازی', domain: 'تاب‌آوری', mission: 'بازیابی سریع ساختارهای اقتصادی و لجستیکی پس از شوک', authority: 'کامل بر طرح‌ریزی بازیابی', fabricChannel: 'fabric.c2.rec', cadence: 'ماهانه' },
];

export const MCDM_FILTERS: McdmFilter[] = [
  { id: 'F1', nameEn: 'Legitimacy', nameFa: 'مشروعیت حقوقی–بین‌المللی', criterion: 'انطباق با اصول حقوق بین‌الملل و منشورهای چندجانبه', defaultWeight: 0.15, direction: 'maximize' },
  { id: 'F2', nameEn: 'Cohesion', nameFa: 'انسجام ائتلاف و هم‌پیمانان', criterion: 'حفظ هماهنگی شرکای منطقه‌ای و تجاری', defaultWeight: 0.15, direction: 'maximize' },
  { id: 'F3', nameEn: 'Escalation', nameFa: 'ریسک تشدید تقابل', criterion: 'احتمال تحریک واکنش نامتناسب یا تشدید بحران (کاهش ریسک مطلوب است)', defaultWeight: 0.20, direction: 'minimize' },
  { id: 'F4', nameEn: 'Effectiveness', nameFa: 'اثربخشی پیش‌بینی‌شده', criterion: 'تحقق هدف راهبردی بر اساس خروجی دوقلوی دیجیتال L6', defaultWeight: 0.25, direction: 'maximize' },
  { id: 'F5', nameEn: 'Attribution', nameFa: 'قابلیت انتساب و انکار', criterion: 'کنترل ردپای عملیاتی و مدیریت انتساب‌پذیری', defaultWeight: 0.10, direction: 'maximize' },
  { id: 'F6', nameEn: 'Reversibility', nameFa: 'قابلیت بازگشت و چرخش', criterion: 'امکان تعدیل یا توقف اقدام در صورت تغییر شرایط میدان', defaultWeight: 0.15, direction: 'maximize' },
];

export const SAMPLE_COAS: CoaCandidate[] = [
  {
    id: 'COA-01',
    titleFa: 'فعال‌سازی ریل تسویه دوجانبه و تهاتر کالایی هوشمند',
    category: 'مالی–تجاری (C1 + C5)',
    scores: { F1: 92, F2: 88, F3: 24, F4: 86, F5: 78, F6: 90 },
  },
  {
    id: 'COA-02',
    titleFa: 'تنوع‌بخشی مسیر ناوگان و بیمه‌نامه چندلایه منطقه‌ای',
    category: 'لجستیک–انرژی (C2 + C3)',
    scores: { F1: 88, F2: 82, F3: 35, F4: 84, F5: 72, F6: 80 },
  },
  {
    id: 'COA-03',
    titleFa: 'اقدام متقابل حقوقی در دیوان بین‌المللی + قانون مسدودسازی',
    category: 'حقوقی–روایی (C7 + C8)',
    scores: { F1: 98, F2: 91, F3: 18, F4: 64, F5: 95, F6: 94 },
  },
  {
    id: 'COA-04',
    titleFa: 'اعمال اهرم گلوگاهی با سیگنالینگ حساب‌شده تشدید',
    category: 'بازدارندگی نامتقارن (C9 + C12)',
    scores: { F1: 68, F2: 58, F3: 74, F4: 91, F5: 52, F6: 46 },
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  { id: 0, title: 'فاز ۰ — تثبیت و مهندسی هسته', startWeek: 0, durationWeeks: 4, personMonths: 8, deliverable: 'سند معماری نهایی و قراردادهای داده', gateId: 'G0', gateCriterion: 'تأیید رسمی معماری ۷ لایه و زیرساخت امنیتی' },
  { id: 1, title: 'فاز ۱ — پیاده‌سازی L1 و L2', startWeek: 4, durationWeeks: 8, personMonths: 16, deliverable: 'گراف دانش زنده + رادار تعیین OFAC/EU', gateId: 'G1', gateCriterion: 'عملیاتی شدن جریان ۱M msg/s و هشدار زیر ۶۰ ثانیه' },
  { id: 2, title: 'فاز ۲ — پیاده‌سازی L3 (تولید دانش)', startWeek: 12, durationWeeks: 8, personMonths: 16, deliverable: 'موتور فرضیه، کشف علّی و آینه دشمن', gateId: 'G2', gateCriterion: 'تولید فرضیه با لنگر دانشی و دقت علّی تأییدشده' },
  { id: 3, title: 'فاز ۳ — پیاده‌سازی L4 (پشتیبانی تصمیم)', startWeek: 20, durationWeeks: 6, personMonths: 12, deliverable: 'مولد COA + موتور ۶ فیلتر MCDM + DSI', gateId: 'G3', gateCriterion: 'تولید رتبه‌بندی‌شده COA با زنجیره شواهد زیر ۵ دقیقه' },
  { id: 4, title: 'فاز ۴ — پیاده‌سازی L5 و L6', startWeek: 26, durationWeeks: 10, personMonths: 20, deliverable: 'سناریوساز DMDU + دوقلوی دیجیتال + MARL', gateId: 'G4', gateCriterion: 'کالیبراسیون دوقلوی دیجیتال با MAPE کمتر از ۲۰٪' },
  { id: 5, title: 'فاز ۵ — پیاده‌سازی L7 (Mosaic C2)', startWeek: 36, durationWeeks: 8, personMonths: 16, deliverable: 'اتاق جنگ ۱۴ سلولی + Doctrine-as-Code', gateId: 'G5', gateCriterion: 'اجرای موفق ۳ رزمایش (Wargame) با ۱۴ سلول' },
  { id: 6, title: 'فاز ۶ — یکپارچه‌سازی و تحویل عملیاتی', startWeek: 44, durationWeeks: 4, personMonths: 8, deliverable: 'استقرار کامل، آزمون نفوذ و تحویل SLA ۹۹.۹٪', gateId: 'G6', gateCriterion: 'Zero Critical Vulnerability و SUS Score > 80' },
];

export const TECH_STACK_LAYERS = [
  { layer: 'Graph DB', primary: 'Neo4j Enterprise', alternative: 'ArangoDB', role: 'ذخیره و پیمایش ۷ گراف دانش زمان‌مند (۱۰ میلیون گره)' },
  { layer: 'Time-Series', primary: 'TimescaleDB', alternative: 'InfluxDB', role: 'ذخیره سری‌های زمانی مالی و تله‌متری (۱۰ میلیارد نقطه)' },
  { layer: 'Search Index', primary: 'Elasticsearch', alternative: 'OpenSearch', role: 'نمایه‌سازی و جستجوی متن‌باز اسناد (۱ میلیارد سند)' },
  { layer: 'Vector DB', primary: 'Milvus', alternative: 'Pinecone', role: 'جستجوی معنایی و RAG روی گراف (۱۰۰ میلیون بردار)' },
  { layer: 'Object Store', primary: 'MinIO Distributed', alternative: 'Ceph', role: 'ذخیره تصاویر SAR، اسناد خام و مدل‌ها (PB)' },
  { layer: 'Streaming', primary: 'Apache Kafka + Flink', alternative: 'RabbitMQ', role: 'بزرگراه داده جریان‌محور با تأخیر زیر ۱۰۰ میلی‌ثانیه' },
  { layer: 'Batch & Orchestration', primary: 'Spark + Airflow', alternative: 'Polars + Prefect', role: 'بازآموزش مدل‌ها و زمان‌بندی شبیه‌سازی‌های کلان' },
  { layer: 'AI / ML & ABM', primary: 'PyTorch + Ray + Mesa', alternative: 'TensorFlow + NetLogo', role: 'مدل‌های GNN، MARL، Mean-Field و شبیه‌ساز عامل‌بنیان' },
  { layer: 'API & Frontend', primary: 'FastAPI + React TS', alternative: 'Django REST + Vue', role: 'دروازه ممیزی‌شده mTLS و اتاق جنگ تحلیلی فرماندهی' },
  { layer: 'Deployment', primary: 'Kubernetes + Air-Gap', alternative: 'Podman Quadlet', role: 'استقرار ۴ حالته (Full, Forward, Edge, Air-Gap)' },
];

export const MLS_LEVELS = [
  { level: 'Open (سطح ۱)', data: 'OSINT، اخبار رسمی و گزارش‌های عمومی', access: 'تمامی نقش‌های مجاز', cds: 'استاندارد TLS / WAF' },
  { level: 'Protected (سطح ۲)', data: 'تحلیل‌های همجوشی‌شده و ماتریس‌های تجاری', access: 'تحلیلگران اطلاعاتی و اقتصادی', cds: 'Content Guard + RBAC' },
  { level: 'Sensitive (سطح ۳)', data: 'داده‌های FININT حساس و ارزیابی‌های عملیاتی', access: 'تیم تحلیل و افسران عملیات', cds: 'Hardware Data Diode' },
  { level: 'Critical (سطح ۴)', data: 'منابع HUMINT، کلیدهای انتساب و فرماندهی ارشد', access: 'فرماندهی ارشد C2 و سلول C13', cds: 'ایزولاسیون کامل Air-Gap' },
];

/**
 * Pure calculation for Decision Superiority Index (DSI):
 * DSI = (Speed * Quality * Adaptation) / (Friction * Uncertainty)
 */
export function calculateDSI(inputs: DsiInputs): number {
  const speed = Math.max(0.01, inputs.speed);
  const quality = Math.max(0.01, Math.min(1, inputs.quality));
  const adaptation = Math.max(0.01, Math.min(1, inputs.adaptation));
  const friction = Math.max(0.1, inputs.friction);
  const uncertainty = Math.max(0.1, inputs.uncertainty);

  const raw = (speed * quality * adaptation) / (friction * uncertainty);
  return Math.round(raw * 100) / 100;
}

/**
 * Evaluates and ranks COAs using weighted 6-filter MCDM scoring.
 * Automatically normalizes weights so adjustments remain consistent.
 * Also applies Doctrine-as-Code hard gates (e.g., high escalation + low legitimacy => hold).
 */
export function evaluateMCDM(
  coas: CoaCandidate[],
  weights: Record<string, number>,
  filters: McdmFilter[] = MCDM_FILTERS
): EvaluatedCoa[] {
  const totalWeight = filters.reduce((sum, f) => sum + Math.max(0, weights[f.id] ?? f.defaultWeight), 0);
  const safeTotal = totalWeight > 0 ? totalWeight : 1;

  const scored = coas.map((coa) => {
    let total = 0;
    for (const f of filters) {
      const w = Math.max(0, weights[f.id] ?? f.defaultWeight) / safeTotal;
      const rawVal = Math.max(0, Math.min(100, coa.scores[f.id] ?? 0));
      const effectiveVal = f.direction === 'minimize' ? 100 - rawVal : rawVal;
      total += w * effectiveVal;
    }

    const escalationRisk = coa.scores.F3 ?? 0;
    const legitimacy = coa.scores.F1 ?? 100;
    const reversibility = coa.scores.F6 ?? 100;

    let doctrineStatus: 'approved' | 'conditional' | 'hold' = 'approved';
    if (legitimacy < 70 || (escalationRisk > 70 && reversibility < 55)) {
      doctrineStatus = 'hold';
    } else if (escalationRisk > 50 || legitimacy < 80) {
      doctrineStatus = 'conditional';
    }

    return {
      ...coa,
      weightedScore: Math.round(total * 10) / 10,
      rank: 0,
      doctrineStatus,
    };
  });

  scored.sort((a, b) => b.weightedScore - a.weightedScore);
  return scored.map((item, idx) => ({ ...item, rank: idx + 1 }));
}

export function getLayerById(id: LayerId): LayerSpec | undefined {
  return ARCHITECTURE_LAYERS.find((layer) => layer.id === id);
}

export function searchArchitectureModules(query: string, layerFilter?: LayerId | 'ALL'): ArchitectureModule[] {
  const q = query.trim().toLowerCase();
  const allModules = ARCHITECTURE_LAYERS.flatMap((layer) => layer.modules);
  return allModules.filter((mod) => {
    if (layerFilter && layerFilter !== 'ALL' && mod.layerId !== layerFilter) {
      return false;
    }
    if (!q) return true;
    return (
      mod.id.toLowerCase().includes(q) ||
      mod.name.toLowerCase().includes(q) ||
      mod.englishName.toLowerCase().includes(q) ||
      mod.mission.toLowerCase().includes(q) ||
      mod.algorithm.toLowerCase().includes(q)
    );
  });
}

/**
 * Pure spatial math for 3D architectural stack positioning.
 * Ensures Fabric sits at the base (y = 0) and L1..L7 rise cleanly with zero overlap.
 */
export function computeLayerYPositions(explodedFactor: number): Record<LayerId, number> {
  const clamped = Math.max(0, Math.min(1, explodedFactor));
  const baseSpacing = 1.25;
  const extraSpacing = 1.15 * clamped;
  const step = baseSpacing + extraSpacing;

  return {
    FABRIC: 0,
    L1: step * 1,
    L2: step * 2,
    L3: step * 3,
    L4: step * 4,
    L5: step * 5,
    L6: step * 6,
    L7: step * 7,
  };
}

/**
 * Converts ASCII digits 0-9 to standard Persian digits ۰-۹.
 */
export function toPersianDigits(value: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)] ?? d);
}

export interface CompetitorComparison {
  system: string;
  origin: string;
  focusLayers: string;
  l1: number;
  l2: number;
  l3: number;
  l4: number;
  l5: number;
  l6: number;
  l7: number;
  limitationFa: string;
}

export const COMPETITOR_BENCHMARK: CompetitorComparison[] = [
  { system: 'کفیل (KAFIL) (KAFIL)', origin: 'بومی / راهبردی', focusLayers: 'تمام ۷ لایه (L1–L7)', l1: 96, l2: 96, l3: 94, l4: 95, l5: 92, l6: 94, l7: 95, limitationFa: 'پوشش کامل چرخه پیش‌بینی تا کنش موزائیکی' },
  { system: 'پالانتیر (Palantir)', origin: 'آمریکا', focusLayers: 'عمدتاً L1–L2', l1: 92, l2: 95, l3: 48, l4: 32, l5: 18, l6: 22, l7: 15, limitationFa: 'فاقد شبیه‌سازی ضدتحریم و فرماندهی اقتصادی توزیع‌شده' },
  { system: 'خارون (Kharon)', origin: 'آمریکا', focusLayers: 'منحصراً L1–L2', l1: 85, l2: 90, l3: 35, l4: 12, l5: 8, l6: 5, l7: 5, limitationFa: 'متمرکز بر کشف شبکه‌های فرار؛ بدون تولید اقدام' },
  { system: 'سایاری (Sayari)', origin: 'آمریکا', focusLayers: 'منحصراً L2', l1: 82, l2: 88, l3: 24, l4: 10, l5: 5, l6: 5, l7: 5, limitationFa: 'پوشش ۲۵۰+ حوزه قضایی بدون سناریو و دوقلوی دیجیتال' },
  { system: 'چین‌آنالیسیس (Chainalysis)', origin: 'آمریکا', focusLayers: 'L1–L2 (رمزارز)', l1: 88, l2: 84, l3: 30, l4: 14, l5: 5, l6: 8, l7: 5, limitationFa: 'تخصصی برای بلاکچین و ممیزی قضایی؛ فاقد L3 تا L7' },
  { system: 'آندوریل (Anduril)', origin: 'آمریکا', focusLayers: 'نظامی C2', l1: 84, l2: 80, l3: 55, l4: 60, l5: 42, l6: 65, l7: 90, limitationFa: 'طراحی‌شده برای میدان نبرد نظامی، نه جنگ ترکیبی اقتصادی' },
];

export interface StakeholderRole {
  role: string;
  need: string;
  layers: boolean[]; // F0, L1..L7
}

export const STAKEHOLDER_ROLES: StakeholderRole[] = [
  { role: 'تحلیلگر اطلاعاتی', need: 'رصد، کشف الگو، فرضیه‌سازی علّی و تحلیل شواهد', layers: [true, true, true, true, false, false, false, false] },
  { role: 'تحلیلگر اقتصادی', need: 'گراف مالی و تجاری، سنجش مواجهه و مسیرهای تسویه', layers: [true, true, true, true, false, false, false, false] },
  { role: 'افسر عملیات', need: 'طراحی بسته‌های اقدام و هدایت زنجیره عملیات سلول‌ها', layers: [true, false, true, true, true, true, false, true] },
  { role: 'فرمانده ارشد C2', need: 'انتخاب گزینه نهایی، مدیریت نردبان تشدید و صدور نیت واحد', layers: [true, true, true, true, true, true, true, true] },
  { role: 'سلول سرخ (Red Team)', need: 'بازسازی دید دشمن، رزمایش تهاجمی و کشف آسیب‌پذیری', layers: [true, false, false, true, true, true, true, true] },
  { role: 'پژوهشگر مدل‌سازی', need: 'کالیبراسیون دوقلوی دیجیتال، ABM، MARL و سناریوسازی', layers: [true, false, true, true, false, true, true, false] },
  { role: 'ناظر راهبردی', need: 'پایش شاخص‌های کلان تاب‌آوری، DSI و ممیزی دکترین', layers: [true, true, true, true, true, true, true, true] },
];

export interface RequirementCategory {
  group: 'IR' | 'OR';
  codeRange: string;
  titleFa: string;
  count: number;
  primaryLayer: string;
  scopeSummary: string;
}

export const REQUIREMENT_CATEGORIES: RequirementCategory[] = [
  { group: 'IR', codeRange: 'IR-01 تا IR-12', titleFa: 'هشدار زودهنگام تعیین‌ها و فشار سیاسی', count: 12, primaryLayer: 'L1', scopeSummary: 'پایش لوایح تحریمی، رفتار بانک‌های ثالث و ریسک لیست‌گذاری OFAC/EU' },
  { group: 'IR', codeRange: 'IR-13 تا IR-26', titleFa: 'ناوگان، فروش انرژی، تجارت و ریل‌های مالی', count: 14, primaryLayer: 'L1–L2', scopeSummary: 'ردیابی AIS/SAR، ترازنامه تهاتر، ظرفیت SPFS/CIPS و دارایی دیجیتال' },
  { group: 'IR', codeRange: 'IR-27 تا IR-38', titleFa: 'مواجهه نهادی، گلوگاه فناوری و ژئوپلیتیک', count: 12, primaryLayer: 'L2–L3', scopeSummary: 'محاسبه ریسک ۳۰/۹۰/۱۸۰ روزه، اقلام دومنظوره و اهرم‌های منطقه‌ای' },
  { group: 'IR', codeRange: 'IR-39 تا IR-50', titleFa: 'استنتاج علّی، آینه دشمن و کتابخانه الگو', count: 12, primaryLayer: 'L3', scopeSummary: 'تولید فرضیه بیزین، کشف مدل رقیب و نگاشت ۳۳ الگوی زنده مقابله' },
  { group: 'OR', codeRange: 'OR-01 تا OR-12', titleFa: 'سنتز گزینه اقدام و غربالگری MCDM', count: 12, primaryLayer: 'L4', scopeSummary: 'تولید خودکار COA، شش فیلتر تطبیقی، شاخص DSI و زنجیره توضیح‌پذیری' },
  { group: 'OR', codeRange: 'OR-13 تا OR-22', titleFa: 'سناریوسازی DMDU و دوقلوی دیجیتال اقتصاد', count: 10, primaryLayer: 'L5–L6', scopeSummary: 'پسنگر، آزمون رویدادهای حدی، ABM صد میلیون عاملی و بازی‌های MARL' },
  { group: 'OR', codeRange: 'OR-23 تا OR-32', titleFa: 'فرماندهی موزائیکی ۱۴ سلولی و وب کشتار', count: 10, primaryLayer: 'L7', scopeSummary: 'هماهنگی سلول‌های C1 تا C14 تحت نیت واحد و مدل‌سازی مرتبه دوم' },
  { group: 'OR', codeRange: 'OR-33 تا OR-40', titleFa: 'دکترین اجرایی، امنیت Air-Gap و تاب‌آوری', count: 8, primaryLayer: 'F0–L7', scopeSummary: 'دروازه خطوط قرمز، تفکیک MLS سطح ۴، فریب حساب‌شده و بازیابی پساشوک' },
];

export const DAILY_CYCLE_STEPS = [
  { time: '۰۶:۰۰', title: 'رصد شبانه و پالایش جریان‌ها', detail: 'تلفیق لیست‌گذاری‌های جدید، تله‌متری دریایی و سیگنال‌های شبانه در L1 و L2' },
  { time: '۰۸:۰۰', title: 'جلسه هم‌افزایی ۱۴ سلول و آینه دشمن', detail: 'تحلیل تصویر ما از نگاه حسگرهای رقیب و اولویت‌بندی ناهنجاری‌های L3' },
  { time: '۱۰:۰۰', title: 'به‌روزرسانی COA و ارزیابی شش‌فیلتری', detail: 'تولید بسته‌های اقدام در L4 و آزمون پیش‌دستانه پیامدها در دوقلوی دیجیتال L6' },
  { time: '۱۲:۰۰', title: 'نشست فرماندهی و تصویب دکترین', detail: 'بررسی گزینه‌های رتبه‌بندی‌شده توسط فرمانده (انسان در حلقه) و عبور از دروازه قرمز' },
  { time: '۱۴:۰۰', title: 'ابلاغ نیت و اجرای موزائیکی', detail: 'ارسال دستورکار سلول‌های عملیاتی C1 تا C14 بر بستر امن Zero Trust' },
  { time: '۱۶:۰۰', title: 'پایش پیوسته اثر و تشخیص انحراف', detail: 'اندازه‌گیری اثر میدانی در مقایسه با پیش‌بینی دوقلوی دیجیتال' },
  { time: '۱۸:۰۰', title: 'بازخورد تطبیقی و کالیبراسیون وزن‌ها', detail: 'به‌روزرسانی وزن فیلترهای MCDM و کتابخانه ۳۳ الگوی زنده' },
  { time: '۲۰:۰۰', title: 'تدوین خلاصه راهبردی روزانه', detail: 'ثبت گزارش ممیزی‌شده زنجیره شواهد و آماده سازی شیفت شبانه' },
];

export const SLA_METRICS = [
  { label: 'دسترس‌پذیری پیوسته سامانه', target: '۹۹.۹٪', score: 99.9, unit: 'آپتایم سالانه' },
  { label: 'تأخیر همجوشی جریان (L1 به L2)', target: 'زیر ۱۰۰ میلی‌ثانیه', score: 94, unit: 'پردازش بلادرنگ' },
  { label: 'تحویل هشدار تعیین و لیست‌گذاری', target: 'زیر ۶۰ ثانیه', score: 96, unit: 'از لحظه انتشار سیگنال' },
  { label: 'پاسخ پرس‌وجوی گراف دانش', target: 'زیر ۱ ثانیه', score: 92, unit: 'برای ۱۰ میلیون گره' },
  { label: 'چرخه تولید و رتبه‌بندی COA', target: 'زیر ۵ دقیقه', score: 90, unit: 'همراه با زنجیره شواهد' },
  { label: 'دقت پیش‌بینی دوقلوی دیجیتال (L6)', target: 'MAPE زیر ۲۰٪', score: 86, unit: 'کالیبراسیون پیوسته' },
];

export const RISK_MATRIX = [
  { risk: 'محدودیت دسترسی به داده‌های حساس مالی', prob: 'بالا', impact: 'بالا', level: 'بحرانی', mitigation: 'شروع فاز ۱ با جریان‌های OSINT/TRADEINT و اتصال تدریجی منابع حفاظت‌شده از طریق Data Diode' },
  { risk: 'پیچیدگی محاسباتی و خطای مدل دوقلوی دیجیتال', prob: 'متوسط', impact: 'بالا', level: 'بالا', mitigation: 'تقلیل میلیون‌ها عامل به معادلات Mean-Field HJB و کالیبراسیون تدریجی با آستانه MAPE زیر ۲۰٪' },
  { risk: 'نشت اطلاعات عملیاتی و کشف ردپا توسط رقیب', prob: 'پایین', impact: 'بحرانی', level: 'بالا', mitigation: 'ایزولاسیون کامل Air-Gap سطح ۴، کنترل مرزی Data Diode و پایش مداوم مدل مرتبه دوم در M7-C' },
  { risk: 'تغییر سریع دکترین و قواعد تعارض میدانی', prob: 'متوسط', impact: 'متوسط', level: 'متوسط', mitigation: 'جداسازی کامل منطق سیاست‌ها از کد هسته با معماری نسخه‌پذیر Doctrine-as-Code' },
  { risk: 'عدم هم‌راستایی کاربران و پیچیدگی کنسول تصمیم', prob: 'متوسط', impact: 'بالا', level: 'متوسط', mitigation: 'طراحی مشارکتی با ۷ نقش کاربری، توضیح‌پذیری شفاف شواهد و آزمون کاربردپذیری SUS بالای ۸۰' },
];

export const PROJECT_TEAM = [
  { role: 'معمار ارشد سیستم و داده', count: '۱', focus: 'حاکمیت معماری ۷ لایه، قراردادهای داده و یکپارچگی Fabric' },
  { role: 'مهندس جریان داده و همجوشی', count: '۲', focus: 'زیرساخت Kafka/Flink، گراف زمان‌مند Neo4j و حل موجودیت' },
  { role: 'دانشمند هوش مصنوعی و شبیه‌سازی', count: '۲', focus: 'مدل‌های علّی، KG-RAG، دوقلوی دیجیتال ABM و یادگیری MARL' },
  { role: 'مهندس ارشد سرویس‌ها و امنیت', count: '۲', focus: 'میکروسرویس‌های FastAPI، شبکه mTLS Zero Trust و موتور دکترین' },
  { role: 'مهندس رابط کاربری و مصورسازی', count: '۱', focus: 'نمایش گراف‌های چندلایه، کنسول تصمیم S-C2 و گزارش‌ساز' },
  { role: 'تحلیلگر ارشد دامنه و حقوقی', count: '۲', focus: 'دکترین ضدتحریم، ۳۳ الگوی مقابله و تنظیم ۶ فیلتر MCDM' },
  { role: 'مهندس استقرار و زیرساخت (DevOps)', count: '۱', focus: 'کلاسترهای کوبرنتیز، استقرار لبه و بسته‌بندی محیط Air-Gap' },
];

