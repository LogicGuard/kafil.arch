export interface SequenceMessage {
  id: string;
  sender: string;
  receiver: string;
  actionFa: string;
  actionEn: string;
  latencyMs: number;
  payloadType: string;
}

export const KAFIL_SEQUENCE_MESSAGES: SequenceMessage[] = [
  { id: 'm1', sender: 'MultiIntIngest [L1]', receiver: 'CommonDataFabric [F0]', actionFa: 'ارسال جریان داده‌های استنتاج فعال (Active Inference)', actionEn: 'Publish multi-INT stream', latencyMs: 45, payloadType: 'Avro Event' },
  { id: 'm2', sender: 'CommonDataFabric [F0]', receiver: 'EntityStateFusion [L2]', actionFa: 'همجوشی بردار حالت موجودیت و به‌روزرسانی گراف زمان‌مند', actionEn: 'Update Entity-State & KG', latencyMs: 82, payloadType: 'Graph Delta' },
  { id: 'm3', sender: 'EntityStateFusion [L2]', receiver: 'CausalKnowledge [L3]', actionFa: 'تحلیل علّی و استخراج آینه ۴ سطحی دشمن و تکنیک‌های فرار', actionEn: 'Execute SCM & Causal Discovery', latencyMs: 140, payloadType: 'Causal Matrix' },
  { id: 'm4', sender: 'CausalKnowledge [L3]', receiver: 'DecisionSupport [L4]', actionFa: 'تولید گزینه‌های اقدام (COA) و اعمال ۶ فیلتر MCDM', actionEn: 'Generate COAs & calculate DSI', latencyMs: 65, payloadType: 'COA Payload' },
  { id: 'm5', sender: 'DecisionSupport [L4]', receiver: 'StrategicPlanning [L5]', actionFa: 'ارزیابی سناریوهای DMDU و مخروط پسنگر (Backcasting)', actionEn: 'DMDU Scenario evaluation', latencyMs: 95, payloadType: 'Scenario Vector' },
  { id: 'm6', sender: 'StrategicPlanning [L5]', receiver: 'EconomicSimulation [L6]', actionFa: 'شبیه‌سازی دوقلوی دیجیتال MARL و ارزیابی جبهه پارتو', actionEn: 'Digital Twin simulation run', latencyMs: 180, payloadType: 'Simulation State' },
  { id: 'm7', sender: 'EconomicSimulation [L6]', receiver: 'CommandControl [L7]', actionFa: 'صدور فرمان موزائیکی (Mosaic C2) به سلول‌های خودترمیم', actionEn: 'Mosaic C2 Execution directive', latencyMs: 30, payloadType: 'Secure Command' }
];

export interface SystemDesignRow {
  layer: string;
  layerFa: string;
  moduleId: string;
  moduleNameFa: string;
  responsibilityFa: string;
  techStack: string;
  sla: string;
  owner: string;
}

export const KAFIL_SYSTEM_DESIGN_SPREADSHEET: SystemDesignRow[] = [
  { layer: 'F0', layerFa: 'بستر پایه', moduleId: 'MOD-F0-01', moduleNameFa: 'بزرگراه داده و رویداد (Kafka Event Fabric)', responsibilityFa: 'تبادل بلادرنگ پیام‌ها با ایزولاسیون و تکثیر ۳ برابری', techStack: 'Apache Kafka + Schema Registry + Avro', sla: '99.999%', owner: 'معمار زیرساخت' },
  { layer: 'F0', layerFa: 'بستر پایه', moduleId: 'MOD-F0-02', moduleNameFa: 'دفتر شواهد رمزنگاری‌شده (Merkle Audit Ledger)', responsibilityFa: 'ثبت تغییرات ناپذیر WORM جهت حسابرسی امن', techStack: 'Merkle Tree + SHA-3 + PostgreSQL WORM', sla: '<10ms write', owner: 'مسئول امنیت' },
  { layer: 'L1', layerFa: 'گردآوری', moduleId: 'MOD-L1-01', moduleNameFa: 'موتور استنتاج فعال (Active Inference Ingest)', responsibilityFa: 'تنظیم هوشمند فرکانس پرسش از حسگرهای اطلاعاتی', techStack: 'Python FastAPI + Asyncio + Redis', sla: '<200ms latency', owner: 'مهندس هوش مصنوعی' },
  { layer: 'L1', layerFa: 'گردآوری', moduleId: 'MOD-L1-02', moduleNameFa: 'دروازه امنیت مرزی و دیود داده (Data Diode)', responsibilityFa: 'ایزولاسیون یک‌طرفه شبکه و مهار نشت اطلاعات', techStack: 'Hardware Diode + TLS 1.3 PQC', sla: 'Zero Leakage', owner: 'امنیت اطلاعات' },
  { layer: 'L2', layerFa: 'همجوشی', moduleId: 'MOD-L2-01', moduleNameFa: 'موتور بردار حالت موجودیت (Entity-State Engine)', responsibilityFa: 'مدیریت بردار ۱۰ مؤلفه‌ای هر بنگاه و کنشگر', techStack: 'Neo4j Graph + Redis Enterprise', sla: 'Sub-second sync', owner: 'معمار داده' },
  { layer: 'L2', layerFa: 'همجوشی', moduleId: 'MOD-L2-02', moduleNameFa: 'کاشف کارتل با همولوژی توپولوژیک (TDA Betti-1)', responsibilityFa: 'شناسایی حلقه‌های پنهان ارزی و شبکه‌های قاچاق', techStack: 'GUDHI Library + NumPy + SciPy', sla: 'Batch 15m', owner: 'تحلیلگر ریاضیات' },
  { layer: 'L3', layerFa: 'دانش', moduleId: 'MOD-L3-01', moduleNameFa: 'موتور استنتاج علّی و مداخله (Do-Calculus SCM)', responsibilityFa: 'جداسازی علیت از همبستگی در شوک‌های ارزی', techStack: 'DoWhy + CausalML + PyTorch', sla: 'Realtime query', owner: 'پژوهشگر ارشد' },
  { layer: 'L3', layerFa: 'دانش', moduleId: 'MOD-L3-02', moduleNameFa: 'آینه ۴ سطحی دشمن (Adversary Mirror)', responsibilityFa: 'مدل‌سازی دیدگاه و پیش‌بینی واکنش‌های طرف مقابل', techStack: 'Multi-Agent Simulator + LLM-Grounded', sla: '<2s update', owner: 'تحلیلگر راهبردی' },
  { layer: 'L4', layerFa: 'تصمیم', moduleId: 'MOD-L4-01', moduleNameFa: 'مولد گزینه‌های اقدام (COA Generator)', responsibilityFa: 'تولید خودکار استراتژی‌های واکنش پیش‌دستانه', techStack: 'Constraint Solver + Rule Engine', sla: '<1s generation', owner: 'طراح عملیات' },
  { layer: 'L4', layerFa: 'تصمیم', moduleId: 'MOD-L4-02', moduleNameFa: 'محاسبه‌گر شاخص برتری (DSI Calculator)', responsibilityFa: 'ارزیابی چابکی و امتیاز تصمیم با فیلترهای MCDM', techStack: 'Vector Math + NumPy Matrix', sla: '<100ms', owner: 'مدیر پروژه' },
  { layer: 'L5', layerFa: 'طرح‌ریزی', moduleId: 'MOD-L5-01', moduleNameFa: 'موتور تصمیم تحت عدم‌قطعیت (DMDU)', responsibilityFa: 'تحلیل سناریوهای عمیق Info-Gap و پسنگر', techStack: 'Robust Decision Making Framework', sla: 'Interactive', owner: 'مدیر سناریو' },
  { layer: 'L6', layerFa: 'شبیه‌سازی', moduleId: 'MOD-L6-01', moduleNameFa: 'دوقلوی دیجیتال ۵ لایه اقتصاد (Macro Twin)', responsibilityFa: 'شبیه‌سازی اثر کلان قیمت ارز و تحریم پیش از اجرا', techStack: 'Mean-Field PDE + Ray Actor Cluster', sla: '5s tick', owner: 'شبیه‌ساز ارشد' },
  { layer: 'L7', layerFa: 'فرماندهی', moduleId: 'MOD-L7-01', moduleNameFa: 'معماری فرماندهی موزائیکی (Mosaic C2)', responsibilityFa: 'شبکه ۱۴ سلولی خودترمیم‌شونده زیر ۵ ثانیه', techStack: 'Kubernetes Edge + gRPC Mesh', sla: 'Recovery <5s', owner: 'فرمانده سیستم' }
];
