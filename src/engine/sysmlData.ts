export interface SysMLPackage {
  id: string;
  name: string;
  nameFa: string;
  description: string;
  requirements: { id: string; textFa: string; priority: 'Critical' | 'High' | 'Normal' }[];
  blocks: { name: string; nameFa: string; ports: string[]; attributes: string[] }[];
  relationships: { source: string; target: string; type: 'composition' | 'dependency' | 'allocation' | 'refinement' }[];
  stateMachine: { state: string; stateFa: string; transition: string }[];
}

export const KAFIL_SYSML_PACKAGES: SysMLPackage[] = [
  {
    id: 'pkg-structure',
    name: 'Block Definition Model (BDD)',
    nameFa: 'مدل تعریف بلوک (BDD)',
    description: 'ساختار کلان سخت‌افزاری، ماژول‌های میکروسرویس ۷ لایه و بسترهای استقرار سیستم',
    requirements: [
      { id: 'REQ-BDD-01', textFa: 'پشتیبانی از ۶۹ ماژول مستقل با ایزولاسیون کامل کانتینری', priority: 'Critical' },
      { id: 'REQ-BDD-02', textFa: 'معماری دوقلوی دیجیتال ۵ لایه اقتصاد با تاخیر کمتر از ۵ ثانیه', priority: 'Critical' },
      { id: 'REQ-BDD-03', textFa: 'ایزولاسیون سخت‌افزاری Air-Gap در گره‌های مرزی پردازش داده', priority: 'High' }
    ],
    blocks: [
      { name: 'CommonDataFabric [F0]', nameFa: 'بزرگراه داده مشترک [F0]', ports: ['Kafka Stream', 'Merkle Ledger', 'Avro Registry'], attributes: ['throughput: 1.2M msg/s', 'replication: 3x'] },
      { name: 'MultiIntIngest [L1]', nameFa: 'لایه گردآوری هوشمند [L1]', ports: ['ActiveInference', 'OpenSource Feeds', 'Satellite API'], attributes: ['latency: <200ms', 'activeSensors: 9'] },
      { name: 'EntityStateFusion [L2]', nameFa: 'لایه همجوشی و گراف [L2]', ports: ['Temporal KG', 'EntityState Vector', 'TDA Betti-1'], attributes: ['nodes: 450K', 'confidenceThreshold: 0.94'] },
      { name: 'CausalKnowledge [L3]', nameFa: 'لایه تولید دانش و آینه دشمن [L3]', ports: ['Do-Calculus', 'Adversary Mirror', 'Evasion Engine'], attributes: ['models: 11', 'counterfactuals: active'] },
      { name: 'DecisionSupport [L4]', nameFa: 'لایه پشتیبانی تصمیم [L4]', ports: ['COA Generator', 'MCDM Filters', 'DSI Index Calc'], attributes: ['filters: 6', 'dsiTarget: >1.85'] },
      { name: 'StrategicPlanning [L5]', nameFa: 'لایه طرح‌ریزی و سناریو [L5]', ports: ['DMDU Engine', 'Backcasting Cone', 'Info-Gap Robustness'], attributes: ['scenarios: 4-quadrant', 'horizon: 5-year'] },
      { name: 'EconomicSimulation [L6]', nameFa: 'لایه شبیه‌سازی دوقلو [L6]', ports: ['Mean-Field PDE', 'MARL Engine', 'Pareto Front'], attributes: ['agents: 100K', 'mapeTarget: <2.1%'] },
      { name: 'CommandControl [L7]', nameFa: 'لایه فرماندهی و کنترل [L7]', ports: ['Mosaic C2 Cells', 'Kill Web C1-C14', 'Intent Protocol'], attributes: ['cells: 14', 'recoveryTime: <5s'] }
    ],
    relationships: [
      { source: 'CommonDataFabric [F0]', target: 'MultiIntIngest [L1]', type: 'composition' },
      { source: 'MultiIntIngest [L1]', target: 'EntityStateFusion [L2]', type: 'dependency' },
      { source: 'EntityStateFusion [L2]', target: 'CausalKnowledge [L3]', type: 'allocation' },
      { source: 'CausalKnowledge [L3]', target: 'DecisionSupport [L4]', type: 'dependency' },
      { source: 'DecisionSupport [L4]', target: 'StrategicPlanning [L5]', type: 'refinement' },
      { source: 'StrategicPlanning [L5]', target: 'EconomicSimulation [L6]', type: 'allocation' },
      { source: 'EconomicSimulation [L6]', target: 'CommandControl [L7]', type: 'composition' }
    ],
    stateMachine: [
      { state: 'IDLE / STANDBY', stateFa: 'آماده‌باش / سکون', transition: 'دريافت رویداد کلان اقتصادی' },
      { state: 'ACTIVE INFERENCE', stateFa: 'استنتاج فعال و گردآوری', transition: 'تکمیل بردار حالت–موجودیت' },
      { state: 'COA GENERATION & MCDM', stateFa: 'تولید گزینه‌های اقدام و فیلتر', transition: 'محاسبه DSI و انطباق دکترین' },
      { state: 'MOSAIC C2 EXECUTION', stateFa: 'اجرای موزائیکی و رصد دوقلو', transition: 'بازخورد حلقه بسته و خودترمیم' }
    ]
  },
  {
    id: 'pkg-activity',
    name: 'Activity & Use Case Model (ACT)',
    nameFa: 'مدل فعالیت و موارد کاربرد (ACT)',
    description: 'گردش کار عملیاتی از دریافت داده خام تا اجرای خودکار دستورات فرماندهی و کنترل',
    requirements: [
      { id: 'REQ-ACT-01', textFa: 'سرعت پردازش سناریوهای بحران ارزی زیر ۳۰ ثانیه', priority: 'Critical' },
      { id: 'REQ-ACT-02', textFa: 'پشتیبانی از تصمیم‌گیری انسان در حلقه (HITL) با امضای رمزنگاری WORM', priority: 'High' }
    ],
    blocks: [
      { name: 'IngestTrigger', nameFa: 'راه‌انداز جریان ورودی', ports: ['RawStream', 'AlertTrigger'], attributes: ['rate: 10K/s'] },
      { name: 'CausalAnalysisTask', nameFa: 'وظیفه تحلیل علّی و مداخله', ports: ['DoCalculus', 'Counterfactuals'], attributes: ['engine: SCM'] },
      { name: 'DecisionApprovalTask', nameFa: 'وظیفه تایید انسانی / خودکار', ports: ['WORM Ledger', 'SignoffPort'], attributes: ['security: MLS-4'] }
    ],
    relationships: [
      { source: 'IngestTrigger', target: 'CausalAnalysisTask', type: 'dependency' },
      { source: 'CausalAnalysisTask', target: 'DecisionApprovalTask', type: 'allocation' }
    ],
    stateMachine: [
      { state: 'EVENT DETECTED', stateFa: 'شناسایی رخداد', transition: 'بررسی آستانه بحران' },
      { state: 'ANALYZING IMPACT', stateFa: 'تحلیل اثر زنجیره‌ای', transition: 'تولید گزینه‌های اقدام' },
      { state: 'EXECUTING COA', stateFa: 'اجرای اقدام راهبردی', transition: 'ثبت در دفتر شواهد' }
    ]
  },
  {
    id: 'pkg-requirements',
    name: 'Requirements Hierarchy Model (REQ)',
    nameFa: 'مدل سلسله‌مراتب نیازمندی‌ها (REQ)',
    description: '۹۰ نیازمندی ممیزی‌پذیر شامل ۵۰ نیازمندی اطلاعاتی و ۴۰ نیازمندی عملیاتی',
    requirements: [
      { id: 'IR-01', textFa: 'پوشش کامل شاخص‌های ارزی، گمرکی و بانکی در فریم L1', priority: 'Critical' },
      { id: 'OR-01', textFa: 'تضمین زمان پاسخ‌دهی زیر ۵ ثانیه در سناریوهای بازسازی شبکه C2', priority: 'Critical' }
    ],
    blocks: [
      { name: 'InformationReqs [IR-01..50]', nameFa: 'نیازمندی‌های اطلاعاتی [۵۰ عدد]', ports: ['SourceAPI', 'KG-RAG'], attributes: ['compliance: 100%'] },
      { name: 'OperationalReqs [OR-01..40]', nameFa: 'نیازمندی‌های عملیاتی [۴۰ عدد]', ports: ['SLA Gate', 'Wargame Test'], attributes: ['availability: 99.999%'] }
    ],
    relationships: [
      { source: 'InformationReqs [IR-01..50]', target: 'OperationalReqs [OR-01..40]', type: 'refinement' }
    ],
    stateMachine: [
      { state: 'DRAFT', stateFa: 'پیش‌نویس', transition: 'بازبینی کارشناسی' },
      { state: 'VERIFIED', stateFa: 'تایید و راستی‌آزمایی V&V', transition: 'ثبت در مبنای توسعه' }
    ]
  },
  {
    id: 'pkg-allocations',
    name: 'Allocations & Deployment Model (PAR)',
    nameFa: 'مدل تخصیص و استقرار سخت‌افزاری (PAR)',
    description: 'تخصیص نرم‌افزار به سخت‌افزار کلاستر امن و ۴ الگوی استقرار (Full, Forward, Edge, Air-Gap)',
    requirements: [
      { id: 'REQ-PAR-01', textFa: 'تخصیص بهینه کلاستر سرور با پردازنده پلاتینیوم و شتاب‌دهنده‌های امنیتی PQC', priority: 'High' }
    ],
    blocks: [
      { name: 'CoreCluster [BOM-A]', nameFa: 'کلاستر مرکزی پردازش [BOM-A]', ports: ['Kubernetes Air-Gap', 'HSM Vault'], attributes: ['nodes: 16', 'ram: 4TB'] },
      { name: 'EdgeNode [BOM-B]', nameFa: 'گره لبه امن [BOM-B]', ports: ['Data Diode', 'Encrypted Link'], attributes: ['nodes: 32', 'latency: <5ms'] }
    ],
    relationships: [
      { source: 'CoreCluster [BOM-A]', target: 'EdgeNode [BOM-B]', type: 'allocation' }
    ],
    stateMachine: [
      { state: 'OFFLINE SYNC', stateFa: 'همگام‌سازی آفلاین', transition: 'ارسال بسته‌های امن' },
      { state: 'ONLINE SECURE', stateFa: 'عملیاتی امن بلادرنگ', transition: 'پایش سلامت کلاستر' }
    ]
  }
];
