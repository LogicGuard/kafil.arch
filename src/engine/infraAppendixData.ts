export interface RackTopologySpec {
  code: string;
  rackZone: string;
  unitsU: number;
  nodesSpec: string;
  interconnect: string;
  powerKw: number;
  capexMT: number;
}

export const INFRA_RACK_TOPOLOGY: RackTopologySpec[] = [
  {
    code: 'CPX-01',
    rackZone: 'رک محاسبات سنگین AI / MARL (منطقه سبز)',
    unitsU: 16,
    nodesSpec: '۲ سرور ۸×GPU H100/A100 80GB (۱۶ شتاب‌دهنده · ۱.۲۸TB HBM3)',
    interconnect: 'NVLink 900GB/s + Dual 100GbE RoCEv2',
    powerKw: 16.4,
    capexMT: 17000,
  },
  {
    code: 'CPX-02',
    rackZone: 'رک گراف حافظه‌محور و جریانی (F0 / L1–L2)',
    unitsU: 14,
    nodesSpec: '۶ سرور ۲U با ۲۵۶GB RAM ECC و ۴۸ هسته (۱.۵TB RAM کل)',
    interconnect: '۲×۱۰۰GbE LACP + 25GbE Management',
    powerKw: 6.6,
    capexMT: 8700,
  },
  {
    code: 'CPX-03',
    rackZone: 'رک ذخیره‌سازی تمام‌NVMe و WORM (S3 / MinIO)',
    unitsU: 10,
    nodesSpec: '۴ گره تمام‌NVMe RAID-6/EC با ظرفیت مؤثر ۵۰۰TB+',
    interconnect: '۴×۱۰۰GbE Storage Fabric اختصاصی',
    powerKw: 4.8,
    capexMT: 4400,
  },
  {
    code: 'CPX-04',
    rackZone: 'رک مرز فیزیکی MLS، دیود نوری و HSM',
    unitsU: 8,
    nodesSpec: '۲ جفت Data Diode یک‌طرفه + ماژول HSM FIPS 140-3 + CDS',
    interconnect: 'فیبر ایزوله تک‌حالته TX→RX بدون بازگشت',
    powerKw: 2.2,
    capexMT: 4600,
  },
  {
    code: 'CPX-05',
    rackZone: 'هسته سوئیچینگ ۱۰۰GbE، اتاق جنگ و رک فارادی',
    unitsU: 12,
    nodesSpec: 'سوئیچ‌های Spine-Leaf ۱۰۰GbE + رک فارادی TEMPEST + ۸ ترمینال',
    interconnect: 'Spine-Leaf Clos ۱۰۰GbE + KVM-over-Fiber',
    powerKw: 5.0,
    capexMT: 3300,
  },
];

export interface DeploymentProfileSpec {
  mode: string;
  targetUseCase: string;
  computeFootprint: string;
  networkIsolation: string;
  rpoRtoSla: string;
  budgetScope: string;
}

export const DEPLOYMENT_PROFILES: DeploymentProfileSpec[] = [
  {
    mode: '۱. استقرار کامل مرکزی (Full Turnkey)',
    targetUseCase: 'ستاد مرکزی فرماندهی راهبردی و اتاق جنگ دائمی',
    computeFootprint: '۲ گره ۸×GPU + ۶ سرور RAM + ۵۰۰TB NVMe',
    networkIsolation: 'دو سایت فعال–فعال (DWDM) + خردجداسازی mTLS',
    rpoRtoSla: 'RPO < ۵ ثانیه · RTO < ۱۲۰ ثانیه',
    budgetScope: '۶۰,۳۶۰ م‌ت کلان (۴۸ هـ)',
  },
  {
    mode: '۲. استقرار پیشرو (Forward Tactical)',
    targetUseCase: 'قرارگاه‌های منطقه‌ای و شاخه مالی–دریایی',
    computeFootprint: '۱ گره GPU + ۳ سرور همجوشی + ۱۲۰TB NVMe',
    networkIsolation: 'همگام‌سازی رمزنگاری‌شده PQC با ستاد مرکزی',
    rpoRtoSla: 'RPO < ۱۵ ثانیه · RTO < ۵ دقیقه',
    budgetScope: '۲۴,۵۰۰ م‌ت (زیرمجموعه)',
  },
  {
    mode: '۳. گره لبه مقاوم (Edge Rugged K3s)',
    targetUseCase: 'سلول‌های متحرک یا مبادی گمرکی و بندری C3/C5',
    computeFootprint: 'شاسی مقاوم ۲U بدون اینترنت با K3s + کش Redis',
    networkIsolation: 'دیود نوری یا بسته آفلاین Signed Harbor',
    rpoRtoSla: 'عملکرد مستقل ۷۲ ساعته آفلاین',
    budgetScope: 'تأمین از ردیف CPX-05',
  },
  {
    mode: '۴. هسته ایزوله سطح ۴ (Air-Gap L4)',
    targetUseCase: 'داده‌های منابع انسانی، فرماندهی عالی و دکترین Z3',
    computeFootprint: 'رک قفس فارادی با دیود نوری یک‌طرفه و HSM',
    networkIsolation: 'قطع فیزیکی ۱۰۰٪ اینترنت · ۰KB ترافیک خروجی',
    rpoRtoSla: 'کنترل دوگانه HSM + ممیزی Merkle WORM',
    budgetScope: '۴,۶۰۰ م‌ت (CPX-04)',
  },
];

export interface PipelineLatencyStage {
  stage: string;
  component: string;
  latencyMs: number;
  slaLimitMs: number;
  mechanism: string;
}

export const HOT_PATH_LATENCY_BUDGET: PipelineLatencyStage[] = [
  {
    stage: '۱. دریافت و عبور مرزی',
    component: 'Data Diode + Envoy Gateway',
    latencyMs: 18,
    slaLimitMs: 50,
    mechanism: 'پارس صفر‌کپی (Zero-Copy) فریم‌های AIS، بانکی و خبری',
  },
  {
    stage: '۲. همجوشی جریانی F0',
    component: 'Apache Kafka + Flink CEP',
    latencyMs: 42,
    slaLimitMs: 100,
    mechanism: 'اعتبارسنجی Avro، حل هویت اولیه و پنجره‌بندی زمانی',
  },
  {
    stage: '۳. به‌روزرسانی گراف و بردار',
    component: 'Neo4j + Redis State Vector',
    latencyMs: 65,
    slaLimitMs: 150,
    mechanism: 'تزریق به گراف ۶+۱ لایه‌ای و کش ۱۰ مؤلفه‌ای Entity-State',
  },
  {
    stage: '۴. استنتاج علّی و قید Z3',
    component: 'L3/L4 PyTorch + Z3 SMT',
    latencyMs: 180,
    slaLimitMs: 500,
    mechanism: 'محاسبه مواجهه آبشاری، غربال ۶ فیلتر MCDM و ممیزی دکترین',
  },
  {
    stage: '۵. ارسال به کنسول فرماندهی',
    component: 'L7 Mosaic C2 WebSocket',
    latencyMs: 35,
    slaLimitMs: 200,
    mechanism: 'انتشار لحظه‌ای هشدار روی شبکه ۱۴ سلولی بدون گلوگاه',
  },
];

export interface DatacenterReadinessSpec {
  domain: string;
  requirement: string;
  targetMetric: string;
  verificationStandard: string;
}

export const DATACENTER_READINESS_CHECKLIST: DatacenterReadinessSpec[] = [
  {
    domain: 'برق و توان اضطراری',
    requirement: 'توان پیوسته رک‌ها با افزونگی دوگانه مسیر تغذیه (A+B)',
    targetMetric: '۳۵kW پیوسته (۴۵kW اوج) · UPS + دیزل ۷۲ ساعته',
    verificationStandard: 'TIA-942 Tier III+ N+1',
  },
  {
    domain: 'سرمایش دقیق و جریان هوا',
    requirement: 'حفظ دمای راهرو سرد و تخلیه حرارتی سرورهای ۸×GPU',
    targetMetric: 'دمای ۱۸ تا ۲۴°C · رطوبت ۴۵٪ · کانتینمنت راهرو سرد',
    verificationStandard: 'ASHRAE TC 9.9 A2',
  },
  {
    domain: 'حفاظت فیزیکی و TEMPEST',
    requirement: 'ایزولاسیون الکترومغناطیس رک Air-Gap سطح ۴ و کنترل دسترسی',
    targetMetric: 'تضعیف سیگنال ≥ ۸۰dB + احراز هویت دوگانه بیومتریک',
    verificationStandard: 'SDIP-27 Level A / FIPS',
  },
  {
    domain: 'زیرساخت فیبر نوری دوگانه',
    requirement: 'دو مسیر فیبر نوری مستقل میان سایت A و B + لنگر ساعت GPS/PTP',
    targetMetric: 'تأخیر رفت‌وبرگشت < ۲ms · هم‌زمانی ساعت < ۱۰µs',
    verificationStandard: 'IEEE 1588v2 PTP + DWDM',
  },
];
