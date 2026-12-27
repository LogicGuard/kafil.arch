export interface RequirementItem {
  id: string;
  group: 'IR' | 'OR';
  category: string;
  layer: string;
  titleFa: string;
  metric: string;
  priority: 'حیاتی' | 'بالا' | 'متوسط';
}

export interface PatternTactic {
  id: string;
  family: string;
  nameFa: string;
  mechanism: string;
  counterRisk: string;
}

export interface DetailedMilestone {
  code: string;
  phaseId: number;
  weekRange: string;
  gateId: string;
  titleFa: string;
  deliverables: string;
  verificationMethod: string;
}

export interface LaborRateItem {
  role: string;
  count: number;
  personMonths: number;
  monthlyRateMT: number; // میلیون تومان به ازای هر نفر-ماه
  totalMT: number;
  responsibilities: string;
}

export interface CapexItem {
  code: string;
  category: string;
  spec: string;
  qty: string;
  unitPriceMT: number;
  totalMT: number;
}

export interface OpexItem {
  code: string;
  item: string;
  periodicity: string;
  annualMT: number;
  purpose: string;
}

export interface PaymentTranche {
  tranche: string;
  gate: string;
  week: number;
  percent: number;
  laborAndCapexShareMT: number;
  condition: string;
}

export const FULL_INFO_REQUIREMENTS: RequirementItem[] = [
  { id: 'IR-01', group: 'IR', category: 'هشدار تعیین', layer: 'L1', titleFa: 'پیش‌بینی لیست‌گذاری‌های جدید OFAC پیش از اعلام رسمی', metric: 'افق ۷ تا ۳۰ روز · AUC بالای ۰.۸۷', priority: 'حیاتی' },
  { id: 'IR-02', group: 'IR', category: 'هشدار تعیین', layer: 'L1', titleFa: 'پایش پیوسته فهرست‌های تحریمی اتحادیه اروپا، بریتانیا و سازمان ملل', metric: 'تأخیر کشف زیر ۶۰ ثانیه', priority: 'حیاتی' },
  { id: 'IR-03', group: 'IR', category: 'هشدار تعیین', layer: 'L1', titleFa: 'استخراج منطق و الگوی هدف‌گیری تحریم‌گران (DESIGNINT)', metric: 'دقت طبقه‌بندی بالای ۹۲٪', priority: 'حیاتی' },
  { id: 'IR-04', group: 'IR', category: 'فشار سیاسی', layer: 'L1', titleFa: 'رصد لوایح کنگره، فرامین اجرایی و پیش‌نویس قطعنامه‌های اقتصادی', metric: 'پایش پیوسته زیر ۵ دقیقه', priority: 'بالا' },
  { id: 'IR-05', group: 'IR', category: 'فشار سیاسی', layer: 'L1', titleFa: 'تحلیل شکاف مواضع بین جناح‌ها و ائتلاف‌های تحریم‌کننده', metric: 'شاخص همگرایی ائتلاف روزانه', priority: 'بالا' },
  { id: 'IR-06', group: 'IR', category: 'انطباق ثالث', layer: 'L1', titleFa: 'اندازه‌گیری شاخص افراط‌درانطباق (Over-Compliance) بانک‌های کشور ثالث', metric: 'به‌روزرسانی ساعتی · ۲۸ حوزه', priority: 'حیاتی' },
  { id: 'IR-07', group: 'IR', category: 'انطباق ثالث', layer: 'L1', titleFa: 'پایش تغییر سیاست پذیرش مشتریان در کارگزاری‌های مالی منطقه‌ای', metric: 'هشدار انحراف رفتاری', priority: 'بالا' },
  { id: 'IR-08', group: 'IR', category: 'اسناد حقوقی', layer: 'L1', titleFa: 'رصد دستورالعمل‌های جدید FATF، دفتر کنترل دارایی‌ها و دادگاه‌ها', metric: 'تفاوت‌سنجی معنایی روزانه', priority: 'بالا' },
  { id: 'IR-09', group: 'IR', category: 'رسانه و روایت', layer: 'L1', titleFa: 'شناسایی کارزارهای رسانه‌ای پیش‌زمینه‌ساز تحریم‌های بخشی جدید', metric: 'جریان زنده SOCMINT/OSINT', priority: 'متوسط' },
  { id: 'IR-10', group: 'IR', category: 'کیفیت منبع', layer: 'L1', titleFa: 'رتبه‌بندی خودکار اعتبار منابع و ارزش اطلاعاتی (VOI) با استنتاج فعال', metric: 'بهبود ۴.۲ برابری نسبت سیگنال', priority: 'حیاتی' },
  { id: 'IR-11', group: 'IR', category: 'جریان‌سازی', layer: 'L1', titleFa: 'نرمال‌سازی فوری فراداده‌های ISO-20022 و پیام‌های گمرکی HS', metric: '۹۹.۹۸٪ انطباق طرح‌واره', priority: 'حیاتی' },
  { id: 'IR-12', group: 'IR', category: 'ضدجاسوسی', layer: 'L1', titleFa: 'شناسایی سیگنال‌های مسموم‌سازی داده و فریب حسگرهای منبع‌باز', metric: 'تله‌متری لحظه‌ای سطح صفر', priority: 'بالا' },
  { id: 'IR-13', group: 'IR', category: 'ناوگان دریایی', layer: 'L1–L2', titleFa: 'ردیابی زنده موقعیت کشتی‌ها از طریق AIS زمینی، ماهواره‌ای و RF', metric: 'پوشش جهانی ساعتی', priority: 'حیاتی' },
  { id: 'IR-14', group: 'IR', category: 'ناوگان دریایی', layer: 'L1–L2', titleFa: 'تشخیص کشتی‌های تاریک (Dark Vessels) با همجوشی تصاویر راداری SAR', metric: 'کشف خاموشی AIS زیر ۳۰ دقیقه', priority: 'حیاتی' },
  { id: 'IR-15', group: 'IR', category: 'ناوگان دریایی', layer: 'L1–L2', titleFa: 'کشف عملیات انتقال کشتی‌به‌کشتی (STS) و تغییر پرچم یا بیمه', metric: 'دقت مکانی زیر ۵۰ متر', priority: 'حیاتی' },
  { id: 'IR-16', group: 'IR', category: 'فروش انرژی', layer: 'L1–L2', titleFa: 'پایش حجم صادرات انرژی، نرخ تخفیف مؤثر و پایداری مشتریان کلیدی', metric: 'ترازنامه روزانه کانال‌های فروش', priority: 'حیاتی' },
  { id: 'IR-17', group: 'IR', category: 'فروش انرژی', layer: 'L1–L2', titleFa: 'تحلیل ریسک بیمه‌نامه‌های P&I و مسیرهای ترانزیتی پرخطر', metric: 'نقشه حرارتی ریسک دریایی', priority: 'بالا' },
  { id: 'IR-18', group: 'IR', category: 'تجارت و گمرک', layer: 'L1–L2', titleFa: 'تطبیق اسناد بارنامه، فاکتور تجاری و کدهای تعرفه گمرکی هشت‌رقمی', metric: 'کشف ناهماهنگی زیر ۵ ثانیه', priority: 'حیاتی' },
  { id: 'IR-19', group: 'IR', category: 'تجارت و گمرک', layer: 'L1–L2', titleFa: 'محاسبه لحظه‌ای ترازنامه تبادل پایاپای کالا و کشف عدم‌تعادل تسویه', metric: 'به‌روزرسانی ترازنامه تهاتر', priority: 'بالا' },
  { id: 'IR-20', group: 'IR', category: 'ریل‌های مالی', layer: 'L1–L2', titleFa: 'سنجش ظرفیت عملیاتی و اصطکاک ریل‌های جایگزین (SPFS، CIPS، دوجانبه)', metric: 'تحلیل جریان بیشینه زیر ۲ ثانیه', priority: 'حیاتی' },
  { id: 'IR-21', group: 'IR', category: 'ریل‌های مالی', layer: 'L1–L2', titleFa: 'نقشه‌برداری لایه‌های صرافی، کارگزاران ارزی و شبکه تسویه سایه', metric: 'گراف دوجانبه لحظه‌ای', priority: 'حیاتی' },
  { id: 'IR-22', group: 'IR', category: 'دارایی دیجیتال', layer: 'L1–L2', titleFa: 'خوشه‌بندی کیف‌پول‌های رمزارزی و کشف تله‌های نشانه‌گذاری تحریمی', metric: 'ردیابی آن‌چین زیر ۳۰ ثانیه', priority: 'حیاتی' },
  { id: 'IR-23', group: 'IR', category: 'دارایی دیجیتال', layer: 'L1–L2', titleFa: 'پایش نقدینگی استیبل‌کوین‌ها و خطر انجماد آدرس توسط صادرکنندگان متمرکز', metric: 'شاخص ریسک انجماد لحظه‌ای', priority: 'حیاتی' },
  { id: 'IR-24', group: 'IR', category: 'حل هویت', layer: 'L2', titleFa: 'ادغام هویت‌های چنداسمی شرکت‌های پوششی و کشف ذی‌نفع نهایی (UBO)', metric: 'امتیاز F1 بالای ۹۴٪', priority: 'حیاتی' },
  { id: 'IR-25', group: 'IR', category: 'فراگراف', layer: 'L2', titleFa: 'استخراج حلقه‌های کارتل هماهنگ و واسطه‌های مرتبه بالا با فراگراف و TDA', metric: 'کشف خوشه‌های پنهان ۳ تا ۸ نفره', priority: 'بالا' },
  { id: 'IR-26', group: 'IR', category: 'گراف زمان‌مند', layer: 'L2', titleFa: 'نگهداری تاریخچه تغییرات روابط اقتصادی با یال‌های زمان‌مند در مقیاس کلان', metric: '۱۰ میلیون گره و ۱۰۰ میلیون یال', priority: 'حیاتی' },
  { id: 'IR-27', group: 'IR', category: 'مواجهه نهادی', layer: 'L2–L3', titleFa: 'حسابرسی مواجهه مستقیم و غیرمستقیم نهادها در افق ۳۰، ۹۰ و ۱۸۰ روزه', metric: 'تنسور مواجهه با تأخیر زیر ۱ ثانیه', priority: 'حیاتی' },
  { id: 'IR-28', group: 'IR', category: 'مواجهه نهادی', layer: 'L2–L3', titleFa: 'محاسبه شاخص آسیب‌پذیری آبشاری در صورت لیست‌گذاری یک گره میانی', metric: 'شبیه‌سازی PageRank ریسک', priority: 'حیاتی' },
  { id: 'IR-29', group: 'IR', category: 'گلوگاه فناوری', layer: 'L2–L3', titleFa: 'نگاشت زنجیره تأمین اقلام دومنظوره، نیمه‌هادی‌ها و تجهیزات صنعتی حساس', metric: 'گراف چندسطحی قطعات', priority: 'حیاتی' },
  { id: 'IR-30', group: 'IR', category: 'گلوگاه فناوری', layer: 'L2–L3', titleFa: 'پایش ثبت اختراعات و ظرفیت بومی‌سازی جایگزین‌های سخت‌افزاری و شیمیایی', metric: 'نقشه وابستگی فناورانه', priority: 'بالا' },
  { id: 'IR-31', group: 'IR', category: 'ژئوپلیتیک', layer: 'L2–L3', titleFa: 'سنجش گلوگاه‌های راهبردی ترانزیت، تنگه‌ها، خطوط لوله و فلزات حیاتی', metric: 'شاخص اهرم چانه‌زنی ساعتی', priority: 'بالا' },
  { id: 'IR-32', group: 'IR', category: 'ژئوپلیتیک', layer: 'L2–L3', titleFa: 'تحلیل پیوستگی پیمان‌های دوجانبه، کریدورهای شمال–جنوب و بلوک‌های منطقه‌ای', metric: 'ماتریس هم‌افزایی ائتلاف', priority: 'بالا' },
  { id: 'IR-33', group: 'IR', category: 'مخاطرات کلان', layer: 'L2–L3', titleFa: 'پایش لحظه‌ای فشار ارزی، شکاف نقدینگی و تورم انتظاری بخش‌های کلیدی', metric: 'سری زمانی ۱۰ میلیارد نقطه', priority: 'حیاتی' },
  { id: 'IR-34', group: 'IR', category: 'مخاطرات کلان', layer: 'L2–L3', titleFa: 'هشدار پیش‌دستانه کمبود نقدینگی یا شوک زنجیره تأمین کالاهای اساسی', metric: 'پیش‌بینی چندافقی ۷ تا ۹۰ روز', priority: 'حیاتی' },
  { id: 'IR-35', group: 'IR', category: 'مخاطرات ساختاری', layer: 'L2–L3', titleFa: 'ردیابی تمرکز بیش از حد روی یک بانک، بندر یا شرکت واسط خاص', metric: 'هشدار آستانه تمرکز بالای ۳۰٪', priority: 'بالا' },
  { id: 'IR-36', group: 'IR', category: 'بازار جهانی', layer: 'L2–L3', titleFa: 'تحلیل کشش قیمتی عرضه و تقاضای انرژی و پتروشیمی در بازارهای هدف', metric: 'مدل اقتصادسنجی هفتگی', priority: 'متوسط' },
  { id: 'IR-37', group: 'IR', category: 'ادغام چندوجهی', layer: 'L2–L3', titleFa: 'تلفیق بیزین اسناد متنی فارسی/انگلیسی با تله‌متری عددی و تصاویر مکانی', metric: 'بردار حالت–موجودیت یکپارچه', priority: 'حیاتی' },
  { id: 'IR-38', group: 'IR', category: 'شواهد خام', layer: 'L2–L3', titleFa: 'پیوند تغییرناپذیر هر ادعا به اسناد خام، تاریخچه تغییرات و ضریب اطمینان', metric: '۱۰۰٪ ردیابی‌پذیری ممیزی', priority: 'حیاتی' },
  { id: 'IR-39', group: 'IR', category: 'استنتاج علّی', layer: 'L3', titleFa: 'تولید فرضیه‌های رتبه‌بندی‌شده از ناهنجاری‌ها با مدل زبانی لنگرانداخته روی گراف', metric: 'استنتاج زیر ۱۰ ثانیه · صفر توهم', priority: 'حیاتی' },
  { id: 'IR-40', group: 'IR', category: 'استنتاج علّی', layer: 'L3', titleFa: 'ساخت مدل علّی ساختاریافته (SCM) و تفکیک علیت از همبستگی ظاهری', metric: 'الگوریتم PC/FCI + حساب Do', priority: 'حیاتی' },
  { id: 'IR-41', group: 'IR', category: 'استنتاج علّی', layer: 'L3', titleFa: 'استخراج قواعد ناوردا (Invariants) از پرونده‌های تاریخی شکست یا موفقیت تحریم', metric: 'تضمین پایداری بین‌رژیمی', priority: 'بالا' },
  { id: 'IR-42', group: 'IR', category: 'آینه دشمن', layer: 'L3', titleFa: 'بازسازی تصویر واقعی شبکه مالی و لجستیکی ما از دید حسگرهای تحریم‌گر', metric: 'ماتریس احتمال کشف زیر ۵ ثانیه', priority: 'حیاتی' },
  { id: 'IR-43', group: 'IR', category: 'آینه دشمن', layer: 'L3', titleFa: 'شناسایی آستانه‌های حساسیت و مدل تصمیم‌گیری رقیب با یادگیری تقویتی معکوس', metric: 'به‌روزرسانی زیر ۱ دقیقه', priority: 'حیاتی' },
  { id: 'IR-44', group: 'IR', category: 'آینه دشمن', layer: 'L3', titleFa: 'تشخیص ۱۲ نقطه مداخله کلیدی در چرخه دید رقیب برای کاهش ردپای عملیاتی', metric: 'نقشه مدیریت ردپا (Signature)', priority: 'بالا' },
  { id: 'IR-45', group: 'IR', category: 'کتابخانه الگو', layer: 'L3', titleFa: 'نگهداری، طبقه‌بندی و رصد کارایی ۳۳ الگوی زنده مقابله و دور زدن گلوگاه‌ها', metric: '۳۳ الگوی فعال با نرخ موفقیت زنده', priority: 'حیاتی' },
  { id: 'IR-46', group: 'IR', category: 'کتابخانه الگو', layer: 'L3', titleFa: 'کشف خودکار تکنیک‌های نوظهور تطبیق و فرار مالی از زیرگراف‌های زمان‌مند', metric: 'استخراج برخط زیرگراف', priority: 'بالا' },
  { id: 'IR-47', group: 'IR', category: 'عدم‌قطعیت دانش', layer: 'L3', titleFa: 'کمی‌سازی آنتروپی شانون و شکاف دانشی هر فرضیه برای هدایت حسگرهای L1', metric: 'محاسبه بلادرنگ VOI', priority: 'بالا' },
  { id: 'IR-48', group: 'IR', category: 'پیش‌بینی واکنش', layer: 'L3', titleFa: 'تخمین زمان واکنش و الگوی تشدید احتمالی طرف مقابل پس از هر اقدام اقتصادی', metric: 'کالیبراسیون بیزین', priority: 'حیاتی' },
  { id: 'IR-49', group: 'IR', category: 'روایت‌پژوهی', layer: 'L3', titleFa: 'تشخیص نقاط اهرمی اقناعی و حقوقی در فضای بین‌المللی برای خنثی‌سازی مشروعیت تحریم', metric: 'گراف روایت‌پردازی چندزبانه', priority: 'متوسط' },
  { id: 'IR-50', group: 'IR', category: 'یادگیری تطبیقی', layer: 'L3', titleFa: 'اصلاح خودکار ضرایب اطمینان فرضیه‌ها پس از آشکار شدن شواهد میدانی جدید', metric: 'چرخه یادگیری پیوسته', priority: 'بالا' },
];

export const FULL_OP_REQUIREMENTS: RequirementItem[] = [
  { id: 'OR-01', group: 'OR', category: 'سنتز اقدام', layer: 'L4', titleFa: 'تجزیه هدف کلان فرمانده به زیرهدف‌های عملیاتی قابل واگذاری به ۱۴ سلول', metric: 'ساخت شبکه وظایف سلسله‌مراتبی', priority: 'حیاتی' },
  { id: 'OR-02', group: 'OR', category: 'سنتز اقدام', layer: 'L4', titleFa: 'تولید خودکار ۵ تا ۱۵ گزینه اقدام ترکیبی (اقتصادی، بانکی، حقوقی، لجستیکی)', metric: 'زمان سنتز زیر ۵ دقیقه', priority: 'حیاتی' },
  { id: 'OR-03', group: 'OR', category: 'غربالگری MCDM', layer: 'L4', titleFa: 'ارزیابی هر گزینه با ۶ فیلتر تطبیقی (مشروعیت، انسجام، تشدید، اثر، انتساب، بازگشت)', metric: 'TOPSIS / PROMETHEE زیر ۲ ثانیه', priority: 'حیاتی' },
  { id: 'OR-04', group: 'OR', category: 'غربالگری MCDM', layer: 'L4', titleFa: 'یادگیری تطبیقی وزن ۶ فیلتر از بازخورد اختلاف پیش‌بینی دوقلو و نتیجه واقعی', metric: 'همگرایی تطبیقی وزن‌ها', priority: 'بالا' },
  { id: 'OR-05', group: 'OR', category: 'شاخص برتری', layer: 'L4', titleFa: 'محاسبه لحظه‌ای شاخص برتری تصمیم (DSI) و شناسایی گلوگاه‌های اصطکاک سازمانی', metric: 'تله‌متری زنده چرخه OODA', priority: 'حیاتی' },
  { id: 'OR-06', group: 'OR', category: 'توضیح‌پذیری', layer: 'L4', titleFa: 'تولید پرونده توضیح‌پذیری شامل گراف شواهد خام، مقادیر SHAP و بازه اطمینان هم‌نهشت', metric: 'پوشش تضمین‌شده ۹۵٪ هم‌نهشت', priority: 'حیاتی' },
  { id: 'OR-07', group: 'OR', category: 'کنسول فرماندهی', layer: 'L4', titleFa: 'ارائه جبهه پارتو گزینه‌های برتر با قابلیت تحلیل حساسیت تعاملی وزن‌ها', metric: 'پاسخ رابط کاربری زیر ۱ ثانیه', priority: 'حیاتی' },
  { id: 'OR-08', group: 'OR', category: 'انسان در حلقه', layer: 'L4', titleFa: 'ثبت دیجیتال حکم، امضای رمزنگاری‌شده و دلیل تصمیم فرمانده پیش از صدور دستور', metric: 'الزام ممیزی ۱۰۰٪ انسانی', priority: 'حیاتی' },
  { id: 'OR-09', group: 'OR', category: 'بازبینی پورتفولیو', layer: 'L4', titleFa: 'تحلیل هم‌تداخلی و تعارض بین گزینه‌های هم‌زمان در سلول‌های مختلف', metric: 'بررسی خودکار تداخل منابع', priority: 'بالا' },
  { id: 'OR-10', group: 'OR', category: 'جایگزینی اضطراری', layer: 'L4', titleFa: 'معرفی خودکار طرح جایگزین (Plan B) هم‌زمان با تصویب گزینه اصلی', metric: 'تضمین برگشت‌پذیری سریع', priority: 'حیاتی' },
  { id: 'OR-11', group: 'OR', category: 'اقتصاد مقاومتی', layer: 'L4', titleFa: 'سنجش هزینه–فایده دلاری و ریالی هر بسته اقدام با پیش‌بینی جریان نقدینگی', metric: 'تراز مالی گزینه‌ها', priority: 'بالا' },
  { id: 'OR-12', group: 'OR', category: 'مدیریت انتساب', layer: 'L4', titleFa: 'تنظیم سطح شفافیت یا ابهام سازنده (Plausible Deniability) در بسته‌های اقدام مجاز', metric: 'کنترل ریسک انتساب F5', priority: 'بالا' },
  { id: 'OR-13', group: 'OR', category: 'سناریوسازی', layer: 'L5', titleFa: 'تولید ماتریس سناریوهای آینده متلاطم حول پیشران‌های کلیدی عدم‌قطعیت', metric: 'تولید ۵۰۰ سناریو زیر ۳ دقیقه', priority: 'حیاتی' },
  { id: 'OR-14', group: 'OR', category: 'پسنگر راهبردی', layer: 'L5', titleFa: 'طراحی نقشه راه معکوس (Backcasting) از وضعیت مطلوب ۳ ساله تا گام‌های امروز', metric: 'گراف دستیابی معکوس', priority: 'بالا' },
  { id: 'OR-15', group: 'OR', category: 'رویداد حدی', layer: 'L5', titleFa: 'تزریق شوک‌های نادر و ویرانگر (Wild Cards) برای آزمون تاب‌آوری طرح‌های کلان', metric: 'نمونه‌گیری مقادیر حدی (EVT)', priority: 'بالا' },
  { id: 'OR-16', group: 'OR', category: 'استحکام DMDU', layer: 'L5', titleFa: 'رتبه‌بندی طرح‌ها بر پایه کمینه‌سازی بیشینه پشیمانی و بیشینه‌سازی افق Info-Gap', metric: 'کشف آستانه شکست PRIM', priority: 'حیاتی' },
  { id: 'OR-17', group: 'OR', category: 'دوقلوی دیجیتال', layer: 'L6', titleFa: 'نگهداری کپی زنده اقتصاد ۵ لایه (ABM، کلان، شبکه، بازی، علّی) کالیبره‌شده با میدان', metric: 'خطای پیش‌بینی MAPE زیر ۲۰٪', priority: 'حیاتی' },
  { id: 'OR-18', group: 'OR', category: 'شبیه‌سازی اثر', layer: 'L6', titleFa: 'اجرای نبرد اقتصادی پیش از وقوع برای هر COA قبل از صدور فرمان در L7', metric: 'زمان اجرای کل زیر ۱۰ دقیقه', priority: 'حیاتی' },
  { id: 'OR-19', group: 'OR', category: 'میدان–میانگین', layer: 'L6', titleFa: 'تقلیل رفتار میلیون‌ها بنگاه و خانوار به معادلات پیوسته همیلتون–ژاکوبی–بلمن', metric: 'مقیاس‌پذیری O(1) جمعیتی', priority: 'بالا' },
  { id: 'OR-20', group: 'OR', category: 'یادگیری چندعاملی', layer: 'L6', titleFa: 'کشف استراتژی‌های نوظهور ضدتحریم در بازی‌های خودآموز ۴ جناحه (MARL Self-Play)', metric: 'الگوریتم‌های QMIX و MADDPG', priority: 'حیاتی' },
  { id: 'OR-21', group: 'OR', category: 'تحلیل ضدواقع', layer: 'L6', titleFa: 'محاسبه دقیق اثر خالص مداخله («اگر اقدام X انجام نمی‌شد چه رخ می‌داد؟»)', metric: 'استنتاج ضدواقع SCM زیر ۱ دقیقه', priority: 'بالا' },
  { id: 'OR-22', group: 'OR', category: 'کالیبراسیون', layer: 'L6', titleFa: 'تطبیق پیوسته پارامترهای عامل‌های دوقلو با داده‌های واقعی رصدشده از L1/L2', metric: 'کاهش انحراف ماهانه مدل', priority: 'حیاتی' },
  { id: 'OR-23', group: 'OR', category: 'فرماندهی موزائیکی', layer: 'L7', titleFa: 'مدیریت توزیع‌شده ۱۴ سلول عملیاتی مستقل (C1 تا C14) تحت نیت واحد فرمانده', metric: 'همگام‌سازی فرمان زیر ۶۰ ثانیه', priority: 'حیاتی' },
  { id: 'OR-24', group: 'OR', category: 'خودترمیم‌شوندگی', layer: 'L7', titleFa: 'بازتخصیص خودکار وظایف و تغییر کانال در صورت از کار افتادن یا لو رفتن یک سلول', metric: 'زمان بازیابی توپولوژی زیر ۵ ثانیه', priority: 'حیاتی' },
  { id: 'OR-25', group: 'OR', category: 'وب کشتار سه‌گانه', layer: 'L7', titleFa: 'اتصال توری همه‌حسگر–به–همه‌مجری بدون گلوگاه‌های سلسله‌مراتب سنتی', metric: 'مسیریابی پویای Kill Web', priority: 'حیاتی' },
  { id: 'OR-26', group: 'OR', category: 'مرتبه دوم', layer: 'L7', titleFa: 'مدیریت اثر مشاهده‌شدن اقدامات ما توسط رقیب در سه لایه سایبرنتیک مرتبه دوم', metric: 'تولید اقدام متقابل ردپا زیر ۱۰ ثانیه', priority: 'حیاتی' },
  { id: 'OR-27', group: 'OR', category: 'اقدام حقوقی', layer: 'L7 (C7)', titleFa: 'تولید و پیگیری پرونده‌های دیوان بین‌المللی (ICJ) و قوانین مسدودسازی فراسرزمینی', metric: 'کتابخانه ۵ ابزار حقوقی فعال', priority: 'بالا' },
  { id: 'OR-28', group: 'OR', category: 'اقدام مالی–انرژی', layer: 'L7 (C1-C6)', titleFa: 'هدایت هماهنگ تسویه SPFS/CIPS، توازن تهاتر کالا، ناوگان انرژی و دارایی دیجیتال', metric: 'هم‌ترازی کانال‌های ۶گانه اقتصادی', priority: 'حیاتی' },
  { id: 'OR-29', group: 'OR', category: 'ائتلاف و اهرم', layer: 'L7 (C9-C12)', titleFa: 'هم‌افزایی پیمان‌های منطقه‌ای، اهرم گلوگاهی و پاسخ‌های بازدارنده نامتقارن', metric: 'نردبان تشدید کنترل‌شده', priority: 'بالا' },
  { id: 'OR-30', group: 'OR', category: 'روایت و رسانه', layer: 'L7 (C8)', titleFa: 'طراحی و پایش اثر کمپین‌های اقناعی، شفاف‌سازی و دفاع شناختی بین‌المللی', metric: 'پایش پیوسته اثر رسانه‌ای', priority: 'متوسط' },
  { id: 'OR-31', group: 'OR', category: 'بازسازی تاب‌آور', layer: 'L7 (C14)', titleFa: 'فعال‌سازی برنامه‌های تداوم کسب‌وکار ملی و بازسازی سریع شریان‌های پساشوک', metric: 'آمادگی طرح‌های بازسازی ماهانه', priority: 'بالا' },
  { id: 'OR-32', group: 'OR', category: 'سلول سرخ', layer: 'L7 (M9)', titleFa: 'اجرای مداوم رزمایش‌های تهاجمی شبیه‌سازی‌شده برای کشف حفره‌های سیستم و دکترین', metric: 'رزمایش ماهانه + پایش زنده', priority: 'حیاتی' },
  { id: 'OR-33', group: 'OR', category: 'دکترین اجرایی', layer: 'F0–L7', titleFa: 'تبدیل قواعد دکترین به کد اجرایی نسخه‌پذیر با راستی‌آزمایی صوری پیش از اجرا', metric: 'تضمین قیدهای سخت زیر ۵۰ms', priority: 'حیاتی' },
  { id: 'OR-34', group: 'OR', category: 'خطوط قرمز', layer: 'F0–L7', titleFa: 'مسدودسازی خودکار و قطعی هر COA ناقض تناسب، مشروعیت، برگشت‌پذیری و حفاظت غیرنظامیان', metric: '۱۰۰٪ اعمال دروازه خطوط قرمز', priority: 'حیاتی' },
  { id: 'OR-35', group: 'OR', category: 'اعتماد صفر', layer: 'F0–L7', titleFa: 'احراز هویت سخت‌افزاری، رمزنگاری متقابل mTLS بین تمام ۳۸ میکروسرویس و پسا‌کوانتومی', metric: 'صفر اعتماد ضمنی در شبکه', priority: 'حیاتی' },
  { id: 'OR-36', group: 'OR', category: 'حفاظت چندسطحی', layer: 'F0–L7', titleFa: 'تفکیک فیزیکی و منطقی ۴ سطح امنیتی (عمومی تا بحرانی) با دیود داده و Air-Gap', metric: 'انطباق کامل استانداردهای CDS', priority: 'حیاتی' },
  { id: 'OR-37', group: 'OR', category: 'حفظ حریم و اثبات', layer: 'F0–L7', titleFa: 'اثبات انطباق قانونی و ممیزی عملیات با اثبات دانایی صفر (ZKP) بدون افشای داده‌های حساس', metric: 'راستی‌آزمایی محرمانه انطباق', priority: 'بالا' },
  { id: 'OR-38', group: 'OR', category: 'ضدنفوذ و فریب', layer: 'F0–L7', titleFa: 'تعبیه سامانه‌های طعمه (Honeypot) و مهندسی فریب حساب‌شده در لایه‌های مجاز C13', metric: 'کشف نفوذ داخلی زیر ۱۵ دقیقه', priority: 'حیاتی' },
  { id: 'OR-39', group: 'OR', category: 'بزرگراه مشترک', layer: 'F0', titleFa: 'تضمین انتقال بی‌درنگ و تغییرناپذیر تمام رویدادها با قابلیت بازپخش کامل تاریخچه', metric: 'آپتایم ۹۹.۹٪ · ۱M پیام/ثانیه', priority: 'حیاتی' },
  { id: 'OR-40', group: 'OR', category: 'استقرار تاب‌آور', layer: 'F0–L7', titleFa: 'قابلیت استقرار در ۴ توپولوژی کامل، پیشرو، لبه و کاملاً ایزوله بدون وابستگی خارجی', metric: 'پشتیبانی کامل زیرساخت بومی', priority: 'حیاتی' },
];

export const PATTERN_FAMILIES = [
  { family: 'الگوهای مالی و تسویه (۹ الگو)', codes: 'P-01..P-09', items: 'تسویه دوجانبه ارزهای محلی، اتصال SPFS/CIPS، حساب‌های متناظر چندپله‌ای، اوراق قرضه پروژه‌ای، بانکداری آینه‌ای، پوشش نرخ تسویه منطقه‌ای، صندوق‌های ضمانت مشترک، تسویه غیرمستقیم کالایی، مدیریت نقدینگی برون‌مرزی' },
  { family: 'الگوهای تجاری و واسطه‌ها (۸ الگو)', codes: 'P-10..P-17', items: 'بازتعریف زنجیره ارزش در منطقه آزاد، تهاتر چندجانبه هوشمند، تعدد شرکت‌های پوششی با UBO پویا، تقسیم محموله‌های بزرگ به بسته‌های زیر آستانه، استفاده از استانداردهای گواهی مبدأ ترکیبی، شبکه واسطه‌های چرخشی، هم‌ترازی تعرفه‌های HS، انبارهای مرزی مستقل' },
  { family: 'الگوهای ناوگان و انرژی (۸ الگو)', codes: 'P-18..P-25', items: 'ناوگان سایه با بیمه متقابل منطقه‌ای، انتقال کشتی‌به‌کشتی کنترل‌شده در نقاط ایمن، تغییر پرچم لایه‌ای، مدیریت هوشمند خاموشی AIS در مقابل رصد SAR، خطوط لوله و کریدورهای زمینی جایگزین، ذخیره‌سازی شناور راهبردی، سوآپ انرژی همسایگان، قراردادهای بلندمدت پایاپای انرژی' },
  { family: 'الگوهای دارایی دیجیتال و رمزارز (۳ الگو)', codes: 'P-26..P-28', items: 'جایگزینی استیبل‌کوین‌های متمرکز با ریل‌های بلاکچینی مقاوم در برابر انجماد، خردسازی الگوریتمی جریان‌های آن‌چین برای گسست ردپای خوشه‌ای، صرافی‌های تسویه غیرمتمرکز دارای حاکمیت مجاز' },
  { family: 'الگوهای کسب فناوری و صنعت (۳ الگو)', codes: 'P-29..P-31', items: 'مهندسی معکوس هدفمند گلوگاه‌های تجهیزات، خرید غیرمستقیم اجزای غیردومنظوره و مونتاژ داخلی، مشارکت پژوهشی مشترک با قطب‌های فناوری غیروابسته' },
  { family: 'الگوهای حقوقی و روایت راهبردی (۲ الگو)', codes: 'P-32..P-33', items: 'اقامه دعوای فراسرزمینی و قانون مسدودسازی حقوقی در مراجع ثالث، بازآفرینی روایت حقوقی و انسانی در برابر اجماع رسانه‌ای تحریم‌گر' },
];

export const DETAILED_MILESTONES: DetailedMilestone[] = [
  { code: 'M0.1', phaseId: 0, weekRange: 'هفته ۱–۲', gateId: 'G0', titleFa: 'تصویب معماری مرجع ۷ لایه و قراردادهای داده', deliverables: 'سند اسکیماهای Protobuf/Avro و توپولوژی بزرگراه F0', verificationMethod: 'ممیزی کمیته معماری' },
  { code: 'M0.2', phaseId: 0, weekRange: 'هفته ۳–۴', gateId: 'G0', titleFa: 'آماده‌سازی کلاستر امن و زیرساخت پایه Air-Gap', deliverables: 'نصب Kubernetes، Kafka، Neo4j، Vault و شبکه mTLS', verificationMethod: 'تست سلامت کلاستر و نفوذ اولیه' },
  { code: 'M1.1', phaseId: 1, weekRange: 'هفته ۵–۸', gateId: 'G1', titleFa: 'راه‌اندازی ۹ جریان ورودی L1 و موتور Active Inference', deliverables: 'کانکتورهای FININT/TRADEINT/GEOINT/OSINT + ثبت‌کننده اسکیما', verificationMethod: 'آزمون بار ۱ میلیون پیام/ثانیه' },
  { code: 'M1.2', phaseId: 1, weekRange: 'هفته ۹–۱۲', gateId: 'G1', titleFa: 'استقرار موتور همجوشی L2 و ۷ گراف دانش زمان‌مند', deliverables: 'حل هویت Fellegi-Sunter+GNN و رادار هشدار OFAC زیر ۶۰s', verificationMethod: 'F1 بالای ۹۴٪ روی مجموعه تست تاریخی' },
  { code: 'M2.1', phaseId: 2, weekRange: 'هفته ۱۳–۱۶', gateId: 'G2', titleFa: 'موتور کشف علّی SCM و مولد فرضیه با لنگر گرافی', deliverables: 'خط لوله KG-RAG و استنتاج Do-Calculus (M3-A, M3-B)', verificationMethod: 'دقت توضیح‌پذیری بدون توهم ۱۰۰٪' },
  { code: 'M2.2', phaseId: 2, weekRange: 'هفته ۱۷–۲۰', gateId: 'G2', titleFa: 'کتابخانه ۳۳ الگوی زنده و آینه ۳ سطحی دشمن', deliverables: 'مدل ادراک متقابل M3-E/F و کشف زیرگراف برخط', verificationMethod: 'انطباق بر بازسازی ۳ پرونده گذشته' },
  { code: 'M3.1', phaseId: 3, weekRange: 'هفته ۲۱–۲۳', gateId: 'G3', titleFa: 'مولد خودکار گزینه اقدام (COA) و موتور ۶ فیلتر MCDM', deliverables: 'موتورهای S-Counter و TOPSIS/PROMETHEE وزن‌پذیر', verificationMethod: 'رتبه‌بندی ۵–۱۵ گزینه زیر ۵ دقیقه' },
  { code: 'M3.2', phaseId: 3, weekRange: 'هفته ۲۴–۲۶', gateId: 'G3', titleFa: 'محاسبه‌گر DSI، زنجیره شواهد و کنسول تصمیم S-C2', deliverables: 'داشبورد تصمیم، جبهه پارتو و پوشش هم‌نهشت ۹۵٪', verificationMethod: 'تست پذیرش کاربردپذیری تحلیلگران' },
  { code: 'M4.1', phaseId: 4, weekRange: 'هفته ۲۷–۳۱', gateId: 'G4', titleFa: 'موتور سناریوسازی عدم‌قطعیت عمیق (DMDU/Info-Gap)', deliverables: 'موتورهای پسنگر، رویداد حدی و کشف مرز شکست PRIM', verificationMethod: 'اجرای ۵۰۰ سناریو زیر ۳ دقیقه' },
  { code: 'M4.2', phaseId: 4, weekRange: 'هفته ۳۲–۳۶', gateId: 'G4', titleFa: 'دوقلوی دیجیتال ۵ لایه اقتصاد، حل‌گر HJB و MARL Self-Play', deliverables: 'موتورهای ABM صد میلیونی، GNN شوک و بازی ۴ نفره', verificationMethod: 'کالیبراسیون خطای MAPE زیر ۲۰٪' },
  { code: 'M5.1', phaseId: 5, weekRange: 'هفته ۳۷–۴۰', gateId: 'G5', titleFa: 'موتور فرماندهی موزائیکی ۱۴ سلولی و وب کشتار سه‌گانه', deliverables: 'هماهنگی خودکار C1–C14 و پروتکل خودترمیم‌شوندگی', verificationMethod: 'تست اختلال و بازیابی زیر ۵ ثانیه' },
  { code: 'M5.2', phaseId: 5, weekRange: 'هفته ۴۱–۴۴', gateId: 'G5', titleFa: 'موتور دکترین اجرایی کدپایه و راستی‌آزمایی صوری', deliverables: 'اعمال ۵ خط قرمز سخت با Z3/OPA و ابزار حقوقی C7', verificationMethod: 'اجرای موفق ۳ رزمایش کامل ۱۴ سلولی' },
  { code: 'M6.1', phaseId: 6, weekRange: 'هفته ۴۵–۴۶', gateId: 'G6', titleFa: 'سخت‌سازی امنیتی Air-Gap سطح ۴ و آزمون نفوذ تیم سرخ', deliverables: 'پیکربندی دیود داده، رمزنگاری HSM/پسا‌کوانتومی و SIEM', verificationMethod: 'گزارش صفر آسیب‌پذیری بحرانی' },
  { code: 'M6.2', phaseId: 6, weekRange: 'هفته ۴۷–۴۸', gateId: 'G6', titleFa: 'آموزش ۷ نقش کاربری، آزمون کاربردپذیری و تحویل SLA ۹۹.۹٪', deliverables: 'بسته کامل مستندات، آموزش عملی و شروع بهره‌برداری', verificationMethod: 'کسب امتیاز SUS بالای ۸۰ و امضای تحویل' },
];

export const FINANCIAL_LABOR_RATES: LaborRateItem[] = [
  { role: 'معمار ارشد سیستم و فرماندهی کلان', count: 1, personMonths: 12, monthlyRateMT: 185, totalMT: 2220, responsibilities: 'طراحی مرجع ۷ لایه، قراردادهای F0، نظارت فازهای ۰ تا ۶' },
  { role: 'مهندس ارشد جریان داده و گراف زمان‌مند', count: 2, personMonths: 20, monthlyRateMT: 145, totalMT: 2900, responsibilities: '۹ جریان L1، فلینک، خوشه Neo4j و حل هویت' },
  { role: 'دانشمند ارشد AI، علیت و دوقلوی دیجیتال', count: 2, personMonths: 22, monthlyRateMT: 165, totalMT: 3630, responsibilities: 'KG-RAG، حساب علّی، شبیه‌ساز ABM/HJB و MARL' },
  { role: 'مهندس ارشد سرویس‌ها، امنیت و دکترین', count: 2, personMonths: 18, monthlyRateMT: 140, totalMT: 2520, responsibilities: 'میکروسرویس FastAPI، شبکه mTLS، دیود داده و دکترین' },
  { role: 'مهندس مصورسازی و رابط کنسول تصمیم', count: 1, personMonths: 8, monthlyRateMT: 120, totalMT: 960, responsibilities: 'گراف‌های تعاملی، نقشه وب کشتار و داشبورد پارتو' },
  { role: 'تحلیلگر ارشد تحریم، حقوقی و اقتصادی', count: 2, personMonths: 10, monthlyRateMT: 135, totalMT: 1350, responsibilities: '۳۳ الگوی مقابله، جعبه ابزار حقوقی C7 و MCDM' },
  { role: 'مهندس استقرار بومی و ایمن‌سازی Air-Gap', count: 1, personMonths: 6, monthlyRateMT: 130, totalMT: 780, responsibilities: 'خودکارسازی استقرار ۴ حالته، مانیتورینگ و سخت‌سازی' },
];

export const CAPEX_HARDWARE_ITEMS: CapexItem[] = [
  { code: 'CPX-01', category: 'کلاستر پردازش هوش مصنوعی و شبیه‌سازی (L3/L6)', spec: '۲ سرور محاسباتی ۸×GPU (کلاس H100/A100 80GB)، پردازنده دوگانه ۶۴ هسته، ۱TB RAM', qty: '۲ گره', unitPriceMT: 8500, totalMT: 17000 },
  { code: 'CPX-02', category: 'کلاستر گراف زمان‌مند و پردازش جریان (F0/L1/L2)', spec: '۶ سرور حافظه‌محور (۲۵۶GB RAM ECC، پردازنده ۴۸ هسته، شبکه ۱۰۰GbE)', qty: '۶ گره', unitPriceMT: 1450, totalMT: 8700 },
  { code: 'CPX-03', category: 'مخزن ذخیره‌سازی سریع چندموتوره (MinIO/Milvus)', spec: '۴ سرور ذخیره‌سازی تمام‌NVMe با ظرفیت مؤثر ۵۰۰ ترابایت و RAID نرم‌افزاری', qty: '۴ گره', unitPriceMT: 1100, totalMT: 4400 },
  { code: 'CPX-04', category: 'تجهیزات امنیت سخت‌افزاری و تفکیک دامنه (CDS)', spec: '۲ جفت دیود نوری یک‌طرفه Data Diode + ۲ ماژول HSM FIPS 140-3 + فایروال صنعتی', qty: '۱ پکیج', unitPriceMT: 4600, totalMT: 4600 },
  { code: 'CPX-05', category: 'زیرساخت شبکه مرکز فرماندهی و اتاق عملیات ایمن', spec: 'سوئیچ‌های ۱۰۰GbE هسته، رک‌های استاندارد فارادی و ۸ ایستگاه کاری امن اپراتور', qty: '۱ مرکز', unitPriceMT: 3300, totalMT: 3300 },
];

export const OPEX_ANNUAL_ITEMS: OpexItem[] = [
  { code: 'OPX-01', item: 'تأمین اشتراک جریان‌های تجاری، گمرکی و ناوگان جهانی (AIS/SAR/Trade)', periodicity: 'سالانه', annualMT: 3200, purpose: 'تغذیه پیوسته L1 برای ردیابی کشتیرانی، بارنامه‌ها و تصاویر راداری' },
  { code: 'OPX-02', item: 'زیرساخت مرکز عملیات امنیت (SOC)، آزمون نفوذ فصلی و تیم سرخ', periodicity: 'فصلی / سالانه', annualMT: 1400, purpose: 'پایش مداوم SIEM/UEBA و ممیزی امنیتی محیط Air-Gap' },
  { code: 'OPX-03', item: 'کالیبراسیون مدل‌های کلان اقتصادی و بازآموزش شبکه ۴ جناحه MARL', periodicity: 'ماهانه / سالانه', annualMT: 1600, purpose: 'حفظ خطای پیش‌بینی دوقلوی دیجیتال زیر آستانه ۲۰٪ در تحولات بازار' },
  { code: 'OPX-04', item: 'پشتیبانی مهندسی ۳ سطحه (SLA ۹۹.۹٪)، برق و نگهداری دیتاسنتر', periodicity: '۲۴×۷ / سالانه', annualMT: 1800, purpose: 'تضمین پایداری زیر ۱۵ دقیقه پاسخ بحرانی و نگهداری سخت‌افزار' },
];

export const PAYMENT_TRANCHES: PaymentTranche[] = [
  { tranche: 'قسط ۱ — پیش‌پرداخت و تجهیز', gate: 'قرارداد + G0', week: 4, percent: 15, laborAndCapexShareMT: 9054, condition: 'تأیید سند معماری مرجع ۷ لایه، قراردادهای داده F0 و شروع تأمین سخت‌افزار' },
  { tranche: 'قسط ۲ — تحویل هسته داده', gate: 'G1', week: 12, percent: 20, laborAndCapexShareMT: 12072, condition: 'عملیاتی شدن ۹ جریان L1 با نرخ ۱M پیام/ثانیه و ۷ گراف زمان‌مند L2' },
  { tranche: 'قسط ۳ — تحویل هوش علّی', gate: 'G2', week: 20, percent: 15, laborAndCapexShareMT: 9054, condition: 'تحویل مولد فرضیه KG-RAG، موتور علّی و آینه ۳ سطحی دشمن' },
  { tranche: 'قسط ۴ — تحویل پشتیبانی تصمیم', gate: 'G3', week: 26, percent: 15, laborAndCapexShareMT: 9054, condition: 'عملیاتی شدن مولد COA، شش فیلتر MCDM، شاخص DSI و کنسول فرماندهی' },
  { tranche: 'قسط ۵ — تحویل دوقلوی دیجیتال', gate: 'G4', week: 36, percent: 15, laborAndCapexShareMT: 9054, condition: 'تحویل موتور عدم‌قطعیت DMDU و کالیبراسیون دوقلوی دیجیتال (MAPE زیر ۲۰٪)' },
  { tranche: 'قسط ۶ — تحویل فرماندهی موزائیکی', gate: 'G5', week: 44, percent: 10, laborAndCapexShareMT: 6036, condition: 'اجرای موفق ۳ رزمایش با ۱۴ سلول Mosaic C2 و دکترین اجرایی' },
  { tranche: 'قسط ۷ — تحویل نهایی و حسن انجام کار', gate: 'G6', week: 48, percent: 10, laborAndCapexShareMT: 6036, condition: 'تأیید آزمون نفوذ بدون آسیب‌پذیری بحرانی، امتیاز SUS بالای ۸۰ و امضای تحویل قطعی' },
];

export const PHASE_FINANCIAL_BURN = [
  { phase: 'فاز ۰ (هفته ۱–۴)', personMonths: 8, laborMT: 1185, capexMT: 12500, opexMT: 400, phaseTotalMT: 14085, cumulativeMT: 14085 },
  { phase: 'فاز ۱ (هفته ۵–۱۲)', personMonths: 16, laborMT: 2415, capexMT: 14000, opexMT: 1200, phaseTotalMT: 17615, cumulativeMT: 31700 },
  { phase: 'فاز ۲ (هفته ۱۳–۲۰)', personMonths: 16, laborMT: 2420, capexMT: 6500, opexMT: 1200, phaseTotalMT: 10120, cumulativeMT: 41820 },
  { phase: 'فاز ۳ (هفته ۲۱–۲۶)', personMonths: 12, laborMT: 1810, capexMT: 2000, opexMT: 1000, phaseTotalMT: 4810, cumulativeMT: 46630 },
  { phase: 'فاز ۴ (هفته ۲۷–۳۶)', personMonths: 20, laborMT: 2990, capexMT: 2000, opexMT: 1800, phaseTotalMT: 6790, cumulativeMT: 53420 },
  { phase: 'فاز ۵ (هفته ۳۷–۴۴)', personMonths: 16, laborMT: 2355, capexMT: 1000, opexMT: 1400, phaseTotalMT: 4755, cumulativeMT: 58175 },
  { phase: 'فاز ۶ (هفته ۴۵–۴۸)', personMonths: 8, laborMT: 1185, capexMT: 0, opexMT: 1000, phaseTotalMT: 2185, cumulativeMT: 60360 },
];

export const RACI_MATRIX = [
  { workstream: 'معماری مرجع ۷ لایه و قراردادهای داده F0', arch: 'R/A', data: 'C', ai: 'C', sec: 'C', cmd: 'I' },
  { workstream: 'پیاده‌سازی ۹ جریان Multi-INT و کلاستر کافکا', arch: 'A', data: 'R', ai: 'I', sec: 'C', cmd: 'I' },
  { workstream: 'گراف دانش زمان‌مند و حل هویت احتمالی (L2)', arch: 'A', data: 'R', ai: 'R', sec: 'I', cmd: 'I' },
  { workstream: 'موتور علّی SCM، آینه دشمن و کتابخانه ۳۳ الگو (L3)', arch: 'C', data: 'C', ai: 'R/A', sec: 'I', cmd: 'C' },
  { workstream: 'طراحی گزینه‌های اقدام، ۶ فیلتر MCDM و کنسول S-C2', arch: 'A', data: 'I', ai: 'R', sec: 'C', cmd: 'C' },
  { workstream: 'دوقلوی دیجیتال اقتصاد و بازی‌های MARL (L5–L6)', arch: 'C', data: 'C', ai: 'R/A', sec: 'I', cmd: 'I' },
  { workstream: 'فرماندهی موزائیکی ۱۴ سلولی و دکترین اجرایی (L7)', arch: 'A', data: 'I', ai: 'C', sec: 'R', cmd: 'A' },
  { workstream: 'معماری Zero Trust، تفکیک MLS و ایزولاسیون Air-Gap', arch: 'C', data: 'I', ai: 'I', sec: 'R/A', cmd: 'I' },
  { workstream: 'تأیید خطوط قرمز حقوقی، رزمایش‌ها و تحویل قطعی (G6)', arch: 'R', data: 'C', ai: 'C', sec: 'R', cmd: 'A' },
];

export const EXPANDED_RISK_REGISTER = [
  { code: 'RSK-01', category: 'داده‌ای', risk: 'محدودیت یا تأخیر دسترسی به داده‌های حساس مالی و بانکی', prob: 'بالا', impact: 'بالا', score: 16, mitigation: 'شروع فاز ۱ با جریان‌های باز و تجاری (OSINT/TRADEINT) و اتصال تدریجی منابع حفاظت‌شده با دیود نوری Data Diode' },
  { code: 'RSK-02', category: 'علمی–مدلی', risk: 'خطای برآورد مدل دوقلوی دیجیتال در شوک‌های غیرخطی اقتصاد', prob: 'متوسط', impact: 'بالا', score: 12, mitigation: 'تقلیل عامل‌های خرد با معادلات Mean-Field HJB، استفاده از بازه‌های پیش‌بینی هم‌نهشت و کالیبراسیون ماهانه MAPE زیر ۲۰٪' },
  { code: 'RSK-03', category: 'امنیتی', risk: 'نشت اطلاعات عملیاتی یا کشف الگوهای جابه‌جایی توسط رقیب', prob: 'پایین', impact: 'بحرانی', score: 15, mitigation: 'ایزولاسیون فیزیکی سطح ۴، دیود یک‌طرفه سخت‌افزاری و پایش لحظه‌ای ردپا در موتور مرتبه دوم M7-C' },
  { code: 'RSK-04', category: 'عملیاتی', risk: 'تغییر سریع دکترین راهبردی و تعارض بین اهداف ۱۴ سلول', prob: 'متوسط', impact: 'متوسط', score: 9, mitigation: 'جداسازی قواعد از کد هسته با موتور دکترین قابل نسخه‌گذاری و اثبات صوری حل تعارض با SMT/Z3' },
  { code: 'RSK-05', category: 'انسانی', risk: 'مقاومت کاربران یا پیچیدگی بیش از حد کنسول تصمیم فرماندهی', prob: 'متوسط', impact: 'بالا', score: 12, mitigation: 'طراحی مشارکتی با ۷ نقش کاربری، توضیح‌پذیری شفاف شواهد خام و آزمون اجباری کاربردپذیری SUS بالای ۸۰' },
  { code: 'RSK-06', category: 'سخت‌افزاری', risk: 'گلوگاه تأمین شتاب‌دهنده‌های GPU برای شبیه‌سازی صد میلیونی', prob: 'متوسط', impact: 'متوسط', score: 9, mitigation: 'طراحی هیبریدی پشتیبانی از CPU کلاسترهای موازی Ray + تقلیل Mean-Field به‌گونه‌ای که نیاز GPU به حداقل برسد' },
  { code: 'RSK-07', category: 'فنی–مسموم‌سازی', risk: 'حملات فریب و تزریق داده جعلی در جریان‌های OSINT/SOCMINT', prob: 'بالا', impact: 'متوسط', score: 12, mitigation: 'امتیازدهی اعتبار منبع و ممیزی متقابل چندمنبعی در لایه L1 و ضدجاسوسی M1-Counter' },
  { code: 'RSK-08', category: 'مالی–قراردادی', risk: 'افزایش نرخ ارزی اشتراک جریان‌های ماهواره‌ای و تجاری بین‌المللی', prob: 'متوسط', impact: 'متوسط', score: 9, mitigation: 'عقد قراردادهای چندساله با مکانیسم سقف افزایش، تنوع‌بخشی تأمین‌کنندگان و بهینه‌سازی نمونه‌گیری Active Inference' },
];

export const V_AND_V_TEST_SUITE = [
  { id: 'VV-01', phase: 'فاز ۱', scope: 'بزرگراه داده F0 و گردآوری L1', method: 'آزمون استرس مصنوعی و بازپخش ترافیک واقعی', targetMetric: 'پایداری ۱ میلیون پیام/ثانیه و تأخیر صدک ۹۹ زیر ۱۰۰ میلی‌ثانیه' },
  { id: 'VV-02', phase: 'فاز ۱–۲', scope: 'همجوشی گراف زمان‌مند و حل هویت L2', method: 'آزمون بر روی مجموعه داده برچسب‌دار شرکت‌های پوششی تاریخی', targetMetric: 'شاخص F1 بالای ۹۴٪ و جستجوی مسیر روی ۱۰ میلیون گره زیر ۱ ثانیه' },
  { id: 'VV-03', phase: 'فاز ۲', scope: 'استنتاج علّی KG-RAG و آینه دشمن L3', method: 'ممیزی کور (Blind Audit) فرضیه‌ها توسط ۳ تحلیلگر ارشد', targetMetric: 'صفر ادعای بدون سند ممیزی‌پذیر و بازیابی ردیابی ۱۰۰٪ شواهد' },
  { id: 'VV-04', phase: 'فاز ۳–۴', scope: 'سنتز COA و دوقلوی دیجیتال L4–L6', method: 'آزمون پس‌نگری (Backtesting) روی ۱۲ شوک تحریمی ۱۰ سال اخیر', targetMetric: 'خطای MAPE زیر ۲۰٪ در متغیرهای کلان و پوشش هم‌نهشت ۹۵٪' },
  { id: 'VV-05', phase: 'فاز ۵', scope: 'فرماندهی موزائیکی ۱۴ سلولی و دکترین L7', method: '۳ رزمایش تمام‌عیار دوطرفه (Wargame) با تزریق خطای از کارافتادن سلول', targetMetric: 'بازیابی توپولوژی زیر ۵ ثانیه و انسداد ۱۰۰٪ گزینه‌های ناقض خطوط قرمز' },
  { id: 'VV-06', phase: 'فاز ۶', scope: 'امنیت Zero Trust، Air-Gap و کاربردپذیری', method: 'آزمون نفوذ جعبه سیاه/سفید تیم سرخ + سنجش استاندارد SUS', targetMetric: 'صفر آسیب‌پذیری بحرانی/بالا و امتیاز کاربردپذیری SUS بالای ۸۰' },
];

export interface FinancialSummary {
  totalPersonMonths: number;
  totalLaborMT: number;
  weightedAvgMonthlyRateMT: number;
  totalCapexMT: number;
  totalAnnualOpexMT: number;
  total48WeekBudgetMT: number;
  tranchePercentSum: number;
  trancheAmountSumMT: number;
  threeYearTcoMT: number;
}

export const MODULE_CATEGORY_COSTS = [
  { category: 'فاز ۰ — بستر مشترک F0 و زیرساخت پایه', modulesCount: '۲ زیرسیستم F0', moduleCountNum: 0, personMonths: 8, laborShareMT: 1185, percentShare: 8.3, deliverable: 'بزرگراه کافکا، دفتر WORM، کوبرنتیز و mTLS' },
  { category: 'لایه L1 — گردآوری هوشمند چندمنبعی', modulesCount: '۱۲ ماژول (M1..)', moduleCountNum: 12, personMonths: 8, laborShareMT: 1210, percentShare: 8.4, deliverable: '۹ جریان Multi-INT، رادار تعیین و Active Inference' },
  { category: 'لایه L2 — همجوشی و گراف زمان‌مند', modulesCount: '۱۰ ماژول (M2..)', moduleCountNum: 10, personMonths: 8, laborShareMT: 1205, percentShare: 8.4, deliverable: 'حل هویت F1>۹۴٪، ۷ گراف Neo4j و ابرگراف TDA' },
  { category: 'لایه L3 — دانش علّی، الگوها و آینه دشمن', modulesCount: '۱۰ ماژول (M3..)', moduleCountNum: 10, personMonths: 16, laborShareMT: 2420, percentShare: 16.9, deliverable: 'KG-RAG، حساب Do، آینه ۴ سطحی و ۳۳ الگو' },
  { category: 'لایه L4 — پشتیبانی تصمیم و سنتز COA', modulesCount: '۹ ماژول (M4..)', moduleCountNum: 9, personMonths: 12, laborShareMT: 1810, percentShare: 12.6, deliverable: 'مولد COA، ۶ فیلتر MCDM، شاخص DSI و کنسول S-C2' },
  { category: 'لایه‌های L5–L6 — طرح‌ریزی و دوقلوی ۵ لایه', modulesCount: '۱۸ ماژول (۸+۱۰)', moduleCountNum: 18, personMonths: 20, laborShareMT: 2990, percentShare: 20.8, deliverable: 'پسنگر Info-Gap، دوقلوی ABM/HJB و بازی MARL' },
  { category: 'لایه L7 — فرماندهی موزائیکی و دکترین', modulesCount: '۱۰ ماژول (M7..)', moduleCountNum: 10, personMonths: 16, laborShareMT: 2355, percentShare: 16.4, deliverable: '۱۴ سلول C1–C14، وب کشتار و دکترین صوری Z3' },
  { category: 'فاز ۶ — سخت‌سازی Air-Gap و آزمون V&V', modulesCount: 'یکپارچه‌سازی کل', moduleCountNum: 0, personMonths: 8, laborShareMT: 1185, percentShare: 8.2, deliverable: 'دیود نوری، تیم سرخ، ۱۴ آزمون V&V و ۱۴۰ ساعت آموزش' },
];

export const FINANCIAL_SENSITIVITY_SCENARIOS = [
  { scenario: 'سناریوی بهینه (هم‌افزایی زیرساخت)', capexMT: 28000, laborMT: 13000, opexAnnualMT: 6800, year1BudgetMT: 47800, tco3YMT: 61400, paybackLabel: 'صیانتی < ۲ ماه', desc: 'بهره‌برداری از بخشی از رک/سرور موجود کارفرما و تیم SOC داخلی' },
  { scenario: 'سناریوی پایه مرجع (Base Case)', capexMT: 38000, laborMT: 14360, opexAnnualMT: 8000, year1BudgetMT: 60360, tco3YMT: 76360, paybackLabel: 'صیانتی ۲–۳ ماه', desc: 'تأمین کامل کلاستر GPU، دیودهای نوری و استقرار ۴۸ هفته‌ای Turnkey' },
  { scenario: 'سناریوی محتاطانه (+۱۵٪ حاشیه ریسک)', capexMT: 43700, laborMT: 16500, opexAnnualMT: 9200, year1BudgetMT: 69400, tco3YMT: 87800, paybackLabel: 'صیانتی ۳–۴ ماه', desc: 'لحاظ نوسان +۱۵٪ نرخ ارزی تجهیزات GPU/فیدها و توسعه دامنه سلول‌ها' },
];

export function computeFinancialSummary(): FinancialSummary {
  const totalPersonMonths = FINANCIAL_LABOR_RATES.reduce((s, r) => s + r.personMonths, 0);
  const totalLaborMT = FINANCIAL_LABOR_RATES.reduce((s, r) => s + r.totalMT, 0);
  const weightedAvgMonthlyRateMT = Math.round((totalLaborMT / totalPersonMonths) * 10) / 10;
  const totalCapexMT = CAPEX_HARDWARE_ITEMS.reduce((s, c) => s + c.totalMT, 0);
  const totalAnnualOpexMT = OPEX_ANNUAL_ITEMS.reduce((s, o) => s + o.annualMT, 0);
  const total48WeekBudgetMT = totalLaborMT + totalCapexMT + totalAnnualOpexMT;
  const tranchePercentSum = PAYMENT_TRANCHES.reduce((s, t) => s + t.percent, 0);
  const trancheAmountSumMT = PAYMENT_TRANCHES.reduce((s, t) => s + t.laborAndCapexShareMT, 0);
  const threeYearTcoMT = totalLaborMT + totalCapexMT + totalAnnualOpexMT * 3;

  return {
    totalPersonMonths,
    totalLaborMT,
    weightedAvgMonthlyRateMT,
    totalCapexMT,
    totalAnnualOpexMT,
    total48WeekBudgetMT,
    tranchePercentSum,
    trancheAmountSumMT,
    threeYearTcoMT,
  };
}

export interface RolePhaseAllocationItem {
  code: 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7';
  role: string;
  seniority: string;
  headcount: number;
  monthlyRateMT: number;
  phasePMs: [number, number, number, number, number, number, number];
  trackAPMs: number;
  totalPM: number;
  totalMT: number;
  responsibilityScope: string;
}

export const ROLE_PHASE_ALLOCATION: RolePhaseAllocationItem[] = [
  {
    code: 'R1',
    role: 'معمار ارشد سیستم و فرماندهی کلان',
    seniority: 'Principal · >۱۲ سال',
    headcount: 1,
    monthlyRateMT: 185,
    phasePMs: [1, 2, 2, 2, 2, 2, 1],
    trackAPMs: 6,
    totalPM: 12,
    totalMT: 2220,
    responsibilityScope: 'معماری مرجع DoDAF/C4، قراردادهای F0، راهبری دروازه‌های G0 تا G6',
  },
  {
    code: 'R2',
    role: 'مهندس ارشد جریان داده و گراف زمان‌مند',
    seniority: 'Staff/Senior · >۸ سال',
    headcount: 2,
    monthlyRateMT: 145,
    phasePMs: [2, 4, 4, 2, 4, 3, 1],
    trackAPMs: 10,
    totalPM: 20,
    totalMT: 2900,
    responsibilityScope: 'خطوط Kafka/Flink با توان ۱M/s، ۹ جریان L1، کلاستر Neo4j و ابرگراف TDA',
  },
  {
    code: 'R3',
    role: 'دانشمند ارشد AI، علیت و دوقلوی دیجیتال',
    seniority: 'PhD/Senior · >۸ سال',
    headcount: 2,
    monthlyRateMT: 165,
    phasePMs: [1, 4, 4, 3, 5, 3, 2],
    trackAPMs: 11,
    totalPM: 22,
    totalMT: 3630,
    responsibilityScope: 'KG-RAG، حساب علّی Do-Calculus، دوقلوی ABM/HJB و بازی‌های MARL',
  },
  {
    code: 'R4',
    role: 'مهندس ارشد سرویس‌ها، امنیت و دکترین',
    seniority: 'Senior · >۷ سال',
    headcount: 2,
    monthlyRateMT: 140,
    phasePMs: [2, 3, 3, 2, 4, 3, 1],
    trackAPMs: 9,
    totalPM: 18,
    totalMT: 2520,
    responsibilityScope: '۳۸ میکروسرویس FastAPI، شبکه mTLS/Zero-Trust، دکترین صوری Z3/OPA و دیود نوری',
  },
  {
    code: 'R5',
    role: 'مهندس مصورسازی و رابط کنسول تصمیم',
    seniority: 'Senior UI/Viz · >۶ سال',
    headcount: 1,
    monthlyRateMT: 120,
    phasePMs: [0, 1, 1, 2, 1, 2, 1],
    trackAPMs: 4,
    totalPM: 8,
    totalMT: 960,
    responsibilityScope: 'کاوشگر گراف COP، داشبورد جبهه پارتو S-C2 و اتاق جنگ ۱۴ سلولی M7-E',
  },
  {
    code: 'R6',
    role: 'تحلیلگر ارشد تحریم، حقوقی و اقتصادی',
    seniority: 'Lead Domain · >۸ سال',
    headcount: 2,
    monthlyRateMT: 135,
    phasePMs: [1, 1, 2, 1, 3, 1, 1],
    trackAPMs: 5,
    totalPM: 10,
    totalMT: 1350,
    responsibilityScope: 'کتابخانه ۳۳ الگوی فرار، جعبه ابزار حقوقی C7، وزن‌دهی ۶ فیلتر MCDM و ممیزی کور',
  },
  {
    code: 'R7',
    role: 'مهندس استقرار بومی و ایمن‌سازی Air-Gap',
    seniority: 'Staff DevSecOps · >۷ سال',
    headcount: 1,
    monthlyRateMT: 130,
    phasePMs: [1, 1, 0, 0, 1, 2, 1],
    trackAPMs: 3,
    totalPM: 6,
    totalMT: 780,
    responsibilityScope: 'کوبرنتیز آفلاین، کلاستر GPU/Ray، سخت‌سازی سطح ۴، مانیتورینگ SIEM و آموزش ۱۴۰ ساعته',
  },
];

export interface DetailedWbsTask {
  id: string;
  phaseId: number;
  gate: string;
  weekRange: string;
  titleFa: string;
  modulesCovered: string;
  roleBreakdown: Partial<Record<'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7', number>>;
  rolesSummary: string;
  personMonths: number;
  costMT: number;
  exitCriteria: string;
}

export const DETAILED_WBS_TASKS: DetailedWbsTask[] = [
  // فاز ۰ (۴ هفته · ۸ ن‌م · ۱,۱۸۵ م‌ت)
  {
    id: 'T0.1',
    phaseId: 0,
    gate: 'G0',
    weekRange: 'هـ ۱–۲',
    titleFa: 'تصویب معماری مرجع ۷ لایه و قوانین حاکمیت دکترین',
    modulesCovered: 'DoDAF / C4 / حاکمیت',
    roleBreakdown: { R1: 1, R6: 1 },
    rolesSummary: 'R1(۱) + R6(۱)',
    personMonths: 2,
    costMT: 320,
    exitCriteria: 'تأیید رسمی سند DoDAF 2.02 و نگاشت ۵ خط قرمز',
  },
  {
    id: 'T0.2',
    phaseId: 0,
    gate: 'G0',
    weekRange: 'هـ ۱–۳',
    titleFa: 'طراحی بزرگراه داده مشترک F0، توپیک‌های Kafka و دفتر WORM',
    modulesCovered: 'F0-Bus / F0-Ledger',
    roleBreakdown: { R2: 2 },
    rolesSummary: 'R2(۲)',
    personMonths: 2,
    costMT: 290,
    exitCriteria: 'اسکیمای Avro/Protobuf و ثبت بدون خطای Merkle Log',
  },
  {
    id: 'T0.3',
    phaseId: 0,
    gate: 'G0',
    weekRange: 'هـ ۲–۴',
    titleFa: 'پیاده‌سازی پشته اعتماد صفر، mTLS، کنترل ABAC و سرویس Vault',
    modulesCovered: 'F0-Sec / MLS پایه',
    roleBreakdown: { R4: 2 },
    rolesSummary: 'R4(۲)',
    personMonths: 2,
    costMT: 280,
    exitCriteria: 'گذر موفق تست ایزولاسیون دامنه‌های شبکه و صدور گواهی',
  },
  {
    id: 'T0.4',
    phaseId: 0,
    gate: 'G0',
    weekRange: 'هـ ۳–۴',
    titleFa: 'تجهیز کلاستر آزمایشی Air-Gap کوبرنتیز و محیط پایه مدل‌ها',
    modulesCovered: 'Harbor / Ray / K8s',
    roleBreakdown: { R3: 1, R7: 1 },
    rolesSummary: 'R3(۱) + R7(۱)',
    personMonths: 2,
    costMT: 295,
    exitCriteria: 'سلامت ۱۰۰٪ گره‌های پایه و آماده شدن رجیستری آفلاین',
  },
  // فاز ۱ (۸ هفته · ۱۶ ن‌م · ۲,۴۱۵ م‌ت)
  {
    id: 'T1.1',
    phaseId: 1,
    gate: 'G1',
    weekRange: 'هـ ۵–۸',
    titleFa: 'راه‌اندازی ۹ جریان Multi-INT و خط لوله پردازش Flink (L1)',
    modulesCovered: 'M1-B..M1-I',
    roleBreakdown: { R2: 2, R4: 1, R7: 1 },
    rolesSummary: 'R2(۲) + R4(۱) + R7(۱)',
    personMonths: 4,
    costMT: 560,
    exitCriteria: 'آزمون استرس بار ۱ میلیون پیام/ثانیه با تأخیر <۱۰۰ms',
  },
  {
    id: 'T1.2',
    phaseId: 1,
    gate: 'G1',
    weekRange: 'هـ ۵–۸',
    titleFa: 'پیاده‌سازی موتور Active Inference، امتیاز VOI و رادار تعیین OFAC',
    modulesCovered: 'M1-A / M1-Counter / VOI',
    roleBreakdown: { R1: 1, R3: 2, R6: 1 },
    rolesSummary: 'R1(۱) + R3(۲) + R6(۱)',
    personMonths: 4,
    costMT: 650,
    exitCriteria: 'هشدار تعیین زیر ۶۰ ثانیه و بهبود ۴.۲x نسبت سیگنال',
  },
  {
    id: 'T1.3',
    phaseId: 1,
    gate: 'G1',
    weekRange: 'هـ ۹–۱۲',
    titleFa: 'توسعه موتور حل هویت GNN، کشف UBO و ۷ گراف زمان‌مند Neo4j',
    modulesCovered: 'M2-A..M2-F (L2)',
    roleBreakdown: { R2: 2, R3: 2 },
    rolesSummary: 'R2(۲) + R3(۲)',
    personMonths: 4,
    costMT: 620,
    exitCriteria: 'امتیاز F1 بالای ۹۴٪ روی شرکت‌های پوششی تاریخی',
  },
  {
    id: 'T1.4',
    phaseId: 1,
    gate: 'G1',
    weekRange: 'هـ ۹–۱۲',
    titleFa: 'استخراج فراگراف Betti-1/TDA و کاوشگر تصویر مشترک (COP UI)',
    modulesCovered: 'M2-G..M2-J / UI پایه',
    roleBreakdown: { R1: 1, R4: 2, R5: 1 },
    rolesSummary: 'R1(۱) + R4(۲) + R5(۱)',
    personMonths: 4,
    costMT: 585,
    exitCriteria: 'تحویل کاوشگر زنده گراف با پاسخ کوئری زیر ۱ ثانیه',
  },
  // فاز ۲ (۸ هفته · ۱۶ ن‌م · ۲,۴۲۰ م‌ت)
  {
    id: 'T2.1',
    phaseId: 2,
    gate: 'G2',
    weekRange: 'هـ ۱۳–۱۶',
    titleFa: 'موتور کشف علّی SCM، حساب Do-Calculus و فرضیه ساز KG-RAG',
    modulesCovered: 'M3-A..M3-D',
    roleBreakdown: { R1: 1, R2: 2, R3: 2 },
    rolesSummary: 'R1(۱) + R2(۲) + R3(۲)',
    personMonths: 5,
    costMT: 805,
    exitCriteria: 'صفر ادعای بدون سند ممیزی‌پذیر در ممیزی کور',
  },
  {
    id: 'T2.2',
    phaseId: 2,
    gate: 'G2',
    weekRange: 'هـ ۱۵–۱۹',
    titleFa: 'مدل آینه ۴ سطحی دشمن و نقشه ۱۲ نقطه مداخله مدیریت ردپا',
    modulesCovered: 'M3-E / M3-G',
    roleBreakdown: { R3: 2, R4: 1, R6: 1 },
    rolesSummary: 'R3(۲) + R4(۱) + R6(۱)',
    personMonths: 4,
    costMT: 605,
    exitCriteria: 'تطبیق ۹۰٪ بر بازسازی ۳ پرونده تحریمی گذشته',
  },
  {
    id: 'T2.3',
    phaseId: 2,
    gate: 'G2',
    weekRange: 'هـ ۱۶–۲۰',
    titleFa: 'کدگذاری کتابخانه ۳۳ الگوی زنده مقابله و استخراج زیرگراف برخط',
    modulesCovered: 'M3-F / P-01..P-33',
    roleBreakdown: { R2: 2, R4: 1, R6: 1 },
    rolesSummary: 'R2(۲) + R4(۱) + R6(۱)',
    personMonths: 4,
    costMT: 565,
    exitCriteria: 'ثبت کامل ۳۳ الگو با نرخ موفقیت زنده و رصد کارایی',
  },
  {
    id: 'T2.4',
    phaseId: 2,
    gate: 'G2',
    weekRange: 'هـ ۱۷–۲۰',
    titleFa: 'سنجش آنتروپی دانش، زنجیره شواهد خام و داشبورد تحلیلی L3',
    modulesCovered: 'M3-H..M3-J',
    roleBreakdown: { R1: 1, R4: 1, R5: 1 },
    rolesSummary: 'R1(۱) + R4(۱) + R5(۱)',
    personMonths: 3,
    costMT: 445,
    exitCriteria: 'تأیید تحلیلگران L3 روی ردیابی ۱۰۰٪ شواهد خام',
  },
  // فاز ۳ (۶ هفته · ۱۲ ن‌م · ۱,۸۱۰ م‌ت)
  {
    id: 'T3.1',
    phaseId: 3,
    gate: 'G3',
    weekRange: 'هـ ۲۱–۲۳',
    titleFa: 'تجزیه سلسله‌مراتبی هدف فرمانده و مولد خودکار COA (S-Counter)',
    modulesCovered: 'M4-A / M5',
    roleBreakdown: { R1: 1, R3: 2, R6: 1 },
    rolesSummary: 'R1(۱) + R3(۲) + R6(۱)',
    personMonths: 4,
    costMT: 650,
    exitCriteria: 'تولید ۵ تا ۱۵ بسته اقدام چنددامنه‌ای زیر ۵ دقیقه',
  },
  {
    id: 'T3.2',
    phaseId: 3,
    gate: 'G3',
    weekRange: 'هـ ۲۱–۲۴',
    titleFa: 'موتور ۶ فیلتر تطبیقی TOPSIS/PROMETHEE و محاسبه‌گر DSI',
    modulesCovered: 'M4-B / M4-C',
    roleBreakdown: { R2: 1, R3: 1, R4: 1 },
    rolesSummary: 'R2(۱) + R3(۱) + R4(۱)',
    personMonths: 3,
    costMT: 450,
    exitCriteria: 'رتبه‌بندی بلادرنگ پارتو زیر ۲ ثانیه با وزن‌پذیری تطبیقی',
  },
  {
    id: 'T3.3',
    phaseId: 3,
    gate: 'G3',
    weekRange: 'هـ ۲۳–۲۵',
    titleFa: 'موتور توضیح‌پذیری هم‌نهشت SHAP، تحلیل تداخل و سنتز Plan B',
    modulesCovered: 'M4-D / M4-E / M4-F',
    roleBreakdown: { R2: 1, R4: 1, R5: 1 },
    rolesSummary: 'R2(۱) + R4(۱) + R5(۱)',
    personMonths: 3,
    costMT: 405,
    exitCriteria: 'پوشش تضمین‌شده ۹۵٪ بازه اطمینان هم‌نهشت و طرح جایگزین',
  },
  {
    id: 'T3.4',
    phaseId: 3,
    gate: 'G3',
    weekRange: 'هـ ۲۴–۲۶',
    titleFa: 'کنسول تعاملی تصمیم S-C2 و دروازه امضای رمزنگاری‌شده HITL',
    modulesCovered: 'M7 / M4-G',
    roleBreakdown: { R1: 1, R5: 1 },
    rolesSummary: 'R1(۱) + R5(۱)',
    personMonths: 2,
    costMT: 305,
    exitCriteria: 'قبولی تست کاربردپذیری فرماندهان با پاسخ رابط <۱ ثانیه',
  },
  // فاز ۴ (۱۰ هفته · ۲۰ ن‌م · ۲,۹۹۰ م‌ت)
  {
    id: 'T4.1',
    phaseId: 4,
    gate: 'G4',
    weekRange: 'هـ ۲۷–۳۱',
    titleFa: 'موتور سناریوسازی ۵۰۰ آینده متلاطم، پسنگر ۳ ساله و PRIM/Info-Gap',
    modulesCovered: 'M3 / M5-A..M5-G',
    roleBreakdown: { R1: 1, R2: 1, R3: 1, R6: 2 },
    rolesSummary: 'R1(۱)+R2(۱)+R3(۱)+R6(۲)',
    personMonths: 5,
    costMT: 765,
    exitCriteria: 'تولید ۵۰۰ سناریو + کشف آستانه شکست زیر ۳ دقیقه',
  },
  {
    id: 'T4.2',
    phaseId: 4,
    gate: 'G4',
    weekRange: 'هـ ۲۸–۳۳',
    titleFa: 'توسعه دوقلوی ۵ لایه اقتصاد (ABM صد میلیونی، SD، GNN و حل‌گر HJB)',
    modulesCovered: 'M6-A / M6-D / M6-F..H',
    roleBreakdown: { R2: 2, R3: 2, R4: 1 },
    rolesSummary: 'R2(۲) + R3(۲) + R4(۱)',
    personMonths: 5,
    costMT: 760,
    exitCriteria: 'اجرای نبرد اقتصادی پیش از وقوع در کمتر از ۱۰ دقیقه',
  },
  {
    id: 'T4.3',
    phaseId: 4,
    gate: 'G4',
    weekRange: 'هـ ۳۰–۳۵',
    titleFa: 'موتور بازی چندعاملی ۴ جناحه MARL Self-Play و تحلیل ضدواقع SCM',
    modulesCovered: 'M6-B / M6-C / M6-E / M6-I..J',
    roleBreakdown: { R1: 1, R3: 2, R4: 2 },
    rolesSummary: 'R1(۱) + R3(۲) + R4(۲)',
    personMonths: 5,
    costMT: 795,
    exitCriteria: 'پس‌نگری ۱۲ شوک ۱۰ ساله با خطای میانگین MAPE زیر ۲۰٪',
  },
  {
    id: 'T4.4',
    phaseId: 4,
    gate: 'G4',
    weekRange: 'هـ ۳۲–۳۶',
    titleFa: 'همگام‌ساز بلادرنگ L2–L6، استقرار خوشه GPU/Ray و داشبورد سناریوها',
    modulesCovered: 'Twin-Sync / Ray Cluster',
    roleBreakdown: { R2: 1, R4: 1, R5: 1, R6: 1, R7: 1 },
    rolesSummary: 'R2(۱)+R4(۱)+R5(۱)+R6(۱)+R7(۱)',
    personMonths: 5,
    costMT: 670,
    exitCriteria: 'پایداری محاسباتی کلاستر شبیه‌سازی در اجرای موازی',
  },
  // فاز ۵ (۸ هفته · ۱۶ ن‌م · ۲,۳۵۵ م‌ت)
  {
    id: 'T5.1',
    phaseId: 5,
    gate: 'G5',
    weekRange: 'هـ ۳۷–۴۰',
    titleFa: 'موتور فرماندهی موزائیکی ۱۴ سلول (C1–C14) و وب کشتار سه‌گانه',
    modulesCovered: 'M7-A / M7-D',
    roleBreakdown: { R1: 1, R2: 2, R4: 1 },
    rolesSummary: 'R1(۱) + R2(۲) + R4(۱)',
    personMonths: 4,
    costMT: 615,
    exitCriteria: 'همگام‌سازی زیر ۳۰ ثانیه و خودترمیمی قطع سلول زیر ۵ ثانیه',
  },
  {
    id: 'T5.2',
    phaseId: 5,
    gate: 'G5',
    weekRange: 'هـ ۳۷–۴۱',
    titleFa: 'موتور دکترین اجرایی کدپایه OPA و اثبات‌گر صوری ۵ خط قرمز با Z3',
    modulesCovered: 'M7-B / Doctrine Engine',
    roleBreakdown: { R1: 1, R3: 2, R6: 1 },
    rolesSummary: 'R1(۱) + R3(۲) + R6(۱)',
    personMonths: 4,
    costMT: 650,
    exitCriteria: 'انسداد ۱۰۰٪ گزینه‌های ناقض خطوط قرمز در کمتر از ۵۰ms',
  },
  {
    id: 'T5.3',
    phaseId: 5,
    gate: 'G5',
    weekRange: 'هـ ۳۹–۴۳',
    titleFa: 'سایبرنتیک مرتبه دوم، موتور سلول سرخ M9 و ابزار اختصاصی سلول‌ها',
    modulesCovered: 'M9 / M7-C / M7-G..I',
    roleBreakdown: { R2: 1, R3: 1, R4: 2 },
    rolesSummary: 'R2(۱) + R3(۱) + R4(۲)',
    personMonths: 4,
    costMT: 590,
    exitCriteria: 'تولید اقدام متقابل ردپا زیر ۱۰ ثانیه و ثبت تغییرناپذیر عملیات',
  },
  {
    id: 'T5.4',
    phaseId: 5,
    gate: 'G5',
    weekRange: 'هـ ۴۱–۴۴',
    titleFa: 'اتاق جنگ فرماندهی War Room، نردبان تشدید و اجرای ۳ رزمایش جامع',
    modulesCovered: 'M7-E / M7-F / Wargames',
    roleBreakdown: { R5: 2, R7: 2 },
    rolesSummary: 'R5(۲) + R7(۲)',
    personMonths: 4,
    costMT: 500,
    exitCriteria: 'موفقیت کامل ۳ رزمایش Red/Blue/White تحت خطای تزریق‌شده',
  },
  // فاز ۶ (۴ هفته · ۸ ن‌م · ۱,۱۸۵ م‌ت)
  {
    id: 'T6.1',
    phaseId: 6,
    gate: 'G6',
    weekRange: 'هـ ۴۵–۴۶',
    titleFa: 'سخت‌سازی Air-Gap سطح ۴، پیکربندی دیودهای نوری، HSM و پسا‌کوانتومی',
    modulesCovered: 'CDS / HSM / PQC',
    roleBreakdown: { R1: 1, R4: 1 },
    rolesSummary: 'R1(۱) + R4(۱)',
    personMonths: 2,
    costMT: 325,
    exitCriteria: 'تأیید ایزولاسیون سخت‌افزاری و گواهی رمزنگاری ML-KEM/DSA',
  },
  {
    id: 'T6.2',
    phaseId: 6,
    gate: 'G6',
    weekRange: 'هـ ۴۵–۴۷',
    titleFa: 'اجرای جامع ۶ بسته آزمون V&V و رفع یافته‌های آزمون نفوذ تیم سرخ',
    modulesCovered: 'VV-01..VV-06 / Red-Team',
    roleBreakdown: { R2: 1, R3: 1 },
    rolesSummary: 'R2(۱) + R3(۱)',
    personMonths: 2,
    costMT: 310,
    exitCriteria: 'گزارش صفر آسیب‌پذیری بحرانی/بالا و آپتایم ۹۹.۹٪',
  },
  {
    id: 'T6.3',
    phaseId: 6,
    gate: 'G6',
    weekRange: 'هـ ۴۶–۴۸',
    titleFa: 'تنظیم نهایی SIEM/UEBA، ممیزی دانایی صفر ZKP و ارزیابی SUS',
    modulesCovered: 'SIEM / ZKP / SUS Audit',
    roleBreakdown: { R3: 1, R5: 1 },
    rolesSummary: 'R3(۱) + R5(۱)',
    personMonths: 2,
    costMT: 285,
    exitCriteria: 'کسب امتیاز کاربردپذیری SUS بالای ۸۰ و اثبات محرمانه انطباق',
  },
  {
    id: 'T6.4',
    phaseId: 6,
    gate: 'G6',
    weekRange: 'هـ ۴۷–۴۸',
    titleFa: 'اجرای ۱۴۰ ساعت آموزش ۷ نقش، انتقال مخازن کد و امضای تحویل G6',
    modulesCovered: 'Training / Git Escrow',
    roleBreakdown: { R6: 1, R7: 1 },
    rolesSummary: 'R6(۱) + R7(۱)',
    personMonths: 2,
    costMT: 265,
    exitCriteria: 'تحویل کامل Git/Helm/مدل‌ها و امضای صورت‌جلسه قطعی',
  },
];

export interface QuarterlyCashFlowItem {
  period: string;
  phasesCovered: string;
  laborOutMT: number;
  capexOutMT: number;
  opexOutMT: number;
  totalOutflowMT: number;
  trancheInflowMT: number;
  cumOutflowMT: number;
  cumInflowMT: number;
  capabilityUnlocked: string;
}

export const CASH_FLOW_QUARTERLY: QuarterlyCashFlowItem[] = [
  {
    period: 'سه‌ماهه اول (هفته ۱–۱۲)',
    phasesCovered: 'فاز ۰ و ۱ (G0+G1)',
    laborOutMT: 3600,
    capexOutMT: 26500,
    opexOutMT: 1600,
    totalOutflowMT: 31700,
    trancheInflowMT: 21126,
    cumOutflowMT: 31700,
    cumInflowMT: 21126,
    capabilityUnlocked: 'بستر F0 + ۹ جریان L1 + ۷ گراف Neo4j + رادار تعیین OFAC زیر ۶۰ ثانیه',
  },
  {
    period: 'سه‌ماهه دوم (هفته ۱۳–۲۶)',
    phasesCovered: 'فاز ۲ و ۳ (G2+G3)',
    laborOutMT: 4230,
    capexOutMT: 8500,
    opexOutMT: 2200,
    totalOutflowMT: 14930,
    trancheInflowMT: 18108,
    cumOutflowMT: 46630,
    cumInflowMT: 39234,
    capabilityUnlocked: 'استنتاج علّی KG-RAG + ۳۳ الگو + آینه دشمن + کنسول S-C2 و ۶ فیلتر MCDM',
  },
  {
    period: 'سه‌ماهه سوم (هفته ۲۷–۳۶)',
    phasesCovered: 'فاز ۴ (G4)',
    laborOutMT: 2990,
    capexOutMT: 2000,
    opexOutMT: 1800,
    totalOutflowMT: 6790,
    trancheInflowMT: 9054,
    cumOutflowMT: 53420,
    cumInflowMT: 48288,
    capabilityUnlocked: 'سناریوسازی DMDU + دوقلوی ۵ لایه اقتصاد + بازی ۴ جناحه MARL (MAPE<۲۰٪)',
  },
  {
    period: 'سه‌ماهه چهارم (هفته ۳۷–۴۸)',
    phasesCovered: 'فاز ۵ و ۶ (G5+G6)',
    laborOutMT: 3540,
    capexOutMT: 1000,
    opexOutMT: 2400,
    totalOutflowMT: 6940,
    trancheInflowMT: 12072,
    cumOutflowMT: 60360,
    cumInflowMT: 60360,
    capabilityUnlocked: 'فرماندهی ۱۴ سلولی Mosaic C2 + دکترین Z3 + Air-Gap سطح ۴ + انتقال کامل IP',
  },
  {
    period: 'سال دوم بهره‌برداری (۱۲ ماه)',
    phasesCovered: 'پایداری و کالیبراسیون',
    laborOutMT: 0,
    capexOutMT: 0,
    opexOutMT: 8000,
    totalOutflowMT: 8000,
    trancheInflowMT: 8000,
    cumOutflowMT: 68360,
    cumInflowMT: 68360,
    capabilityUnlocked: 'تداوم فیدهای AIS/SAR + آزمون نفوذ فصلی + بازآموزش ماهانه MARL و SLA ۹۹.۹٪',
  },
  {
    period: 'سال سوم بهره‌برداری (۱۲ ماه)',
    phasesCovered: 'توسعه و پایداری',
    laborOutMT: 0,
    capexOutMT: 0,
    opexOutMT: 8000,
    totalOutflowMT: 8000,
    trancheInflowMT: 8000,
    cumOutflowMT: 76360,
    cumInflowMT: 76360,
    capabilityUnlocked: 'بومی‌سازی کامل اپراتوری + تکثیر بین‌نهادی بدون لایسنس و تکمیل چرخه ۳ ساله TCO',
  },
];

export const INVESTOR_UNIT_ECONOMICS = [
  {
    metric: 'هزینه هر ماژول تخصصی (Track A نرم‌افزار)',
    value: '۱۷۳.۹ م‌ت / ماژول',
    formula: '۱۲,۰۰۰ م‌ت ÷ ۶۹ ماژول',
    benchmarkNote: 'شامل طراحی، کدنویسی، تست واحد و مستندسازی کامل ۶۹ میکروسرویس',
  },
  {
    metric: 'هزینه پوشش هر نیازمندی ممیزی‌پذیر',
    value: '۱۳۳.۳ م‌ت / نیازمندی',
    formula: '۱۲,۰۰۰ م‌ت ÷ ۹۰ نیازمندی (IR+OR)',
    benchmarkNote: 'هر نیازمندی دارای سنجه قبولی مشخص در ۶ بسته آزمون V&V است',
  },
  {
    metric: 'نرخ میانگین موزون تیم کلان (Turnkey)',
    value: '۱۴۹.۶ م‌ت / نفر–ماه',
    formula: '۱۴,۳۶۰ م‌ت ÷ ۹۶ نفر–ماه',
    benchmarkNote: 'میانگین ۷ نقش نخبه (۱۲۰ تا ۱۸۵ م‌ت)؛ ۳۵٪ ارزان‌تر از پیمانکار تجاری',
  },
  {
    metric: 'هزینه جاری نگهداری ماهانه پس از استقرار',
    value: '۶۶۶.۷ م‌ت / ماه',
    formula: '۸,۰۰۰ م‌ت OPEX ÷ ۱۲ ماه',
    benchmarkNote: 'فیدهای جهانی AIS/SAR، تیم سرخ SOC، کالیبراسیون دوقلو و SLA ۲۴×۷',
  },
  {
    metric: 'صرفه‌جویی مستقیم در برابر نمونه خارجی مشابه',
    value: '۳۸ تا ۶۸ میلیارد تومان',
    formula: '(۵۰–۸۰ م‌ت خارجی) − ۱۲ م‌ت',
    benchmarkNote: 'همراه با ۳۲ تا ۵۸ هفته سرعت بالاتر و صفر بودن ریسک تحریم لایسنس',
  },
  {
    metric: 'هزینه نهایی تکثیر در سازمان‌های همکار',
    value: 'زیر ۱۵٪ قرارداد اول',
    formula: 'بدون کارمزد لایسنس تکرارشونده',
    benchmarkNote: 'به‌دلیل تملک ۱۰۰٪ سورس‌کد و وزن مدل‌ها در اختیار کارفرمای اصلی',
  },
];

export const INVESTOR_ROI_CASES = [
  {
    title: '۱. صیانت از شریان‌های انرژی و محموله‌های صادراتی',
    quantifiedImpact: 'جبران > ۳۰x بسته نرم‌افزاری / ۶x طرح کلان',
    mechanism: 'هشدار پیش‌دستانه ۳۰ روزه رادار M1-A و شناسایی کشتی‌های تاریک پیش از اعمال تحریم یا توقیف محموله، امکان جابه‌جایی امن بار، تغییر کارگزار و صیانت از دارایی‌های در خطر را فراهم می‌کند.',
  },
  {
    title: '۲. حذف آزمون‌وخطای پرهزینه سیاست‌گذاری در اقتصاد واقعی',
    quantifiedImpact: 'کاهش ریسک تصمیمات غیرقابل بازگشت < ۱۰ دقیقه',
    mechanism: 'آزمون پیش‌دستانه هر بسته ارزی، بانکی، تهاتری یا تعرفه‌ای در دوقلوی ۵ لایه L6 (با خطای MAPE زیر ۲۰٪) جلوی تحمیل شوک‌های پیش‌بینی‌نشده به بودجه و معیشت ملی را می‌گیرد.',
  },
  {
    title: '۳. خلق دارایی فکری و سخت‌افزاری ۱۰۰٪ حاکمیتی',
    quantifiedImpact: 'ارزش جایگزینی ۵۰–۸۰ م‌ت + مالکیت کلاستر GPU',
    mechanism: 'تمام ۶۹ ماژول، مخازن Git، وزن‌های مدل‌ها و کلاستر ۳۸ میلیاردی GPU/Air-Gap به تملک انحصاری کارفرما درمی‌آید و هیچ هزینه لایسنس دلاری یا قفل‌شدگی به پیمانکار وجود ندارد.',
  },
  {
    title: '۴. برتری ۶ تا ۱۴ برابری سرعت چرخه OODA و تاب‌آوری سیستمی',
    quantifiedImpact: 'از ۳–۶ هفته هماهنگی دستی به < ۵ دقیقه',
    mechanism: 'هماهنگی خودکار ۱۴ سلول Mosaic C2 با بازیابی ۵ ثانیه‌ای و اعمال قطعی ۵ خط قرمز Z3، ظرفیت واکنش ترکیبی ائتلاف تحریمی را خنثی و هزینه تداوم عملیات را به‌شدت کاهش می‌دهد.',
  },
];

export interface ContractualSafeguardItem {
  clause: string;
  mechanism: string;
  guaranteeOrPenalty: string;
  investorBenefit: string;
}

export const CONTRACTUAL_SAFEGUARDS: ContractualSafeguardItem[] = [
  {
    clause: '۱. ضمانت‌نامه بانکی پیش‌پرداخت',
    mechanism: 'ارائه ضمانت‌نامه معتبر بانکی معادل ۱۰۰٪ مبلغ قسط اول پیش از واریز',
    guaranteeOrPenalty: '۹۰۵ تا ۱,۸۱۰ م‌ت (نرم‌افزاری) / ۹,۰۵۴ م‌ت (کلان)',
    investorBenefit: 'صفر شدن ریسک نقدینگی کارفرما پیش از تجهیز کارگاه و شروع کدنویسی',
  },
  {
    clause: '۲. ضمانت‌نامه حسن انجام کار و دوره تضمین',
    mechanism: 'نگهداری ۱۰٪ مبلغ کل به‌مدت ۶ ماه پس از تحویل قطعی G6 و آزمون SUS',
    guaranteeOrPenalty: '۳۰۰ تا ۱,۲۰۰ م‌ت (نرم‌افزار) / ۶,۰۳۶ م‌ت (کلان)',
    investorBenefit: 'تضمین پایداری عملیاتی، رفع رایگان باگ‌ها و کالیبراسیون ۶ ماهه پس از استقرار',
  },
  {
    clause: '۳. حق توقف یا خروج بدون جریمه (Stop/Go Off-Ramps)',
    mechanism: 'اختیار کارفرما برای توقف قرارداد در پایان گیت‌های G1، G2 یا G3 بدون وجه التزام',
    guaranteeOrPenalty: 'تحویل قطعی تمام خروجی‌های انجام‌شده تا پایان گیت',
    investorBenefit: 'اجتناب از تعهد یک‌باره ۶۰ میلیاردی و تایید ارزش واقعی از هفته ۱۲ (گیت G1)',
  },
  {
    clause: '۴. امانت‌سپاری هفتگی سورس‌کد (Air-Gap Git Escrow)',
    mechanism: 'آینه‌سازی هفتگی مخازن Git، Helm Charts و چک‌پوینت وزن مدل‌ها روی سرور امن کارفرما',
    guaranteeOrPenalty: 'الزام قراردادی پیش از تایید هر صورت‌وضعیت پرداخت',
    investorBenefit: 'تداوم اجرای پروژه تحت هر شرایطی و جلوگیری کامل از انحصار پیمانکار',
  },
  {
    clause: '۵. جرایم و جبران توافق‌نامه سطح خدمت (SLA Remedies)',
    mechanism: 'کسر پلکانی در صورت افت آپتایم زیر ۹۹.۹٪، تأخیر >۱۵ روز یا تخطی MAPE >۲۰٪',
    guaranteeOrPenalty: '۰.۲۵٪ جریمه هفتگی تا سقف ۵٪ + مهندسی رایگان رفع انحراف',
    investorBenefit: 'انطباق مستقیم منافع مالی تیم مهندسی با معیارهای کمی قبولی V&V',
  },
  {
    clause: '۶. انتقال قطعی و انحصاری مالکیت فکری (Full IP Transfer)',
    mechanism: 'واگذاری کامل حقوق مادی و معنوی ۶۹ ماژول، ۳۳ الگوی مقابله و اسکیماهای F0',
    guaranteeOrPenalty: 'بدون حق تکرار لایسنس (Zero Royalty / Zero Lock-in)',
    investorBenefit: 'امکان توسعه توسط تیم داخلی کارفرما و استقرار در نهادهای همکار با هزینه ناچیز',
  },
];

export interface RoleHrCostBreakdownItem {
  code: 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7';
  role: string;
  headcount: number;
  totalPM: number;
  netSalaryMT: number;
  employeeAndSuppInsMT: number;
  payrollTaxMT: number;
  grossSalaryMT: number;
  employerInsuranceMT: number;
  directLaborMT: number;
  adminOverheadMT: number;
  monthlyRateMT: number;
  totalMT: number;
}

export const ROLE_HR_COST_BREAKDOWN: RoleHrCostBreakdownItem[] = [
  {
    code: 'R1',
    role: 'معمار ارشد سیستم و فرماندهی کلان',
    headcount: 1,
    totalPM: 12,
    netSalaryMT: 104,
    employeeAndSuppInsMT: 6,
    payrollTaxMT: 22,
    grossSalaryMT: 132,
    employerInsuranceMT: 21,
    directLaborMT: 153,
    adminOverheadMT: 32,
    monthlyRateMT: 185,
    totalMT: 2220,
  },
  {
    code: 'R2',
    role: 'مهندس ارشد جریان داده و گراف زمان‌مند',
    headcount: 2,
    totalPM: 20,
    netSalaryMT: 82,
    employeeAndSuppInsMT: 5,
    payrollTaxMT: 16,
    grossSalaryMT: 103,
    employerInsuranceMT: 17,
    directLaborMT: 120,
    adminOverheadMT: 25,
    monthlyRateMT: 145,
    totalMT: 2900,
  },
  {
    code: 'R3',
    role: 'دانشمند ارشد AI، علیت و دوقلوی دیجیتال',
    headcount: 2,
    totalPM: 22,
    netSalaryMT: 93,
    employeeAndSuppInsMT: 6,
    payrollTaxMT: 19,
    grossSalaryMT: 118,
    employerInsuranceMT: 19,
    directLaborMT: 137,
    adminOverheadMT: 28,
    monthlyRateMT: 165,
    totalMT: 3630,
  },
  {
    code: 'R4',
    role: 'مهندس ارشد سرویس‌ها، امنیت و دکترین',
    headcount: 2,
    totalPM: 18,
    netSalaryMT: 79,
    employeeAndSuppInsMT: 5,
    payrollTaxMT: 15,
    grossSalaryMT: 99,
    employerInsuranceMT: 16,
    directLaborMT: 115,
    adminOverheadMT: 25,
    monthlyRateMT: 140,
    totalMT: 2520,
  },
  {
    code: 'R5',
    role: 'مهندس مصورسازی و رابط کنسول تصمیم',
    headcount: 1,
    totalPM: 8,
    netSalaryMT: 68,
    employeeAndSuppInsMT: 4,
    payrollTaxMT: 12,
    grossSalaryMT: 84,
    employerInsuranceMT: 14,
    directLaborMT: 98,
    adminOverheadMT: 22,
    monthlyRateMT: 120,
    totalMT: 960,
  },
  {
    code: 'R6',
    role: 'تحلیلگر ارشد تحریم، حقوقی و اقتصادی',
    headcount: 2,
    totalPM: 10,
    netSalaryMT: 76,
    employeeAndSuppInsMT: 5,
    payrollTaxMT: 14,
    grossSalaryMT: 95,
    employerInsuranceMT: 16,
    directLaborMT: 111,
    adminOverheadMT: 24,
    monthlyRateMT: 135,
    totalMT: 1350,
  },
  {
    code: 'R7',
    role: 'مهندس استقرار بومی و ایمن‌سازی Air-Gap',
    headcount: 1,
    totalPM: 6,
    netSalaryMT: 73,
    employeeAndSuppInsMT: 5,
    payrollTaxMT: 13,
    grossSalaryMT: 91,
    employerInsuranceMT: 15,
    directLaborMT: 106,
    adminOverheadMT: 24,
    monthlyRateMT: 130,
    totalMT: 780,
  },
];

export interface AdminOverheadItem {
  code: string;
  glAccountCode: string;
  costType: 'سربار کارگاه و عملیات' | 'ذخیره قانونی پرسنل' | 'سربار اداری و حاکمیت';
  category: string;
  perPmMT: number;
  monthlyEquivMT: number;
  total48WeekMT: number;
  shareOfOverheadPct: number;
  shareOfLaborPct: number;
  allocationBasis: string;
  details: string;
}

export const ADMIN_OVERHEAD_BREAKDOWN: AdminOverheadItem[] = [
  {
    code: 'ADM-01',
    glAccountCode: '6101-SCIF',
    costType: 'سربار کارگاه و عملیات',
    category: 'فضای کار امن ایزوله (SCIF)، تأسیسات و شبکه داخلی',
    perPmMT: 6.67,
    monthlyEquivMT: 53.33,
    total48WeekMT: 640,
    shareOfOverheadPct: 25.5,
    shareOfLaborPct: 4.5,
    allocationBasis: 'تخصیص بر مبنای مساحت حفاظت‌شده و ساعت استقرار کارگاه',
    details: 'اجاره و ایمن‌سازی فیزیکی دفتر مهندسی، اتاق جلسات حفاظت‌شده، برق اضطراری و زیرساخت آزمایشگاه',
  },
  {
    code: 'ADM-02',
    glAccountCode: '6102-DEV',
    costType: 'سربار کارگاه و عملیات',
    category: 'استهلاک ایستگاه‌های کاری امن، لپ‌تاپ و ابزار DevSecOps',
    perPmMT: 6.04,
    monthlyEquivMT: 48.33,
    total48WeekMT: 580,
    shareOfOverheadPct: 23.1,
    shareOfLaborPct: 4.0,
    allocationBasis: 'استهلاک ۳۶ماهه ۱۱ کیت مهندسی + مجوز CI آفلاین',
    details: '۱۱ ایستگاه کاری رمزنگاری‌شده، نمایشگرهای کنسول، توکن سخت‌افزاری احراز هویت و محیط CI آفلاین',
  },
  {
    code: 'ADM-03',
    glAccountCode: '5204-ACCR',
    costType: 'ذخیره قانونی پرسنل',
    category: 'ذخیره قانونی سنوات، عیدی و تعهدات پایان دوره گیت‌ها',
    perPmMT: 6.46,
    monthlyEquivMT: 51.67,
    total48WeekMT: 620,
    shareOfOverheadPct: 24.7,
    shareOfLaborPct: 4.3,
    allocationBasis: '۱/۱۲ عیدی و سنوات ماده ۲۴ قانون کار (۶.۱٪ ناخالص حقوق)',
    details: 'انباشت تعهدات قانونی پایان کار، عیدی سالانه قانون کار و مشوق عبور بدون انحراف از گیت‌های G0–G6',
  },
  {
    code: 'ADM-04',
    glAccountCode: '6201-GNA',
    costType: 'سربار اداری و حاکمیت',
    category: 'حاکمیت پروژه، مالی، حسابرسی رسمی و ضمانت‌نامه‌ها',
    perPmMT: 4.06,
    monthlyEquivMT: 32.5,
    total48WeekMT: 390,
    shareOfOverheadPct: 15.5,
    shareOfLaborPct: 2.7,
    allocationBasis: 'جذب متناسب نفر–ماه بابت کارمزد بانکی و حسابرسی',
    details: 'هزینه‌های مدیریت قرارداد، حسابرسی مالیاتی، کارمزد صدور ضمانت‌نامه‌های بانکی و پشتیبانی منابع انسانی',
  },
  {
    code: 'ADM-05',
    glAccountCode: '6105-WEL',
    costType: 'سربار کارگاه و عملیات',
    category: 'خدمات رفاهی، شیفت رزمایش و ممیزی حفاظت پرسنلی',
    perPmMT: 2.92,
    monthlyEquivMT: 23.33,
    total48WeekMT: 280,
    shareOfOverheadPct: 11.2,
    shareOfLaborPct: 2.0,
    allocationBasis: 'سرانه ۱۱ پرسنل در طول ۴۸ هفته (۲.۱۲ م‌ت/نفر-ماه)',
    details: 'پشتیبانی رفاهی ۴۸ هفته‌ای کارگاه، پذیرایی جلسات رزمایش تیم سرخ و ممیزی ادواری حفاظت پرسنلی',
  },
];

export interface HrCostTotals {
  totalNetSalaryMT: number;
  totalEmployeeAndSuppInsMT: number;
  totalPayrollTaxMT: number;
  totalGrossSalaryMT: number;
  totalEmployerInsuranceMT: number;
  totalDirectLaborMT: number;
  totalInsuranceMT: number;
  totalStatutoryAccrualMT: number;
  totalPureOverheadMT: number;
  totalAdminOverheadMT: number;
  totalDirectAndStatutoryMT: number;
  grandTotalLaborMT: number;
  avgNetPct: number;
  avgEmpInsPct: number;
  avgTaxPct: number;
  avgGrossPct: number;
  avgEmployerInsPct: number;
  avgInsurancePct: number;
  avgStatutoryAccrualPct: number;
  avgPureOverheadPct: number;
  avgOverheadPct: number;
  avgOverheadPerPmMT: number;
}

export function computeHrCostTotals(): HrCostTotals {
  const totalNetSalaryMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.netSalaryMT * r.totalPM, 0);
  const totalEmployeeAndSuppInsMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.employeeAndSuppInsMT * r.totalPM, 0);
  const totalPayrollTaxMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.payrollTaxMT * r.totalPM, 0);
  const totalGrossSalaryMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.grossSalaryMT * r.totalPM, 0);
  const totalEmployerInsuranceMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.employerInsuranceMT * r.totalPM, 0);
  const totalDirectLaborMT = totalGrossSalaryMT + totalEmployerInsuranceMT;
  const totalInsuranceMT = totalEmployerInsuranceMT + totalEmployeeAndSuppInsMT;
  const totalAdminOverheadMT = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.adminOverheadMT * r.totalPM, 0);
  const totalStatutoryAccrualMT = ADMIN_OVERHEAD_BREAKDOWN.filter(
    (a) => a.costType === 'ذخیره قانونی پرسنل'
  ).reduce((s, a) => s + a.total48WeekMT, 0);
  const totalPureOverheadMT = totalAdminOverheadMT - totalStatutoryAccrualMT;
  const totalDirectAndStatutoryMT = totalDirectLaborMT + totalStatutoryAccrualMT;
  const grandTotalLaborMT = totalDirectLaborMT + totalAdminOverheadMT;
  const totalPM = ROLE_HR_COST_BREAKDOWN.reduce((s, r) => s + r.totalPM, 0);

  const pct = (val: number) => Math.round((val / grandTotalLaborMT) * 1000) / 10;

  return {
    totalNetSalaryMT,
    totalEmployeeAndSuppInsMT,
    totalPayrollTaxMT,
    totalGrossSalaryMT,
    totalEmployerInsuranceMT,
    totalDirectLaborMT,
    totalInsuranceMT,
    totalStatutoryAccrualMT,
    totalPureOverheadMT,
    totalAdminOverheadMT,
    totalDirectAndStatutoryMT,
    grandTotalLaborMT,
    avgNetPct: pct(totalNetSalaryMT),
    avgEmpInsPct: pct(totalEmployeeAndSuppInsMT),
    avgTaxPct: pct(totalPayrollTaxMT),
    avgGrossPct: pct(totalGrossSalaryMT),
    avgEmployerInsPct: pct(totalEmployerInsuranceMT),
    avgInsurancePct: pct(totalInsuranceMT),
    avgStatutoryAccrualPct: pct(totalStatutoryAccrualMT),
    avgPureOverheadPct: pct(totalPureOverheadMT),
    avgOverheadPct: pct(totalAdminOverheadMT),
    avgOverheadPerPmMT: Math.round((totalAdminOverheadMT / totalPM) * 100) / 100,
  };
}

