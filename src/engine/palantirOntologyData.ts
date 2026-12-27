export interface OntologyEntity {
  id: string;
  name: string;
  nameFa: string;
  type: 'layer' | 'module' | 'sensor' | 'store' | 'cell' | 'protocol';
  layerNum: number;
  status: 'ONLINE' | 'OPTIMIZED' | 'SECURE';
  throughput: string;
  latency: string;
  connections: string[];
  descriptionFa: string;
}

export const PALANTIR_ONTOLOGY_ENTITIES: OntologyEntity[] = [
  { id: 'f0-kafka', name: 'Kafka Data Fabric [F0]', nameFa: 'بزرگراه جریان داده کافکا', type: 'store', layerNum: 0, status: 'ONLINE', throughput: '1.2M msg/s', latency: '<12ms', connections: ['l1-ingest', 'l2-fusion', 'l7-c2'], descriptionFa: 'بستر مرکزی انتقال رویدادها با ایزولاسیون کامل و تکثیر سه‌گانه' },
  { id: 'f0-ledger', name: 'Merkle Ledger [F0]', nameFa: 'دفتر شواهد مکلر تغییرناپذیر', type: 'store', layerNum: 0, status: 'SECURE', throughput: '450K tx/s', latency: '<5ms', connections: ['l3-causal', 'l7-c2'], descriptionFa: 'ثبت رمزنگاری‌شده تمام تراکنش‌ها و تصمیمات جهت ممیزی' },
  
  { id: 'l1-ingest', name: 'Multi-INT Ingest [L1]', nameFa: 'گردآوری هوشمند چندمنظوره', type: 'sensor', layerNum: 1, status: 'ONLINE', throughput: '850K req/s', latency: '<180ms', connections: ['f0-kafka', 'l2-fusion'], descriptionFa: '۹ جریان ورودی اطلاعات ماهواره‌ای، گمرکی، ارزی و بانکی' },
  { id: 'l1-diode', name: 'Hardware Data Diode [L1]', nameFa: 'دیود سخت‌افزاری مرزی', type: 'protocol', layerNum: 1, status: 'SECURE', throughput: 'Gbps wire', latency: '0ms', connections: ['l1-ingest'], descriptionFa: 'ایزولاسیون نوری یک‌طرفه جهت جلوگیری از نفوذ معکوس' },

  { id: 'l2-fusion', name: 'Entity-State Fusion [L2]', nameFa: 'همجوشی بردار حالت موجودیت', type: 'module', layerNum: 2, status: 'OPTIMIZED', throughput: '600K op/s', latency: '<45ms', connections: ['f0-kafka', 'l3-causal'], descriptionFa: 'مدیریت بردار ده‌گانه حالت برای هر موجودیت اقتصادی' },
  { id: 'l2-tda', name: 'TDA Betti-1 Cartel Finder [L2]', nameFa: 'کاشف کارتل با توپولوژی جبری', type: 'module', layerNum: 2, status: 'ONLINE', throughput: '120K op/s', latency: 'Batch 10m', connections: ['l2-fusion'], descriptionFa: 'شناسایی حلقه‌های پنهان ارزی و شبکه‌های قاچاق' },

  { id: 'l3-causal', name: 'Do-Calculus SCM [L3]', nameFa: 'موتور استنتاج علّی و مداخله', type: 'module', layerNum: 3, status: 'OPTIMIZED', throughput: '300K op/s', latency: '<90ms', connections: ['l2-fusion', 'l4-coa', 'f0-ledger'], descriptionFa: 'جداسازی علیت از همبستگی و شبیه‌سازی اثر مداخله' },
  { id: 'l3-mirror', name: 'Adversary Mirror [L3]', nameFa: 'آینه چهارسطحی دشمن', type: 'module', layerNum: 3, status: 'ONLINE', throughput: '150K op/s', latency: '<120ms', connections: ['l3-causal'], descriptionFa: 'مدل‌سازی دیدگاه و پیش‌بینی واکنش‌های متقابل تحریم‌کننده' },

  { id: 'l4-coa', name: 'COA Generator [L4]', nameFa: 'مولد گزینه‌های اقدام', type: 'module', layerNum: 4, status: 'ONLINE', throughput: '220K op/s', latency: '<50ms', connections: ['l3-causal', 'l5-dmdu'], descriptionFa: 'تولید خودکار استراتژی‌های واکنش پیش‌دستانه با ۶ فیلتر MCDM' },
  { id: 'l4-dsi', name: 'DSI Calculator [L4]', nameFa: 'محاسبه‌گر شاخص برتری تصمیم', type: 'module', layerNum: 4, status: 'OPTIMIZED', throughput: '500K op/s', latency: '<15ms', connections: ['l4-coa'], descriptionFa: 'سنجش چابکی چرخه تصمیم و مقایسه سرعت عمل' },

  { id: 'l5-dmdu', name: 'DMDU Engine [L5]', nameFa: 'موتور تصمیم تحت عدم‌قطعیت', type: 'module', layerNum: 5, status: 'ONLINE', throughput: '180K op/s', latency: '<210ms', connections: ['l4-coa', 'l6-twin'], descriptionFa: 'تحلیل سناریوهای عمیق Info-Gap و پسنگر (Backcasting)' },

  { id: 'l6-twin', name: 'Macro Digital Twin [L6]', nameFa: 'دوقلوی دیجیتال ۵ لایه اقتصاد', type: 'module', layerNum: 6, status: 'OPTIMIZED', throughput: '400K op/s', latency: '<5s tick', connections: ['l5-dmdu', 'l7-c2'], descriptionFa: 'شبیه‌سازی اثر کلان قیمت ارز و تحریم پیش از اجرا' },

  { id: 'l7-c2', name: 'Mosaic C2 Cells [L7]', nameFa: 'سلول‌های فرماندهی موزائیکی ۱۴ گانه', type: 'cell', layerNum: 7, status: 'SECURE', throughput: '900K op/s', latency: '<5s recover', connections: ['l6-twin', 'f0-kafka', 'f0-ledger'], descriptionFa: 'شبکه فرماندهی غیرمتمرکز خودترمیم‌شونده زیر ۵ ثانیه' }
];

export interface SysMLEngineeringRecord {
  id: string;
  layer: string;
  componentFa: string;
  sysmlType: 'Block' | 'Port' | 'Constraint' | 'Requirement' | 'Allocation' | 'Activity';
  specificationFa: string;
  complianceStandard: string;
  verificationMethod: string;
  status: 'Validated' | 'Pending Test' | 'Active';
}

export const KAFIL_SYSML_MASTER_RECORDS: SysMLEngineeringRecord[] = [
  { id: 'REC-01', layer: 'F0 (Data Fabric)', componentFa: 'بزرگراه داده کافکا', sysmlType: 'Block', specificationFa: 'پشتیبانی ۱.۲ میلیون پیام در ثانیه با ضریب تکثیر ۳ و ایزولاسیون شبکه', complianceStandard: 'ISO/IEC 25010', verificationMethod: 'JMeter Load Test', status: 'Validated' },
  { id: 'REC-02', layer: 'F0 (Data Fabric)', componentFa: 'دفتر شواهد مکلر WORM', sysmlType: 'Constraint', specificationFa: 'تضمین تغییرناپذیری بلوک‌های شواهد با هش SHA-3 و امضای دیجیتال', complianceStandard: 'NIST SP 800-53', verificationMethod: 'Cryptographic Audit', status: 'Validated' },
  { id: 'REC-03', layer: 'L1 (گردآوری)', componentFa: 'موتور استنتاج فعال', sysmlType: 'Activity', specificationFa: 'تنظیم خودکار فرکانس نمونه‌برداری حسگرها بر اساس مقدار VOI', complianceStandard: 'DoDAF OV-6c', verificationMethod: 'Simulation Test', status: 'Validated' },
  { id: 'REC-04', layer: 'L1 (گردآوری)', componentFa: 'دیود نوری سخت‌افزاری', sysmlType: 'Port', specificationFa: 'مسدودسازی ۱۰۰ درصدی سیگنال‌های بازگشتی با ایزولاسیون نوری', complianceStandard: 'NIST SP 800-207', verificationMethod: 'Penetration Audit', status: 'Active' },
  { id: 'REC-05', layer: 'L2 (همجوشی)', componentFa: 'بردار حالت موجودیت (۱۰ مؤلفه)', sysmlType: 'Block', specificationFa: 'مدل‌سازی هم‌زمان هویت، صفات، نیت و روابط تمام فعالان اقتصادی', complianceStandard: 'TOGAF 10 Data', verificationMethod: 'Unit Assertion', status: 'Validated' },
  { id: 'REC-06', layer: 'L2 (همجوشی)', componentFa: 'کاشف کارتل TDA Betti-1', sysmlType: 'Activity', specificationFa: 'کشف الگوهای چرخه‌ای و شبکه‌های پنهان با همولوژی پایدار', complianceStandard: 'IEEE Std 1016', verificationMethod: 'Benchmark Dataset', status: 'Validated' },
  { id: 'REC-07', layer: 'L3 (دانش)', componentFa: 'موتور مداخله علّی (SCM)', sysmlType: 'Constraint', specificationFa: 'محاسبه توزیع‌های مداخله‌ای Do(X=x) برای سناریوهای تحریم', complianceStandard: 'Pearl Causal Framework', verificationMethod: 'Counterfactual Eval', status: 'Validated' },
  { id: 'REC-08', layer: 'L3 (دانش)', componentFa: 'آینه چهارسطحی دشمن', sysmlType: 'Block', specificationFa: 'شبیه‌سازی بازگشتی نگرش حریف نسبت به اقدامات ما', complianceStandard: 'DoDAF SV-1', verificationMethod: 'Wargame Validation', status: 'Active' },
  { id: 'REC-09', layer: 'L4 (تصمیم)', componentFa: 'مولد COA و ۶ فیلتر MCDM', sysmlType: 'Activity', specificationFa: 'رتبه‌بندی گزینه‌های اقدام با وزن‌دهی انطباق دکترین و ریسک', complianceStandard: 'MCDM Standard', verificationMethod: 'Multi-criteria Test', status: 'Validated' },
  { id: 'REC-10', layer: 'L4 (تصمیم)', componentFa: 'شاخص برتری تصمیم (DSI)', sysmlType: 'Constraint', specificationFa: 'فرمول قطعی چابکی چرخه تصمیم با مخرج غیرصفر ایمن', complianceStandard: 'ISO/IEC 25023', verificationMethod: 'Automated Unit Test', status: 'Validated' },
  { id: 'REC-11', layer: 'L5 (طرح‌ریزی)', componentFa: 'موتور DMDU و Info-Gap', sysmlType: 'Activity', specificationFa: 'تولید ماتریس سناریوی چهارربعی تحت عدم‌قطعیت عمیق', complianceStandard: 'Rand DMDU Protocol', verificationMethod: 'Robustness Sweep', status: 'Validated' },
  { id: 'REC-12', layer: 'L6 (شبیه‌سازی)', componentFa: 'دوقلوی دیجیتال ۵ لایه', sysmlType: 'Block', specificationFa: 'شبیه‌سازی میدان-میانگین اقتصاد با ۱۰۰ هزار عامل هوشمند', complianceStandard: 'Mean-Field PDE Spec', verificationMethod: 'MAPE Convergence Test', status: 'Validated' },
  { id: 'REC-13', layer: 'L7 (فرماندهی)', componentFa: 'سلول‌های ۱۴ گانه Mosaic C2', sysmlType: 'Allocation', specificationFa: 'ساختار توزیع‌شده با قابلیت خودترمیم و واگذاری اختیار به لبه', complianceStandard: 'JADC2 Architecture', verificationMethod: 'Node Failure Drill', status: 'Active' }
];
