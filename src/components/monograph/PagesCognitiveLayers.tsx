import React from 'react';
import {
  MCDM_FILTERS,
  MOSAIC_CELLS,
  MULTI_INT_STREAMS,
  SAMPLE_COAS,
  calculateDSI,
  evaluateMCDM,
  getLayerById,
  toPersianDigits,
} from '../../engine/architecture';
import { FULL_69_MODULE_GROUPS } from '../../engine/deliveryDocumentData';
import { PATTERN_FAMILIES } from '../../engine/proposalData';
import {
  ActiveInferenceL1Diagram,
  CausalMirrorDiagram,
  DecisionTwinClosedLoopDiagram,
  MosaicC2KillWebDiagram,
  StreamingFusionPipelineDiagram,
} from '../TechnicalDiagrams';
import {
  DecisionMCDMChartDiagram,
  DmduRobustnessConeDiagram,
  TwinCalibrationAccuracyChart,
} from '../AnalyticalCharts';
import {
  AdversaryMirrorFourLevelsDiagram,
  CoaGeneratorFlowDiagram,
  DigitalTwinFeedbackDiagram,
  EntityStateVectorDiagram,
  L1CollectionPipelineDiagram,
  ScenarioQuadrantMatrixDiagram,
  TriKillWebFusionDiagram,
} from '../SupplementalDiagrams';
import { ChapterHeading, PageFrame, SectionHeading } from './MonographPrimitives';

export const PagesCognitiveLayers: React.FC = () => {
  const fabric = getLayerById('FABRIC')!;
  const l1 = getLayerById('L1')!;
  const l2 = getLayerById('L2')!;
  const l3 = getLayerById('L3')!;
  const l4 = getLayerById('L4')!;
  const l5 = getLayerById('L5')!;
  const l6 = getLayerById('L6')!;
  const l7 = getLayerById('L7')!;

  const modGroups = Object.fromEntries(FULL_69_MODULE_GROUPS.map((g) => [g.layer, g.modules])) as Record<
    'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7',
    (typeof FULL_69_MODULE_GROUPS)[number]['modules']
  >;

  const defaultWeights: Record<string, number> = Object.fromEntries(
    MCDM_FILTERS.map((f) => [f.id, f.defaultWeight])
  );
  const evaluatedCoas = evaluateMCDM(SAMPLE_COAS, defaultWeights);
  const sampleDsi = calculateDSI({
    speed: 3.2,
    quality: 0.91,
    adaptation: 0.88,
    friction: 1.15,
    uncertainty: 1.25,
  });

  return (
    <>
      {/* صفحه ۱۶: فصل ۰۴ — لایه پایه F0 (بزرگراه داده مشترک) */}
      <PageFrame chapterTitle="فصل ۰۴ — لایه پایه F0: بزرگراه داده مشترک" pageNum={16}>
        <ChapterHeading
          num="۰۴"
          title="لایه پایه F0: بزرگراه داده مشترک، بردار حالت–موجودیت و دفتر شواهد"
          subtitle={`${fabric.edgeTag} · توان عبوری ${toPersianDigits('1,000,000')} پیام/ثانیه · تأخیر زیر ${toPersianDigits('15')} میلی‌ثانیه`}
        />

        <p className="prose-editorial text-slate-800 mb-3 text-[8.4pt]">
          <strong>فلسفه ساختاری بزرگراه F0:</strong> در معماری‌های سنتی، هر سامانه تحلیلی دارای پایگاه داده ایزوله و خط لوله بچی مخصوص به خود است که موجب تأخیر چندساعته و ناهماهنگی نسخه حقیقت بین تحلیلگر مالی و فرمانده می‌شود. در کفیل (KAFIL) هیچ جزیره داده‌ای مجزایی وجود ندارد؛ لایه پایه <strong>F0</strong> به‌عنوان ستون فقرات افقی زیر هر هفت لایه (L1 تا L7) قرار گرفته و تمام ماژول‌ها صرفاً بر روی رویدادهای استاندارد با قراردادهای داده صریح (Data Contracts) و تضمین ترتیب زمانی عمل می‌کنند.
        </p>

        <SectionHeading title="سه‌گانه مکانیکی لایه داده مشترک F0" />
        <div className="grid grid-cols-3 gap-2.5 mb-3.5 text-[7.7pt]">
          {fabric.coreMechanisms.map((m) => (
            <div key={m.name} className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2.5 bg-slate-50/70">
              <div className="font-mono font-bold text-[#0B192C] mb-0.5" dir="ltr">{m.name}</div>
              <div className="text-[#1D4ED8] font-bold mb-1">{m.metric}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.5pt]">{m.detail}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="پیکربندی توپیک‌های گذرگاه جریان رویداد (Kafka Partitioned Topics)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-40 font-mono">نام کانال (Topic)</th>
              <th className="p-1.5 text-right w-28">تولیدکننده ← مصرف‌کننده</th>
              <th className="p-1.5 text-center w-24">نگهداری</th>
              <th className="p-1.5 text-right">قرارداد اسکیما و نقش عملیاتی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['fabric.l1.normalized', 'L1 ← L2, F0-Audit', '۳۰ روز (Hot)', 'رویدادهای Avro نرمال‌شده ۹ جریان با مهر زمانی نانوثانیه و شناسه منبع'],
              ['fabric.l2.entity_state', 'L2 ← L3, L4, L6', 'همیشگی (Compacted)', 'بردار حالت–موجودیت با توزیع احتمال بیزین و ماتریس کوواریانس عدم‌قطعیت'],
              ['fabric.l3.hypotheses', 'L3 ← L4, L5, Console', '۲ سال', 'فرضیه‌های رتبه‌بندی‌شده KG-RAG به‌همراه گراف علّی Do-Calculus و زنجیره شواهد'],
              ['fabric.l4.coa_verdict', 'L4, Doctrine ← L6, L7', '۷ سال (Immutable)', 'بسته‌های COA، امتیاز ۶ فیلتر، حکم دکترین Z3 و امضای دیجیتال فرمانده'],
              ['fabric.c2.{fin..rec}', 'M7-A ← C1..C14', '۱ سال + آرشیو', '۱۴ کانال تفکیک‌شده اعتماد صفر برای ابلاغ نیت فرمانده و دریافت تله‌متری اثر'],
              ['fabric.telemetry.delta', 'L7, L1 ← L4, L6', '۳ سال', 'اختلاف بین پیش‌بینی دوقلو و واقعیت میدان برای بازآموزی تطبیقی وزن‌ها و مدل'],
            ].map(([topic, flow, ret, desc]) => (
              <tr key={topic}>
                <td className="p-1.5 font-mono font-bold text-[#0B192C]" dir="ltr">{topic}</td>
                <td className="p-1.5 font-semibold text-slate-800">{flow}</td>
                <td className="p-1.5 text-center">{ret}</td>
                <td className="p-1.5 text-slate-700">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="ماژول‌های زیربنایی بستر مشترک F0 و دفتر تغییرناپذیر شواهد" />
        <div className="grid grid-cols-2 gap-2.5 text-[7.6pt] mb-3">
          {fabric.modules.map((mod) => (
            <div key={mod.id} className="border border-slate-300 rounded p-2.5 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1 mb-1">
                <span className="font-bold text-[#0B192C]">{mod.id} — {mod.name}</span>
                <span className="font-mono text-[7.6pt] text-[#1D4ED8] font-semibold">{mod.slaTarget}</span>
              </div>
              <div className="text-slate-700 mb-1 leading-snug">{mod.mission}</div>
              <div className="text-[7.6pt] text-slate-600"><strong>الگوریتم:</strong> {mod.algorithm} · <strong>خروجی:</strong> {mod.outputs.join('، ')}</div>
            </div>
          ))}
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50 rounded p-2.5 text-[7.8pt] text-slate-800 leading-relaxed prose-editorial">
          <strong>تضمین یکپارچگی ممیزی (Evidence Chain Ledger):</strong> هر تغییر در بردار حالت–موجودیت دارای هش رمزنگاری‌شده زنجیره‌ای (SHA-3 Merkle Log) و پیوند مستقیم به سند خام در MinIO است؛ بنابراین فرمانده می‌تواند برای هر هشدار در لایه L7 با یک کلیک ریشه دقیق آن را تا سند بارنامه گمرکی یا تصویر SAR روز نخست ردیابی کند.
        </div>
      </PageFrame>

      {/* صفحه ۱۷: فصل ۰۵ — لایه اول (L1) بخش اول */}
      <PageFrame chapterTitle="فصل ۰۵ — لایه اول L1: گردآوری هوشمند و ۹ جریان اطلاعاتی" pageNum={17}>
        <ChapterHeading
          num="۰۵"
          title="لایه اول (L1): لبه گردآوری هوشمند، ۹ جریان Multi-INT و خط لوله همجوشی"
          subtitle={`${l1.edgeTag} · هدف: گردآوری هوشمند با بهینه‌سازی VOI · نرخ ${toPersianDigits('1,000,000')} پیام/ثانیه · تأخیر زیر ${toPersianDigits('100')}ms`}
        />

        <p className="prose-editorial text-slate-800 mb-2.5 text-[8.2pt]">
          <strong>مأموریت لایه L1 (لبه گردآوری — Collection Edge):</strong> لایه گردآوری هوشمند دروازه ورودی کفیل (KAFIL) به جهان واقعی است. این لایه برخلاف خزنده‌های ایستا، نه جریان ناهمگن مالی، تجاری، سیگنالی، منبع‌باز، اجتماعی، ماهواره‌ای–مکانی، انسانی، تحریم‌گذاری و ضدجاسوسی را با نگاشت فوری طرح‌واره و بدون پردازش بچی به رویدادهای استاندارد تبدیل می‌کند تا بلافاصله در چرخه شناختی سامانه قرار گیرند.
        </p>

        <SectionHeading title="جدول جامع ۹ جریان اطلاعاتی ورودی و پروتکل‌های دریافت" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-20">کد جریان</th>
              <th className="p-1.5 text-right w-28">عنوان جریان</th>
              <th className="p-1.5 text-right">دامنه داده‌های ورودی</th>
              <th className="p-1.5 text-center w-16">بسامد</th>
              <th className="p-1.5 text-center w-16">دانه‌بندی</th>
              <th className="p-1.5 text-left w-28 font-mono">پروتکل دریافت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MULTI_INT_STREAMS.map((s) => (
              <tr key={s.code}>
                <td className="p-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{s.code}</td>
                <td className="p-1.5 font-bold text-[#0B192C]">{s.nameFa}</td>
                <td className="p-1.5 text-slate-700">{s.content}</td>
                <td className="p-1.5 text-center font-semibold text-teal-800">{s.frequency}</td>
                <td className="p-1.5 text-center text-slate-600">{s.granularity}</td>
                <td className="p-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{s.ingestionProtocol}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="w-full mt-1.5 border border-slate-300 rounded p-1.5 bg-white">
          <StreamingFusionPipelineDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-1">
            شکل ۵ — خط لوله جریان‌محور از ۹ حسگر ورودی L1 تا ۷ گراف دانش زمان‌مند در لایه L2 روی بزرگراه F0
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۱۸: فصل ۰۵ — لایه اول (L1) بخش دوم: خط لوله، مشخصات و تحویل‌دادنی‌ها */}
      <PageFrame chapterTitle="فصل ۰۵ — لایه اول L1: استنتاج فعال، خط لوله ۷ مرحله‌ای و تحویل‌دادنی‌ها" pageNum={18}>
        <ChapterHeading num="۰۵" title="استنتاج فعال (VOI)، خط لوله ۷ مرحله‌ای گردآوری و تحویل‌دادنی‌های مشتری" />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <ActiveInferenceL1Diagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۶ — حلقه بسته استنتاج فعال در لایه L1: کمینه‌سازی انرژی آزاد G(π) برای افزایش ۴.۲ برابری نسبت سیگنال به نویز
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <L1CollectionPipelineDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۷ — خط لوله ۷ مرحله‌ای گردآوری L1 از دریافت خام تا نمایه‌سازی و ارائه API (ساختار تحویل سند مرجع)
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[7.6pt]">
          <div>
            <SectionHeading title="مشخصات فنی اجزای لایه گردآوری L1" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-26">جزء فنی</th>
                  <th className="p-1.5 text-right w-28">فناوری مرجع</th>
                  <th className="p-1.5 text-right">مشخصات عملیاتی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1.5 font-bold text-[#0B192C]">پلتفرم جریان</td><td className="p-1.5 font-mono text-[#1D4ED8]" dir="ltr">Apache Kafka</td><td className="p-1.5">توان عبوری بالای ۱ میلیون پیام/ثانیه بدون افت</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">نرمال‌سازی</td><td className="p-1.5 font-mono text-[#1D4ED8]" dir="ltr">Schema Registry</td><td className="p-1.5">پشتیبانی ۱۰۰+ قالب متنوع داده در لحظه</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">پردازش برخط</td><td className="p-1.5 font-mono text-[#1D4ED8]" dir="ltr">Kafka Streams + Flink</td><td className="p-1.5">تأخیر پردازش صدک ۹۹ زیر ۱۰۰ میلی‌ثانیه</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">اولویت‌بندی</td><td className="p-1.5 font-mono text-[#1D4ED8]" dir="ltr">Active Learning (Custom)</td><td className="p-1.5">رتبه‌بندی هوشمند منابع بر پایه ارزش اطلاعات VOI</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <SectionHeading title="بسته تحویل‌دادنی‌های لایه L1 به مشتری (فاز ۱)" />
            <div className="space-y-1.5">
              {[
                ['۱. داشبورد زنده رصد تعیین‌ها (M1 / M1-A)', 'پایش پیوسته لیست‌های OFAC، اتحادیه اروپا، بریتانیا و هشدار پیش‌دستانه با دقت بالای ۷۰٪ و ۳۰ روز پیش از اعلام'],
                ['۲. سیستم هشدار خودکار بلادرنگ (Alert Bus)', 'اعلان فوری تغییر رفتار کارگزاران ثالث، کشتیرانی تاریک AIS/SAR و ناهنجاری ریل‌های رمزارزی'],
                ['۳. درگاه API استاندارد داده برای تحلیلگران', 'دسترسی FastAPI / GraphQL امن (mTLS) به تمام رویدادهای نرمال‌شده و قابل بازپخش در بزرگراه F0'],
                ['۴. ۲۰+ منبع داده متصل و پایدار از روز نخست', 'اتصال فعال FININT، TRADEINT، OSINT، SOCMINT، GEOINT و DESIGNINT با کنترل کیفیت خودکار'],
              ].map(([t, d]) => (
                <div key={t} className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50/60 rounded p-1.5">
                  <div className="font-bold text-[#0B192C]">{t}</div>
                  <div className="text-[7.6pt] text-slate-700 leading-snug">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۱۹: فصل ۰۵ — کاتالوگ کامل ۱۲ ماژول لایه L1 + فرمول VOI */}
      <PageFrame chapterTitle="فصل ۰۵ — لایه اول L1: کاتالوگ کامل ۱۲ ماژول تخصصی و ریاضیات VOI" pageNum={19}>
        <ChapterHeading num="۰۵" title="کاتالوگ کامل ۱۲ ماژول لایه L1 (M1 و M1-A تا M1-K) و مدل ارزش اطلاعات" />

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50/70 rounded px-3 py-2 mb-2.5 text-[7.6pt] text-slate-800">
          <div className="prose-editorial">
            <strong>سازوکار علمی هدایت حسگر با ارزش اطلاعات (VOI / Active Inference):</strong> به جای جمع‌آوری کور تمام داده‌های پرهزینه ماهواره‌ای SAR و تجاری، L1 شکاف عدم‌قطعیت دریافتی از L3 و F0 را در دو جمله محاسبه می‌کند: <strong>ابهام مورد انتظار (Ambiguity)</strong> و <strong>واگرایی مخاطره (Risk Divergence)</strong>؛ سپس بودجه پایش به‌طور پویا به حسگرهای بیشینه VOI تخصیص می‌یابد.
          </div>
          <div className="font-mono text-[7.6pt] text-[#0B192C] font-bold mt-1.5 text-center bg-white rounded py-1 border border-slate-300" dir="ltr">
            G(π) = E_q(o,s|π)[ ln q(s|π) - ln p(o,s) ] = Risk(π) + Ambiguity(π)
          </div>
        </div>

        <SectionHeading title="جدول جامع ۱۲ ماژول تخصصی لایه گردآوری هوشمند L1 (از کاتالوگ ۶۹ ماژول)" />
        <table className="w-full border-collapse text-[7.6pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-36">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">مأموریت تخصصی و نقش رصد زودهنگام</th>
              <th className="py-1.5 px-1.5 text-right w-40">الگوریتم و پشته هسته</th>
              <th className="py-1.5 px-1.5 text-center w-24">هدف SLA / دقت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L1.map((m) => (
              <tr key={m.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{m.id}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1 px-1.5 text-center font-semibold text-teal-800">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-2.5 border border-slate-300 bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>تضمین پوشش ۹ جریان با ۱۲ حسگر ماژولار:</strong> افزوده شدن دو ماژول تخصصی <strong>M1-J (رصد رسانه و روایت)</strong> و <strong>M1-K (رصد منطقه‌ای همسایگان)</strong> در نسخه تحویل نهایی، حلقه ارتباط میان لایه اجتماعی/OSINT و کریدورهای ترانزیتی منطقه‌ای را پیش از ورود رویداد به گراف دانش L2 تکمیل می‌کند.
        </div>
      </PageFrame>

      {/* صفحه ۲۰: فصل ۰۶ — لایه دوم (L2) بخش اول */}
      <PageFrame chapterTitle="فصل ۰۶ — لایه دوم L2: بردار حالت–موجودیت و ۷ گراف زمان‌مند" pageNum={20}>
        <ChapterHeading
          num="۰۶"
          title="لایه دوم (L2): لبه همجوشی چنددامنه‌ای، بردار حالت–موجودیت و ۷ گراف زمان‌مند"
          subtitle={`${l2.edgeTag} · نرخ همجوشی ${toPersianDigits('250,000')} به‌روزرسانی/ثانیه · مقیاس ${toPersianDigits('10')} میلیون گره و ${toPersianDigits('100')} میلیون یال`}
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <EntityStateVectorDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۸ — ساختار ۱۰ مؤلفه‌ای «بردار حالت–موجودیت» (Entity-State Vector) در قلب لایه L2 و بزرگراه F0
          </div>
        </div>

        <SectionHeading title="ماتریس ۶+۱ گراف دانش زمان‌مند در ماژول شبکه‌نگار کفیل (M2 / S-Net)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-32">نام گراف تخصصی</th>
              <th className="p-1.5 text-right w-36">گره‌ها (Nodes)</th>
              <th className="p-1.5 text-right w-38">یال‌های زمان‌مند (Edges)</th>
              <th className="p-1.5 text-right">تحلیل کلیدی و خروجی عملیاتی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['۱. گراف مالی و تسویه', 'بانک، صرافی، حساب، کیف‌پول، کارگزار', 'تراکنش، حواله، حساب متناظر، تعهد', 'کشف گلوگاه کارگزاری و بیشینه جریان SPFS/CIPS'],
              ['۲. گراف تجاری و گمرکی', 'شرکت پوششی، خریدار، کالا (HS)، بندر', 'صدور فاکتور، بارنامه، مبدأ، ترخیص', 'کشف کارتل‌ها و ترازنامه تهاتر پایاپای'],
              ['۳. گراف ناوگان و انرژی', 'نفتکش، مالکیت P&I، پرچم، پالایشگاه', 'مسیر SAR/AIS، انتقال STS، سوآپ', 'تشخیص کشتی‌های تاریک و ریسک توقیف مسیر'],
              ['۴. گراف فناوری و دوگانه', 'تولیدکننده، اختراع، قطعه دومنظوره، آزمایشگاه', 'تأمین قطعه، مجوز، انتقال دانش', 'نگاشت وابستگی گلوگاهی و اولویت بومی‌سازی'],
              ['۵. گراف ائتلاف منطقه‌ای', 'دولت، پیمان دوجانبه، کریدور، نهاد مالی ثالث', 'توافق، نرخ افراط‌درانطباق، ترانزیت', 'سنجش پایداری شرکا و همگرایی منطقه‌ای'],
              ['۶. گراف اهرم و تنگه', 'تنگه، خط لوله، فلز حیاتی، مسیر جایگزین', 'وابستگی عرضه، ظرفیت جایگزینی', 'محاسبه شاخص چانه‌زنی و آسیب‌پذیری متقابل'],
              ['۷. گراف فوق‌زمانی یکپارچه', 'ابرموجودیت‌های ادغام‌شده (Entity-State)', 'یال‌های چندلایه دارای برچسب زمانی [t1, t2]', 'ورودی مستقیم موتور علّی L3 و مدل مواجهه ۳۰/۹۰/۱۸۰'],
            ].map(([g, n, e, o]) => (
              <tr key={g}>
                <td className="p-1.5 font-bold text-[#0B192C]">{g}</td>
                <td className="p-1.5 text-slate-700">{n}</td>
                <td className="p-1.5 text-slate-600">{e}</td>
                <td className="p-1.5 text-[#1D4ED8] font-medium">{o}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#9F1239] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>معماری همجوشی چندوجهی بیزین (S-Fusion / M4):</strong> تطبیق هم‌زمان سیگنال رادار SAR و پیام AIS با بارنامه، ادغام بردارهای متنی Milvus با داده‌های عددی به روش Cross-Attention و به‌روزرسانی پیوسته توزیع احتمال پسین تعلق نهاد به شبکه تحریمی.
        </div>
      </PageFrame>

      {/* صفحه ۲۱: فصل ۰۶ — لایه دوم (L2) بخش دوم: ۴ تکنیک همجوشی + ۱۰ ماژول + لبه L2 */}
      <PageFrame chapterTitle="فصل ۰۶ — لایه دوم L2: ۴ تکنیک همجوشی، کاتالوگ ۱۰ ماژول و لبه L2" pageNum={21}>
        <ChapterHeading num="۰۶" title="تکنیک‌های ۴گانه همجوشی، کاتالوگ کامل ۱۰ ماژول L2 و جهش پارادایم" />

        <div className="grid grid-cols-4 gap-2 mb-2.5 text-[7.6pt]">
          {[
            ['۱. گراف دانش زمان‌مند', 'هر یال دارای بازه اعتبار زمانی [t1, t2]؛ پشتیبانی TGAT / TGN / RE-NET برای ۱۰⁷ گره و ۱۰⁸ یال'],
            ['۲. حل موجودیت احتمالی', 'Fellegi–Sunter + GNN + Active Learning برای ادغام شرکت‌های پوششی چنداسمی (F1 بالای ۹۴٪)'],
            ['۳. همجوشی چندوجهی', 'کدگذار CLIP اقتصادی: ترکیب متن فارسی/انگلیسی + سری عددی + تصویر ماهواره در بردار واحد'],
            ['۴. شبکه مرتبه بالاتر (TDA)', 'ابرگراف Simplex2Vec و همولوژی پایدار (Betti-1) برای کشف حلقه‌های کارتل ۳ تا ۸ نفره'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded p-2 bg-slate-50">
              <div className="font-bold text-[#9F1239] mb-0.5">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="کاتالوگ کامل ۱۰ ماژول تخصصی لایه همجوشی چنددامنه‌ای L2 (M2, M4, M2-A تا M2-H)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-36">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">شرح مأموریت و کارکرد عملیاتی</th>
              <th className="py-1.5 px-1.5 text-right w-40">الگوریتم هسته</th>
              <th className="py-1.5 px-1.5 text-center w-20">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L2.map((m) => (
              <tr key={m.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#9F1239]" dir="ltr">{m.id}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1 px-1.5 text-center font-semibold font-mono" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#9F1239] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>لبه L2 (تفاوت پارادایمیک با پالانتیر و سامانه‌های مرسوم):</strong> «پالانتیر در گراف دانش ایستا می‌ماند. کفیل (KAFIL) <strong>گراف زمان‌مند پیوسته، شبکه مرتبه بالاتر (Hypergraph/TDA) و بردار حالت–موجودیت با مؤلفه نگاه دشمن و مواجهه ۳۰/۹۰/۱۸۰ روزه</strong> دارد.»
        </div>
      </PageFrame>

      {/* صفحه ۲۲: فصل ۰۷ — لایه سوم (L3) بخش اول */}
      <PageFrame chapterTitle="فصل ۰۷ — لایه سوم L3: کشف علّی، KG-RAG و آینه ۴ سطحی دشمن" pageNum={22}>
        <ChapterHeading
          num="۰۷"
          title="لایه سوم (L3): تولید دانش راهبردی، مدل علّی SCM و آینه ۴ سطحی دشمن"
          subtitle={`${l3.edgeTag} · هدف: استخراج معنی، الگو، نظریه و مدل دشمن از داده‌ها · نرخ ${toPersianDigits('10,000')} فرضیه‌سازی/دقیقه · صفر توهم`}
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <CausalMirrorDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۹ — معماری استنتاج عصب–نمادین علّی (SCM) همراه با بازسازی دید دشمن و نقاط کاهش ردپای عملیاتی
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <AdversaryMirrorFourLevelsDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۰ — ساختار ۴ سطحی «آینه دشمن» (سطح ۰ واقعیت + سطوح ۱، ۲ و ۳ مرتبه دوم) در ماژول M3-E
          </div>
        </div>

        <SectionHeading title="چهار کارکرد هسته در تولید دانش راهبردی لایه L3 (همراه با لنگر شواهد KG-RAG)" />
        <table className="w-full border-collapse text-[7.6pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-32">کارکرد</th>
              <th className="p-1.5 text-right w-36">فرآیند علمی</th>
              <th className="p-1.5 text-right w-32">فناوری کلیدی</th>
              <th className="p-1.5 text-right">خروجی تحلیلی و تضمین صفر توهم</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-1.5 font-bold text-[#0B192C]">تولید فرضیه (M3-A)</td><td className="p-1.5">مشاهده ← فرضیه ← رتبه‌بندی بیزین</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">LLM + KG-RAG + Bayes</td><td className="p-1.5">فهرست ۳ تا ۷ فرضیه محتمل با پیوند اجباری به شناسه‌های سند F0</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">کشف علّی (M3-B)</td><td className="p-1.5">همبستگی ← حذف مخدوش‌گر ← علیت</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">PC / FCI + Do-Calculus</td><td className="p-1.5">مدل علّی ساختاری DAG برای محاسبه <span dir="ltr">P(Y|do(X=x))</span></td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">استخراج نظریه (M3-C)</td><td className="p-1.5">الگوها ← ناورداها ← نظریه</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">Pattern Mining + ICP</td><td className="p-1.5">قواعد ناوردایی که با تغییر رژیم تحریم شکسته نمی‌شوند</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">آینه دشمن (M3-E/F)</td><td className="p-1.5">ساخت مدل رقیب از ما در ۴ سطح</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">IRL + Second-Order</td><td className="p-1.5">تصویر شبکه‌های ما از چشم حسگر حریف و فهرست نقاط کور و غافلگیری</td></tr>
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۲۳: فصل ۰۷ — لایه سوم (L3) بخش دوم: کتابخانه ۳۳ الگوی مقابله و تاب‌آوری (M3-D) */}
      <PageFrame chapterTitle="فصل ۰۷ — لایه سوم L3: کتابخانه زنده ۳۳ الگوی مقابله و دور زدن گلوگاه" pageNum={23}>
        <ChapterHeading
          num="۰۷"
          title="کتابخانه زنده ۳۳ تکنیک فرار و مقابله در ۶ خانواده عملیاتی (M3-D)"
          subtitle="استخراج الگوهای ناوردای تغییر رژیم تحریمی، نرخ موفقیت پایش‌شده میدانی و خوراک‌دهی مستقیم به موتور COA"
        />

        <p className="prose-editorial text-slate-800 mb-3 text-[8.4pt]">
          <strong>منطق کتابخانه زنده الگوها (Dynamic Pattern Library):</strong> در سامانه‌های سنتی، تکنیک‌های دور زدن گلوگاه‌ها به‌صورت گزارش‌های PDF ایستا بایگانی می‌شوند که پس از چند هفته کارایی خود را از دست می‌دهند. در ماژول <strong>M3-D</strong> لایه L3، ۳۳ الگوی عملیاتی در ۶ خانواده متمایز با اتصال مستقیم به تله‌متری موفقیت میدانی (Feedback Delta در بزرگراه F0) به‌صورت زنده وزن‌دهی می‌شوند تا در صورت کشف یک مسیر توسط حسگرهای حریف، ضریب جایگزینی فوراً به‌روزرسانی شود.
        </p>

        <SectionHeading title="کتابخانه زنده ۳۳ الگوی مقابله و دور زدن گلوگاه‌ها در ۶ دسته (M3-D)" />
        <table className="w-full border-collapse text-[7.8pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-2 text-right w-44">دسته و تعداد</th>
              <th className="p-2 text-center w-22 font-mono">کد الگوها</th>
              <th className="p-2 text-right">تکنیک‌های عملیاتی زنده و نرخ موفقیت پایش‌شده</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {PATTERN_FAMILIES.map((pf) => (
              <tr key={pf.codes}>
                <td className="p-2 font-bold text-[#0B192C]">{pf.family}</td>
                <td className="p-2 text-center font-mono font-bold text-[#B45309]" dir="ltr">{pf.codes}</td>
                <td className="p-2 text-slate-700 leading-relaxed">{pf.items}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid grid-cols-3 gap-2.5 text-[7.6pt] mb-3">
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">پایش فرسودگی الگو (Decay Detection)</div>
            <p className="prose-editorial text-slate-700 text-[7.6pt]">هرگاه نرخ موفقیت ۳۰ روزه یک کد الگو به زیر آستانه ۶۵٪ سقوط کند، L3 به‌طور خودکار پرچم فرسودگی صادر کرده و آرایش جایگزین را پیشنهاد می‌دهد.</p>
          </div>
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">ترکیب چندخانواده‌ای (Multi-Pattern Fusion)</div>
            <p className="prose-editorial text-slate-700 text-[7.6pt]">موتور COA در لایه L4 قادر است ترکیب هم‌زمان یک الگوی مالی (P1–P8) را با الگوی ناوگان (P15–P20) به‌صورت زنجیره‌بندی‌شده بسنجد.</p>
          </div>
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">ضدکشف با آینه دشمن (M3-E Coupling)</div>
            <p className="prose-editorial text-slate-700 text-[7.6pt]">پیش از فعال‌سازی هر الگو، شاخص ردپای آن از چشم حسگر حریف در آینه ۴ سطحی شبیه‌سازی می‌شود تا غافلگیری حفظ گردد.</p>
          </div>
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-2.5 text-[7.8pt] text-slate-800 prose-editorial">
          <strong>حلقه اتصال L3 ← L4/L5:</strong> تمامی ۳۳ الگوی این کتابخانه به شکل بردارهای پارامتریک در F0 ثبت شده‌اند تا دوقلوی دیجیتال L6 پیش از اجرا بتواند بیشینه تاب‌آوری و ریسک تشدید هر ترکیب را محاسبه کند.
        </div>
      </PageFrame>

      {/* صفحه ۲۴: فصل ۰۷ — لایه سوم (L3) بخش سوم: کاتالوگ ۱۰ ماژول و لبه رقابتی */}
      <PageFrame chapterTitle="فصل ۰۷ — لایه سوم L3: کاتالوگ کامل ۱۰ ماژول استنتاج علّی و لبه L3" pageNum={24}>
        <ChapterHeading
          num="۰۷"
          title="کاتالوگ کامل ۱۰ ماژول لایه تولید دانش راهبردی L3 و برتری پارادایمیک"
          subtitle="موتورهای کشف علّی، KG-RAG بدون توهم، آینه دشمن و استنتاج ناوردایی (M3-A تا M3-J)"
        />

        <SectionHeading title="کاتالوگ کامل ۱۰ ماژول تخصصی لایه تولید دانش راهبردی L3 (M3-A تا M3-J)" />
        <table className="w-full border-collapse text-[7.5pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-2 text-right w-14">کد</th>
              <th className="py-1.5 px-2 text-right w-38">نام ماژول</th>
              <th className="py-1.5 px-2 text-right">مأموریت تخصصی و نقش استنتاجی</th>
              <th className="py-1.5 px-2 text-right w-40">الگوریتم هسته</th>
              <th className="py-1.5 px-2 text-center w-20">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L3.map((m) => (
              <tr key={m.id}>
                <td className="py-1.5 px-2 font-mono font-bold text-[#B45309]" dir="ltr">{m.id}</td>
                <td className="py-1.5 px-2 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1.5 px-2 text-slate-700 leading-snug">{m.mission}</td>
                <td className="py-1.5 px-2 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1.5 px-2 text-center font-semibold font-mono text-[#0B192C]" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 mb-3 prose-editorial">
          <strong>تضمین صفر توهم در موتور استنتاج عصب–نمادین (KG-RAG Anchoring):</strong> هیچ مدل زبانی در لایه L3 مجاز به صدور گزاره راهبردی بدون پیوند ارجاعی مستقیم به یال‌های گراف L2 و هش شواهد دفتر F0 نیست؛ خروجی‌های فاقد سند در دروازه اعتبارسنجی M3-H به‌صورت خودکار مسدود می‌شوند.
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-3 text-[7.8pt] text-slate-800 prose-editorial">
          <strong>لبه L3:</strong> «ابزارهای مرسوم (Kharon, Sayari) فقط داده تحریم نشان می‌دهند. کفیل (KAFIL) <strong>تولید فرضیه، کشف علّی، استخراج نظریه، آینه ۴ سطحی دشمن و کتابخانه زنده ۳۳ تکنیک فرار</strong> را یکجا دارد.»
        </div>
      </PageFrame>

      {/* صفحه ۲۵: فصل ۰۸ — لایه چهارم (L4) بخش اول */}
      <PageFrame chapterTitle="فصل ۰۸ — لایه چهارم L4: جریان تولید COA، شش فیلتر MCDM و DSI" pageNum={25}>
        <ChapterHeading
          num="۰۸"
          title="لایه چهارم (L4): پشتیبانی تصمیم، جریان تولید COA، شش فیلتر MCDM و شاخص DSI"
          subtitle={`${l4.edgeTag} · هدف: تصمیم‌گیری بهتر و سریع‌تر با ارزیابی چندمعیاره و توضیح‌پذیری · ${toPersianDigits('1,200')} ارزیابی/دقیقه`}
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <CoaGeneratorFlowDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۱ — خط لوله تولید خودکار گزینه اقدام (Situation + Objectives + Constraints ← COA Generator ← ۶ فیلتر MCDM)
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <DecisionMCDMChartDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۲ — توزیع وزن تطبیقی ۶ فیلتر تصمیم‌گیری چندمعیاره و ساختار عددی شاخص برتری تصمیم (DSI)
          </div>
        </div>

        <SectionHeading title="ماتریس ۶ فیلتر تطبیقی TOPSIS / PROMETHEE در موتور M4-B" />
        <table className="w-full border-collapse text-[7.6pt] mb-2">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-10">کد</th>
              <th className="p-1.5 text-right w-36">نام فیلتر</th>
              <th className="p-1.5 text-center w-14">وزن</th>
              <th className="p-1.5 text-center w-18">جهت</th>
              <th className="p-1.5 text-right">معیار ارزیابی و یادگیری تطبیقی وزن</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MCDM_FILTERS.map((f) => (
              <tr key={f.id}>
                <td className="p-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{f.id}</td>
                <td className="p-1.5 font-bold text-[#0B192C]">{f.nameFa}</td>
                <td className="p-1.5 text-center font-bold tabular-nums">{toPersianDigits(Math.round(f.defaultWeight * 100))}٪</td>
                <td className="p-1.5 text-center font-semibold">{f.direction === 'maximize' ? 'بیشینه ↑' : 'کمینه ↓'}</td>
                <td className="p-1.5 text-slate-700">{f.criterion}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded px-3 py-2 text-[7.6pt] text-slate-800 flex items-center justify-between gap-2">
          <div>
            <strong>شاخص برتری تصمیم (DSI):</strong> در سناریوی مرجع مقدار DSI برابر با <strong>{toPersianDigits(sampleDsi)}</strong> و هر گلوگاه کاهش‌دهنده سرعت روی کنسول هشدار داده می‌شود.
          </div>
          <span className="font-mono font-bold text-[#11141B] border-r border-[#D7D0C4] pr-2.5 text-[7.6pt] shrink-0" dir="ltr">
            DSI = (Speed × Quality × Adaptation) / (Friction × Uncertainty)
          </span>
        </div>
      </PageFrame>

      {/* صفحه ۲۶: فصل ۰۸ — لایه چهارم (L4) بخش دوم: رتبه‌بندی، تحویل‌دادنی‌ها و ۹ ماژول */}
      <PageFrame chapterTitle="فصل ۰۸ — لایه چهارم L4: رتبه‌بندی COA، تحویل‌دادنی‌ها و ۹ ماژول" pageNum={26}>
        <ChapterHeading num="۰۸" title="رتبه‌بندی نمونه COA، پیش‌بینی هم‌نهشت ۹۵٪، تحویل‌دادنی‌ها و ۹ ماژول L4" />

        <div className="grid grid-cols-12 gap-2.5 mb-2.5">
          <div className="col-span-8">
            <SectionHeading title="مقایسه کمی و حکم دکترین گزینه‌های اقدام نمونه (M4-B)" />
            <table className="w-full border-collapse text-[7.6pt]">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-center w-9">رتبه</th>
                  <th className="p-1.5 text-right">بسته گزینه اقدام (COA)</th>
                  <th className="p-1.5 text-center w-20">سلول‌ها</th>
                  <th className="p-1.5 text-center w-12">امتیاز</th>
                  <th className="p-1.5 text-center w-20">حکم دکترین</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {evaluatedCoas.map((c) => (
                  <tr key={c.id}>
                    <td className="p-1.5 text-center font-black text-[#1D4ED8] tabular-nums">{toPersianDigits(c.rank)}</td>
                    <td className="p-1.5 font-bold text-[#0B192C]">{c.id}: {c.titleFa}</td>
                    <td className="p-1.5 text-center text-slate-600">{c.category}</td>
                    <td className="p-1.5 text-center font-black text-[#0B192C] tabular-nums">{toPersianDigits(c.weightedScore)}</td>
                    <td className="p-1.5 text-center font-bold">
                      {c.doctrineStatus === 'approved' ? 'تأیید دکترین ✓' : c.doctrineStatus === 'conditional' ? 'تأیید مشروط !' : 'توقف خط قرمز ×'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-4 space-y-1.5 text-[7.6pt]">
            <SectionHeading title="تحویل‌دادنی‌های لایه L4 به مشتری" />
            {[
              'تولید ۱۰+ COA در هر موقعیت بحرانی',
              'ارزیابی خودکار ۶ فیلتر MCDM و DSI',
              'توضیح‌پذیری Conformal ۹۵٪ + SHAP',
              'سیستم ثبت و ممیزی تصمیمات با HITL',
            ].map((item, idx) => (
              <div key={item} className="border border-slate-300 bg-slate-50 rounded px-2 py-1.5 font-semibold text-[#0B192C]">
                {toPersianDigits(idx + 1)}. {item}
              </div>
            ))}
          </div>
        </div>

        <SectionHeading title="کاتالوگ کامل ۹ ماژول تخصصی لایه پشتیبانی تصمیم L4 (M5, M7, M4-A تا M4-G)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-36">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">شرح مأموریت و نقش در کنسول فرماندهی</th>
              <th className="py-1.5 px-1.5 text-right w-38">الگوریتم هسته</th>
              <th className="py-1.5 px-1.5 text-center w-18">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L4.map((m) => (
              <tr key={m.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{m.id}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1 px-1.5 text-center font-semibold font-mono" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>لبه L4:</strong> «ابزارهای موجود صرفاً داده خام تحلیلی نمایش می‌دهند؛ تصمیم نهایی بر عهده شهود انسانی بدون پوشش ریاضی است. کفیل (KAFIL) <strong>تولید خودکار COA، ۶ فیلتر MCDM تطبیقی، شاخص DSI و پرونده توضیح‌پذیری هم‌نهشت ۹۵٪</strong> دارد.»
        </div>
      </PageFrame>

      {/* صفحه ۲۷: فصل ۰۹ — لایه پنجم (L5) بخش اول */}
      <PageFrame chapterTitle="فصل ۰۹ — لایه پنجم L5: سناریوسازی چهارربعی و مخروط عدم‌قطعیت" pageNum={27}>
        <ChapterHeading
          num="۰۹"
          title="لایه پنجم (L5): طرح‌ریزی آینده، سناریوسازی مولد و استحکام تحت عدم‌قطعیت عمیق"
          subtitle={`${l5.edgeTag} · هدف: طرح‌ریزی بلندمدت و استحکام‌سنجی در برابر آینده‌های متلاطم · ${toPersianDigits('500')} سناریو زیر ${toPersianDigits('3')} دقیقه`}
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <ScenarioQuadrantMatrixDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۳ — ماتریس سناریوسازی مولد چهارربعی (A, B, C, D) در تقاطع دو محور فشار تحریمی و انسجام ائتلاف
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <DmduRobustnessConeDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۴ — مخروط سناریوسازی چندآینده‌ای، مسیر معکوس پسنگر (Backcasting) و منحنی افق استحکام Info-Gap
          </div>
        </div>

        <SectionHeading title="چهار متدولوژی علمی تصمیم‌گیری تحت عدم‌قطعیت عمیق (DMDU Methods)" />
        <div className="grid grid-cols-2 gap-2.5 text-[7.6pt]">
          {[
            ['۱. کمینه‌سازی بیشینه پشیمانی (Min-Max Regret)', 'به جای بهینه‌سازی برای یک پیش‌بینی میانی، طرحی انتخاب می‌شود که در بدترین سناریو کمترین فاصله را با تصمیم ایده‌آل همان آینده داشته باشد.'],
            ['۲. نظریه شکاف اطلاعاتی (Info-Gap Horizon α̂)', 'محاسبه بیشترین سطح عدم‌قطعیت که یک طرح راهبردی می‌تواند پیش از نقض خطوط قرمز عملکردی و مالی تحمل کند.'],
            ['۳. کشف مرز شکست با PRIM (Scenario Discovery)', 'استقرای قواعد صبور (Patient Rule Induction Method) ترکیبی از پارامترهای کلان که موجب شکست طرح می‌شوند را استخراج می‌کند.'],
            ['۴. پسنگر و تزریق قوهای سیاه (Backcasting & EVT)', 'ساخت درخت دسترسی معکوس از وضعیت مطلوب چندساله تا گام‌های امروز و آزمون استرس در برابر شوک‌های نادر (Wild Cards).'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded p-2 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-0.5">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۲۸: فصل ۰۹ — لایه پنجم (L5) بخش دوم: اهداف پسنگر، ۸ ماژول و لبه L5 */}
      <PageFrame chapterTitle="فصل ۰۹ — لایه پنجم L5: پسنگر، کاتالوگ ۸ ماژول و لبه L5" pageNum={28}>
        <ChapterHeading num="۰۹" title="نقشه راه معکوس پسنگر (Backcasting)، کاتالوگ ۸ ماژول L5 و لبه رقابتی" />

        <SectionHeading title="نمونه کاربردی مسیر معکوس پسنگر در ماژول M5-B (دو هدف کلان)" />
        <div className="grid grid-cols-2 gap-2.5 mb-3 text-[7.5pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50/70 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">هدف ۱: رفع یا خنثی‌سازی مؤثر تحریم (افق ۳ ساله)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              بازگشت گام‌به‌گام از هدف مطلوب ← ایجاد ریل‌های تسویه مقاوم منطقه‌ای + برتری حقوقی C7 + افزایش هزینه تشدید رقیب ← گام‌های قابل اقدام امروز در L4/L7.
            </p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50/70 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">هدف ۲: بازسازی ساختاری و ثبات اقتصادی پساشوک</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              بازگشت معکوس از تراز پایدار ارزی و امنیت فناوری ← برنامه بومی‌سازی اقلام دومنظوره C11 + کریدورهای امن انرژی و تهاتر کالایی C2/C5 ← تخصیص بودجه و زمان‌بندی M5-F/G.
            </p>
          </div>
        </div>

        <SectionHeading title="کاتالوگ کامل ۸ ماژول تخصصی لایه طرح‌ریزی و سناریوسازی L5 (M3, M5-A تا M5-G)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-36">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">مأموریت و نقش در استحکام‌سنجی</th>
              <th className="py-1.5 px-1.5 text-right w-40">الگوریتم هسته</th>
              <th className="py-1.5 px-1.5 text-center w-20">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L5.map((m) => (
              <tr key={m.id}>
                <td className="py-1.5 px-1.5 font-mono font-bold text-[#0F766E]" dir="ltr">{m.id}</td>
                <td className="py-1.5 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1.5 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1.5 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1.5 px-1.5 text-center font-semibold font-mono" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 mb-2.5 prose-editorial">
          <strong>خروجی عملیاتی جعبه شکست PRIM و افق α̂ برای L4 و L6:</strong> شرایط شکنندگی (مانند <em>«افزایش افراط‌درانطباق کارگزاران ثالث بالای ۳۵٪ هم‌زمان با انسداد دو شریان بندری»</em>) به‌صورت خودکار برای طراحی Plan B به L4 مخابره می‌شود.
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>لبه L5:</strong> «رقبای تحلیلی یا فاقد طرح‌ریزی سناریو هستند یا تنها تحلیل روند خطی انجام می‌دهند. کفیل (KAFIL) <strong>سناریوسازی مولد، پسنگر معکوس (Backcasting)، آزمون رویدادهای حدی و تحلیل استحکام DMDU</strong> را یکجا پیاده‌سازی می‌کند.»
        </div>
      </PageFrame>

      {/* صفحه ۲۹: فصل ۱۰ — لایه ششم (L6) بخش اول */}
      <PageFrame chapterTitle="فصل ۱۰ — لایه ششم L6: دوقلوی دیجیتال ۵ لایه و Mean-Field" pageNum={29}>
        <ChapterHeading
          num="۱۰"
          title="لایه ششم (L6): شبیه‌سازی و دوقلوی دیجیتال ۵ لایه اقتصاد"
          subtitle={`${l6.edgeTag} · هدف: آزمایش پیش از اجرا بدون هزینه واقعی · مقیاس ${toPersianDigits('100')} میلیون عامل · اجرای کامل زیر ${toPersianDigits('10')} دقیقه`}
        />

        <div className="w-full mb-1.5 border border-slate-300 rounded p-1 bg-white">
          <DigitalTwinFeedbackDiagram />
          <div className="text-center text-[7.4pt] text-slate-600 mt-0.5">
            شکل ۱۵ — حلقه دوقلوی دیجیتال اقتصاد (Real Economy ← حسگرهای L1/L2 ← Twin State ← Intervention ← بازخورد و کالیبراسیون)
          </div>
        </div>

        <div className="w-full mb-1.5 border border-slate-300 rounded p-1 bg-white">
          <DecisionTwinClosedLoopDiagram />
          <div className="text-center text-[7.4pt] text-slate-600 mt-0.5">
            شکل ۱۶ — چرخه بسته آزمون پیش از وقوع L4–L5–L6 و کالیبراسیون پیوسته دوقلوی ۵ لایه با واقعیت میدان
          </div>
        </div>

        <SectionHeading title="معماری هم‌افزای ۵ لایه در موتور دوقلوی دیجیتال اقتصاد (M6-A)" />
        <table className="w-full border-collapse text-[7.4pt] mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1 text-right w-32">لایه شبیه‌ساز</th>
              <th className="p-1 text-right w-32">موتور و معادله</th>
              <th className="p-1 text-right">نقش تخصصی در بازسازی اقتصاد تحت تحریم</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['۱. عامل‌بنیان (ABM)', 'Mesa + Ray (10^6–10^8)', true, 'مدل‌سازی تصمیم خرد خانوار، صراف، بازرگان و ناوگان با قوانین رفتاری غیرخطی'],
              ['۲. پویایی سیستم (SD)', 'معادلات انباشت–جریان (۱۰۰–۱۰۰۰)', false, 'نرخ ارز، تورم انتظاری، تراز بودجه، ذخایر راهبردی و کشش قیمتی عرضه/تقاضا'],
              ['۳. شبکه شوک (GNN)', 'PyTorch Geometric (10^5–10^7)', true, 'انتشار شوک تحریم روی گراف زنجیره تأمین L2 و شناسایی گره‌های گلوگاهی آبشاری'],
              ['۴. میدان–میانگین (MFG)', 'Fokker–Planck + HJB PDE', true, 'فشرده‌سازی رفتار ده‌ها میلیون عامل همگن به دو معادله PDE پیوسته با پیچیدگی O(1)'],
              ['۵. بازی چندعاملی (MARL)', 'QMIX / MADDPG / PPO Self-Play', true, 'خودبازی ۴ جناحه (ما، رقیب، متحدان، بی‌طرف‌ها) برای کشف تاکتیک‌های نوظهور ضدتحریم'],
            ].map(([l, e, isLatin, r]) => (
              <tr key={l as string}>
                <td className="p-1 font-bold text-[#0B192C]">{l}</td>
                <td className={`p-1 ${isLatin ? 'font-mono text-[7.3pt]' : 'font-semibold text-[7.4pt]'} text-[#1D4ED8]`} dir={isLatin ? 'ltr' : 'rtl'}>{e}</td>
                <td className="p-1 text-slate-700">{r}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded px-3 py-1.5 text-[7.4pt] text-slate-800 prose-editorial">
          <strong>چارچوب ریاضی Mean-Field (Fokker–Planck + HJB):</strong> چگالی جمعیت <code>m(x,t)</code> در معادله پیوستگی پیش‌رو و تابع ارزش <code>u(x,t)</code> در معادله همیلتون–ژاکوبی–بلمن پس‌رو حل کوپل‌شده می‌شوند تا تعادل کلان ۱۰۰ میلیون عامل زیر ۲ دقیقه محاسبه شود.
        </div>
      </PageFrame>

      {/* صفحه ۳۰: فصل ۱۰ — لایه ششم (L6) بخش دوم: کالیبراسیون MAPE، ۱۰ ماژول و لبه L6 */}
      <PageFrame chapterTitle="فصل ۱۰ — لایه ششم L6: کالیبراسیون MAPE، ۱۰ ماژول و لبه L6" pageNum={30}>
        <ChapterHeading num="۱۰" title="همگرایی کالیبراسیون دوقلو، تحلیل ضدواقع و کاتالوگ ۱۰ ماژول L6" />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <TwinCalibrationAccuracyChart />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۷ — کاهش خطای پیش‌بینی دوقلوی دیجیتال از ۳۴٪ به ۱۳.۸٪ (چپ) و جبهه پارتو اثر در برابر ریسک تشدید (راست)
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-2 text-[7.6pt]">
          <div className="border border-slate-300 rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">کالیبراسیون بیزین (MAPE زیر ۲۰٪) و خودبازی ۴ جناحه MARL</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">تطبیق پیوسته پارامترهای عامل‌ها با داده‌های میدانی L1/L2 همراه با خودبازی ۴ جناحه (ما، رقیب، متحدان، بی‌طرف‌ها) در محیط دوقلو.</p>
          </div>
          <div className="border border-slate-300 rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">استنتاج ضدواقع ۳ گانه (Abduction–Action–Prediction)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">ماژول M6-C روی گراف علّی L3 اثر خالص مداخله («اگر اقدام X انجام نمی‌شد چه رخ می‌داد؟») را زیر ۱ دقیقه محاسبه می‌کند.</p>
          </div>
        </div>

        <SectionHeading title="کاتالوگ کامل ۱۰ ماژول تخصصی لایه شبیه‌سازی و دوقلوی دیجیتال L6 (M6-A تا M6-J)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-34">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">مأموریت تخصصی و نقش شبیه‌سازی</th>
              <th className="py-1.5 px-1.5 text-right w-36">الگوریتم هسته</th>
              <th className="py-1.5 px-1.5 text-center w-18">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L6.map((m) => (
              <tr key={m.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{m.id}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1 px-1.5 text-center font-semibold font-mono" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>لبه L6:</strong> «هیچ ابزار تحلیلی رقیب حتی مشابه دوقلوی ۵ لایه اقتصاد را ندارد. کفیل (KAFIL) <strong>دوقلوی ۵ لایه، Mean-Field HJB، MARL خودبازی و پیش‌بینی ضدواقع</strong> را پیش از هر کنش واقعی فراهم می‌کند.»
        </div>
      </PageFrame>

      {/* صفحه ۳۱: فصل ۱۱ — لایه هفتم (L7) بخش اول: آرایش موزائیکی و وب کشتار سه‌گانه */}
      <PageFrame chapterTitle="فصل ۱۱ — لایه هفتم L7: فرماندهی موزائیکی ۱۴ سلولی و وب کشتار سه‌گانه" pageNum={31}>
        <ChapterHeading
          num="۱۱"
          title="لایه هفتم (L7): فرماندهی موزائیکی ۱۴ سلولی، وب کشتار سه‌گانه و مرتبه دوم"
          subtitle={`${l7.edgeTag} · هماهنگی ${toPersianDigits('14')} سلول مستقل · بازیابی خودکار زیر ${toPersianDigits('5')} ثانیه · همگام‌سازی زیر ${toPersianDigits('60')} ثانیه`}
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <MosaicC2KillWebDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۸ — آرایش فرماندهی موزائیکی ۱۴ سلولی تحت نیت واحد فرمانده و چرخه وب کشتار بدون گلوگاه
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <TriKillWebFusionDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۱۹ — معماری وب کشتار سه‌گانه (Tri-Domain Kill Web): همجوشی سایبری، اقتصادی و شناختی در L7
          </div>
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>حلقه سایبرنتیک مرتبه دوم (Von Foerster Loop در ماژول M7-C):</strong> در تقابل هوشمند، رقیب صرفاً یک سیستم منفعل نیست؛ او رفتار ما را مشاهده کرده و مدل خود را تغییر می‌دهد. ماژول <code>M7-C</code> اثر مشاهده‌شدن هر اقدام ۱۴ سلول ما توسط حسگرهای دشمن را در سه عمق بازگشتی («مدل ما از مدل رقیب از مدل ما») تحلیل کرده و اقدامات مدیریت ردپا و غافلگیری متقابل تولید می‌کند.
        </div>
      </PageFrame>

      {/* صفحه ۳۲: فصل ۱۱ — لایه هفتم (L7) بخش دوم: دکترین نمونه + کاتالوگ ۱۰ ماژول L7 */}
      <PageFrame chapterTitle="فصل ۱۱ — لایه هفتم L7: قواعد نمونه دکترین و کاتالوگ ۱۰ ماژول" pageNum={32}>
        <ChapterHeading num="۱۱" title="نمونه قواعد دکترین در L7 و کاتالوگ کامل ۱۰ ماژول لایه فرماندهی (L7)" />

        <SectionHeading title="نمونه قواعد صریح Doctrine-as-Code در دروازه M7-B" />
        <div className="grid grid-cols-3 gap-2.5 mb-2.5 text-[7.6pt]">
          {[
            ['قاعده ۱: سقف تشدید بدون مجوز', 'شرط: IF تشدید > ۵ AND مجوز_فرمانده_عالی == FALSE ← حکم: REJECT (رد خودکار) تا ثبت تاییدیه فرمانده عالی'],
            ['قاعده ۲: الزام ائتلاف در پاسخ نامتقارن', 'شرط: IF نوع == نامتقارن AND نظر_متحدین == مخالف ← حکم: WARN (هشدار و الزام تغییر یا تأیید ویژه شورا)'],
            ['قاعده ۳: قید برگشت‌پذیری و طرح جایگزین', 'شرط: IF برگشت‌پذیر == خیر ← حکم: REQUIRE(تأیید_سطح_بالا + طرح جایگزین کامل Plan B قبل از ارسال به C1..C14)'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-2">
              <div className="font-bold text-[#0B192C] mb-1">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="کاتالوگ کامل ۱۰ ماژول تخصصی لایه فرماندهی و کنترل موزائیکی L7 (M9, M7-A تا M7-I)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">کد</th>
              <th className="py-1.5 px-1.5 text-right w-36">نام ماژول</th>
              <th className="py-1.5 px-1.5 text-right">مأموریت عملیاتی و نقش در C2 موزائیکی</th>
              <th className="py-1.5 px-1.5 text-right w-38">الگوریتم هسته</th>
              <th className="py-1.5 px-1.5 text-center w-18">هدف SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modGroups.L7.map((m) => (
              <tr key={m.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#B45309]" dir="ltr">{m.id}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                <td className="py-1 px-1.5 text-center font-semibold font-mono" dir="ltr">{m.slaOrTarget}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>توالی اجرای وب کشتار بدون گلوگاه (Kill Web Sequence):</strong> نیت تأییدشده فرمانده از کنسول <code>M7</code> پس از ممهور شدن به امضای Z3 دکترین، مستقیماً از طریق <code>M7-A</code> روی ۱۴ کانال مجزای Kafka منتشر می‌شود؛ هر سلول در سقف اختیارات خود دستور را اجرا کرده و دلتای اثر میدانی را برای بازتنظیم آنی به <code>F0</code> برمی‌گرداند.
        </div>
      </PageFrame>

      {/* صفحه ۳۳: فصل ۱۱ — سلول‌های موزائیکی C1 تا C7 */}
      <PageFrame chapterTitle="فصل ۱۱ — دستورکار و اختیارات سلول‌های موزائیکی C1 تا C7" pageNum={33}>
        <ChapterHeading num="۱۱" title="کتابچه دستورکار عملیاتی سلول‌های موزائیکی بخش اول (C1 تا C7)" subtitle="تفکیک دامنه، حدود اختیارات در لبه، کانال امن بزرگراه F0 و شاخص‌های پایش اثر" />

        <div className="space-y-2 text-[7.6pt]">
          {MOSAIC_CELLS.slice(0, 7).map((cell) => (
            <div key={cell.id} className="border border-slate-300 rounded p-2 bg-slate-50/70">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1 mb-1">
                <div className="font-extrabold text-[#0B192C] text-[8.3pt]">
                  <span className="font-mono text-[#1D4ED8] ml-2">{cell.id}</span>
                  سلول تخصصی {cell.nameFa} (دامنه {cell.domain})
                </div>
                <div className="flex items-center gap-3 text-[7.6pt]">
                  <span className="font-mono text-[#0B192C]" dir="ltr">{cell.fabricChannel}</span>
                  <span className="font-bold text-[#B45309]">ضرب‌آهنگ: {cell.cadence}</span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2 text-slate-700">
                <div className="col-span-7">
                  <strong>مأموریت اجرایی:</strong> {cell.mission}
                </div>
                <div className="col-span-5">
                  <strong>مرز اختیارات تفویض‌شده:</strong> {cell.authority} (در چارچوب نیت و دکترین)
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 border border-slate-300 border-t-2 border-t-[#0B192C] bg-white rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>هماهنگی افقی هسته اقتصادی–حقوقی (C1 تا C7):</strong> هر تغییر در مسیر ناوگان (C3) یا تراز تهاتر (C5) به‌صورت خودکار رویدادی روی کانال مالی (C1) منتشر می‌کند و سلول حقوقی (C7) پیش از تغییر قراردادهای انرژی (C2) انطباق قوانین مسدودسازی فراسرزمینی را کنترل می‌نماید.
        </div>
      </PageFrame>

      {/* صفحه ۳۴: فصل ۱۱ — سلول‌های موزائیکی C8 تا C14 و خودترمیم‌شوندگی */}
      <PageFrame chapterTitle="فصل ۱۱ — دستورکار سلول‌های C8 تا C14 و پروتکل خودترمیم‌شوندگی" pageNum={34}>
        <ChapterHeading num="۱۱" title="کتابچه دستورکار سلول‌های موزائیکی بخش دوم (C8 تا C14) و تاب‌آوری شکست" />

        <div className="space-y-2 text-[7.5pt] mb-2.5">
          {MOSAIC_CELLS.slice(7).map((cell) => (
            <div key={cell.id} className="border border-slate-300 rounded p-2 bg-slate-50/70">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1 mb-1">
                <div className="font-extrabold text-[#0B192C] text-[8.2pt]">
                  <span className="font-mono text-[#1D4ED8] ml-2">{cell.id}</span>
                  سلول تخصصی {cell.nameFa} (دامنه {cell.domain})
                </div>
                <div className="flex items-center gap-3 text-[7.6pt]">
                  <span className="font-mono text-[#0B192C]" dir="ltr">{cell.fabricChannel}</span>
                  <span className="font-bold text-[#B45309]">ضرب‌آهنگ: {cell.cadence}</span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2 text-slate-700">
                <div className="col-span-7">
                  <strong>مأموریت اجرایی:</strong> {cell.mission}
                </div>
                <div className="col-span-5">
                  <strong>مرز اختیارات:</strong> {cell.authority}
                </div>
              </div>
            </div>
          ))}
        </div>

        <SectionHeading title="پروتکل خودترمیم‌شوندگی و بازپیکربندی توپولوژی در کمتر از ۵ ثانیه (M7-A)" />
        <div className="grid grid-cols-3 gap-2.5 text-[7.6pt]">
          {[
            ['۱. کشف ازکارافتادگی یا افشا', 'پایش مداوم ضربان سلامت سلول‌ها و شاخص ریسک انتساب توسط C13؛ در صورت مسدود شدن کانال یا هشدار نفوذ، پرچم DEGRADED صادر می‌شود.'],
            ['۲. انتقال خودکار بار و جایگزینی', 'موتور M7-A بر اساس گراف همپوشانی قابلیت‌ها، مأموریت سلول مختل‌شده (مثلاً C1) را به‌صورت موقت بین C5 (تهاتر) و C6 (دارایی دیجیتال) سرشکن می‌کند.'],
            ['۳. ممیزی بازگشت و ایزولاسیون', 'کلیدهای جلسه سلول آسیب‌دیده در HSM باطل‌شده، ترافیک آن قرنطینه می‌شود و نیت فرمانده بدون توقف چرخه عملیات ادامه می‌یابد.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded p-2 bg-white">
              <div className="font-bold text-[#0B192C] mb-1">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>
      </PageFrame>
    </>
  );
};
