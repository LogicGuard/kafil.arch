import React from 'react';
import {
  COMPETITOR_BENCHMARK,
  STAKEHOLDER_ROLES,
  toPersianDigits,
} from '../../engine/architecture';
import { COMMERCIAL_PACKAGES } from '../../engine/deliveryDocumentData';
import {
  InterLayerProtocolTopologyDiagram,
  Master2DArchitectureDiagram,
  SevenLayerReferenceDiagram,
} from '../TechnicalDiagrams';
import { CompetitiveGapRadarDiagram } from '../AnalyticalCharts';
import { KafilVectorLogo } from '../brand/KafilVectorLogo';
import { ChapterHeading, PageFrame, SectionHeading, TOTAL_PAGES } from './MonographPrimitives';

export const PagesFrontAndNarrative: React.FC = () => (
  <>
    {/* صفحه ۱: جلد رسمی آتلیه نشر کفیل (KAFIL Atelier InDesign Cover) */}
    <article
      data-testid="pdf-page"
      data-page-num={1}
      data-duplex-side="recto"
      className="a4-page-cover bg-[#0F1218] text-[#F6F3EC]"
    >
      {/* Architectural Faceted Vector Draft Inspired by KAFIL Geometric Emblem */}
      <svg
        viewBox="0 0 794 1123"
        style={{ direction: 'ltr' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="atelierGrid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="794" height="1123" fill="url(#atelierGrid)" />
        {/* Architectural Left Margin Brass Spine Column */}
        <line x1="68" y1="0" x2="68" y2="1123" stroke="#D97742" strokeOpacity="0.42" strokeWidth="1" />
        <line x1="74" y1="0" x2="74" y2="1123" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="0.7" />
        {/* Faceted Architectural Geometry (Left-Top Composition) */}
        <polygon points="74,110 290,260 290,510 74,380" fill="#171C26" fillOpacity="0.55" stroke="#D97742" strokeOpacity="0.28" strokeWidth="0.9" />
        <line x1="74" y1="380" x2="410" y2="70" stroke="#D97742" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="160" y1="0" x2="470" y2="290" stroke="#3B8296" strokeOpacity="0.22" strokeWidth="0.9" />
        <line x1="74" y1="842" x2="734" y2="842" stroke="#D97742" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>

      <div className="relative z-10 h-full pt-[20mm] pb-[18mm] pr-[22mm] pl-[24mm] flex flex-col justify-between">
        {/* Top Masthead & Unboxed Metadata */}
        <div className="flex items-start justify-between border-b border-white/15 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 bg-[#171C26] border border-[#D97742]/70 flex items-center justify-center p-2 shrink-0">
              <KafilVectorLogo size={38} variant="3d" />
            </div>
            <div>
              <div className="text-[13pt] font-black tracking-[0.18em] text-[#F6F3EC] font-mono leading-tight" dir="ltr">
                KAFIL
              </div>
              <div className="text-[8.2pt] font-semibold text-[#CEC9BE] mt-0.5">
                کفیل · سامانه اطلاعات راهبردی اقتصادی
              </div>
            </div>
          </div>
          <div className="text-[8pt] font-medium text-[#CEC9BE] pt-1">
            <span>نسخه تحویل نهایی V3.0</span>
            <span aria-hidden="true" className="mx-2 text-[#D97742]">·</span>
            <span>محرمانه سطح ۳</span>
          </div>
        </div>

        {/* Focal Swiss Typographic Centerpiece */}
        <div className="my-auto py-4">
          <div className="text-[8.8pt] font-mono tracking-[0.16em] text-[#D97742] font-bold mb-3" dir="ltr">
            STRATEGIC ECONOMIC INTELLIGENCE PLATFORM · MONOGRAPH EDITION
          </div>
          <div className="text-[11pt] font-semibold text-[#78BCC9] mb-4 max-w-[148mm] leading-relaxed">
            سند مرجع مهندسی، کاتالوگ ۶۹ ماژول، ۹۰ نیازمندی ممیزی‌پذیر، پروپوزال تجاری و پیوست معماری زیرساخت
          </div>

          <h1 className="text-[50pt] font-black leading-[1.06] text-[#F6F3EC] mb-3">
            کفیل{' '}
            <span className="text-[#D97742] text-[31pt] font-mono font-bold tracking-[0.06em] mr-2" dir="ltr">
              KAFIL
            </span>
          </h1>

          <div className="flex items-center gap-3 text-[9.4pt] font-mono text-[#E8DFCE] font-semibold tracking-[0.1em] mb-6" dir="ltr">
            <span>GUARDIAN OF CONTINUITY</span>
            <span aria-hidden="true" className="text-[#D97742]">/</span>
            <span className="font-['Vazirmatn'] text-[9.8pt] tracking-normal" dir="rtl">
              پیش‌بینی، پایداری و استمرار راهبردی
            </span>
          </div>

          <div className="flex items-center gap-2 mb-6" aria-hidden="true">
            <span className="w-20 h-[2px] bg-[#D97742]" />
            <span className="w-8 h-[2px] bg-[#3B8296]" />
            <span className="flex-1 h-[1px] bg-white/15" />
          </div>

          <p className="font-editorial text-[13pt] font-normal text-[#E2DDD2] leading-[1.9] max-w-[148mm]">
            سامانه فرماندهی–کنترل راهبردی نسل ششم در هفت لایه شناختی–عملیاتی یکپارچه{' '}
            <br />
            مدیریت جنگ‌های ترکیبی اقتصادی، تحریم و ضدتحریم پیش‌دستانه
          </p>
        </div>

        {/* Bottom Architectural Colophon Grid */}
        <div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-4 pt-5 pb-5 border-t border-b border-white/15 text-[8.8pt]">
            <div>
              <div className="text-[7.8pt] font-bold text-[#D97742] mb-0.5">شناسه و حجم مستندات</div>
              <div className="font-bold text-[#F6F3EC] tabular-nums">
                KAFIL-ATLAS-V3.0 · نسخه کامل ({toPersianDigits(TOTAL_PAGES)} صفحه A4)
              </div>
            </div>
            <div>
              <div className="text-[7.8pt] font-bold text-[#D97742] mb-0.5">دامنه معماری و قابلیت</div>
              <div className="font-bold text-[#F6F3EC]">
                بستر F0 + ۷ لایه + ۶۹ ماژول + ۱۴ سلول Mosaic C2
              </div>
            </div>
            <div>
              <div className="text-[7.8pt] font-bold text-[#D97742] mb-0.5">بسته‌های تجاری نرم‌افزار</div>
              <div className="font-bold text-[#F6F3EC] tabular-nums">
                ۴ بسته (۳ تا ۱۲ م‌ت) · ۴۶ هفته · ۴۸ نفر–ماه
              </div>
            </div>
            <div>
              <div className="text-[7.8pt] font-bold text-[#D97742] mb-0.5">طرح کلان و زیرساخت فیزیکی</div>
              <div className="font-bold text-[#F6F3EC] tabular-nums">
                ۴۸ هفته · ۹۶ نفر–ماه · ۹۰ نیازمندی · ۶۰.۳۶ میلیارد تومان
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8.4pt] text-[#CEC9BE] pt-4">
            <span>کمیته مهندسی سیستم و پژوهش‌های راهبردی کفیل (KAFIL) · انتشار ۱۴۰۴</span>
            <span className="font-bold text-[#F6F3EC] tabular-nums">
              صفحه ۱ از {toPersianDigits(TOTAL_PAGES)}
            </span>
          </div>
        </div>
      </div>
    </article>

    {/* صفحه ۲: شناسنامه سند، تاریخچه بازنگری و جدول تصویب */}
    <PageFrame chapterTitle="شناسنامه فنی سند و سوابق تصویب" pageNum={2}>
      <ChapterHeading
        num="۰۰"
        title="شناسنامه پروژه، کنترل سند و هیئت تصویب معماری"
        subtitle="مشخصات مرجع مهندسی، استانداردهای انطباق و پیوستگی کامل نسخه تحویل نهایی"
      />

      <SectionHeading title="جدول شناسنامه مرجع سند تحویل و پروپوزال" />
      <table className="w-full border-collapse text-[8pt] mb-3.5">
        <tbody className="divide-y divide-slate-200 border border-slate-200">
          <tr>
            <td className="p-1.5 font-bold bg-slate-50 w-44">عنوان رسمی طرح</td>
            <td className="p-1.5">طراحی، پیاده‌سازی و استقرار سامانه راهبردی فرماندهی–کنترل اطلاعاتی و عملیاتی کفیل (KAFIL)</td>
          </tr>
          <tr>
            <td className="p-1.5 font-bold bg-slate-50">نوع و کارکرد سند</td>
            <td className="p-1.5">سند تحویل کامل معماری سیستم (SAD) + کاتالوگ ۶۹ ماژول + قیمت‌گذاری تجاری ۴ بسته + پروپوزال زیرساختی کلان</td>
          </tr>
          <tr>
            <td className="p-1.5 font-bold bg-slate-50">کد مدرک و وضعیت</td>
            <td className="p-1.5 font-mono text-[7.8pt]" dir="ltr">KAFIL · DELIVERY ATLAS V3.0 · Baseline Approved Final Delivery</td>
          </tr>
          <tr>
            <td className="p-1.5 font-bold bg-slate-50">الگوهای مرجع معماری</td>
            <td className="p-1.5">DoDAF 2.02 · TOGAF 10 · C4 Systems Notation · ArchiMate · NIST Zero Trust SP 800-207 · ISO/IEC 42010</td>
          </tr>
          <tr>
            <td className="p-1.5 font-bold bg-slate-50">مقیاس کمی سامانه</td>
            <td className="p-1.5">۷ لایه + Fabric مشترک · ۶۹ ماژول تخصصی · ۱۴ سلول Mosaic C2 · ۹۰ نیازمندی (۵۰ IR + ۴۰ OR) · ۳۳ تکنیک فرار · ۱۱ مدل · ۱۳۳ دیاگرام</td>
          </tr>
          <tr>
            <td className="p-1.5 font-bold bg-slate-50">مقیاس تجاری و زیرساختی</td>
            <td className="p-1.5">۴ بسته تجاری نرم‌افزار (۳ تا ۱۲ میلیارد تومان در ۱۲ تا ۴۶ هفته / ۴۸ نفر–ماه) + طرح جامع زیرساخت و سخت‌افزار کلان (۶۰,۳۶۰ م‌ت / ۴۸ هفته / ۹۶ نفر–ماه)</td>
          </tr>
        </tbody>
      </table>

      <SectionHeading title="تاریخچه نسخه‌ها و ارتقای مهندسی سند" />
      <table className="w-full border-collapse text-[7.8pt] mb-3.5">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right w-18">نسخه</th>
            <th className="p-1.5 text-right w-24">تاریخ</th>
            <th className="p-1.5 text-right">شرح تغییرات ساختاری و ارتقای مهندسی</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          <tr>
            <td className="p-1.5 font-mono font-bold text-slate-700">V1.0</td>
            <td className="p-1.5">تابستان ۱۴۰۴</td>
            <td className="p-1.5">پیش‌نویس اولیه طرح مفهومی و تعریف شکاف ابزارهای تحریم در لایه‌های L1 و L2</td>
          </tr>
          <tr>
            <td className="p-1.5 font-mono font-bold text-slate-700">V2.0</td>
            <td className="p-1.5">پاییز ۱۴۰۴</td>
            <td className="p-1.5">مستندسازی کامل هفت لایه L1–L7، معرفی فرماندهی موزائیکی ۱۴ سلولی و دوقلوی دیجیتال</td>
          </tr>
          <tr>
            <td className="p-1.5 font-mono font-bold text-slate-700">V2.5</td>
            <td className="p-1.5">آذر ۱۴۰۴</td>
            <td className="p-1.5">تدوین اطلس مهندسی، مبانی R&amp;D لبه علم، کاتالوگ ۹۰ نیازمندی و طرح مالی CAPEX/OPEX</td>
          </tr>
          <tr>
            <td className="p-1.5 font-mono font-bold text-[#1D4ED8]">V3.0</td>
            <td className="p-1.5">دی ۱۴۰۴</td>
            <td className="p-1.5">نسخه چاپی مهندسی‌شده (۸۲ صفحه): تشریح جامع پروژه، کاتالوگ ۶۹ ماژول، ۹۰ نیازمندی ممیزی‌پذیر، پروپوزال تجاری و سرمایه‌گذاری ۱۱ صفحه‌ای (به‌همراه تحلیل تفکیکی دستمزد، بیمه، مالیات و سربار)، پیوست ج (معماری زیرساخت و اشکال ۲۹–۳۲) و هویت سازمانی کفیل (KAFIL)</td>
          </tr>
        </tbody>
      </table>

      <SectionHeading title="جدول تأیید و امضای ذی‌صلاح سند مرجع" />
      <table className="w-full border-collapse text-[7.8pt]">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right">جایگاه سازمانی</th>
            <th className="p-1.5 text-right">حوزه مسئولیت تأیید</th>
            <th className="p-1.5 text-center w-26">وضعیت</th>
            <th className="p-1.5 text-center w-24">امضا / تاریخ</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          <tr><td className="p-1.5 font-bold">معمار ارشد سیستم و داده</td><td className="p-1.5">یکپارچگی ۷ لایه، ۶۹ ماژول و قراردادهای F0</td><td className="p-1.5 text-center">تأیید نهایی</td><td className="p-1.5 text-center text-slate-400">—————</td></tr>
          <tr><td className="p-1.5 font-bold">مدیر راهبردی پژوهش و هوش مصنوعی</td><td className="p-1.5">مدل‌های علّی، DMDU، دوقلو و MARL</td><td className="p-1.5 text-center">تأیید نهایی</td><td className="p-1.5 text-center text-slate-400">—————</td></tr>
          <tr><td className="p-1.5 font-bold">مسئول امنیت و حفاظت اطلاعات</td><td className="p-1.5">معماری Zero Trust، MLS و Air-Gap</td><td className="p-1.5 text-center">آماده ممیزی</td><td className="p-1.5 text-center text-slate-400">—————</td></tr>
          <tr><td className="p-1.5 font-bold">مدیر بازرگانی و نماینده عالی کارفرما</td><td className="p-1.5">تصویب بسته‌های تجاری / بودجه کلان و نقشه راه</td><td className="p-1.5 text-center">در دستور تصویب</td><td className="p-1.5 text-center text-slate-400">—————</td></tr>
        </tbody>
      </table>
    </PageFrame>

    {/* صفحه ۳: فهرست مطالب جلد اول (بخش اول) */}
    <PageFrame chapterTitle="فهرست مطالب جامع — بخش اول (فصول ۰۰ تا ۱۱ و اشکال ۱ تا ۱۸)" pageNum={3}>
      <ChapterHeading num="۰۰" title="فهرست مطالب — جلد اول: کلیات، چشم‌انداز و معماری لایه‌های هفت‌گانه" />

      <div className="space-y-1 text-[8pt] mb-3">
        {[
          ['پیش‌درآمد', 'شناسنامه سند، تاریخچه بازنگری (V1.0 تا V3.0) و هیئت تصویب', '۲'],
          ['بخش آغازین ۱', 'تشریح منسجم کل پروژه — چیستی، چرایی و پارادایم کفیل (KAFIL)', '۵'],
          ['بخش آغازین ۲', 'تشریح منسجم کل پروژه — چرخه عملیاتی زنده و ۴ حلقه کنترلی', '۶'],
          ['فصل ۰۰', 'خلاصه اجرایی تحویل: پارادایم پیش‌بینی–عمل، بسته‌های قیمتی و مقایسه رقابتی', '۷'],
          ['فصل ۰۰–ب', 'کالبدشکافی کامل ۸ طبقه (F0 و L1–L7): ورودی ← پردازش ← خروجی', '۸'],
          ['فصل ۰۱', 'چشم‌انداز، مأموریت، اصول ۸گانه، دامنه محدوده و ارزش‌های بنیادین ۵گانه', '۹'],
          ['فصل ۰۱–ب', 'ماتریس دسترسی ۷ نقش سازمانی، تشبیه پایگاه نظامی L1–L7 و ۵ مرز پژوهش لبه', '۱۰'],
          ['فصل ۰۲', 'مسئله بنیادین، شکاف ابزارهای موجود، عدم تقارن، ماتریس رقبا و خندق دفاعی', '۱۱–۱۲'],
          ['فصل ۰۳', 'بلوپرینت دوبعدی کل سیستم (ص ۱۳)، جریان دوطرفه (ص ۱۴) و پروتکل‌ها/Fabric (ص ۱۵)', '۱۳–۱۵'],
          ['فصل ۰۴', 'لایه پایه F0: بزرگراه داده مشترک، توپیک‌های Kafka و دفتر شواهد Merkle', '۱۶'],
          ['فصل ۰۵', 'لایه L1 (گردآوری هوشمند): ۹ جریان Multi-INT، Active Inference، خط لوله و ۱۲ ماژول', '۱۷–۱۹'],
          ['فصل ۰۶', 'لایه L2 (همجوشی): بردار حالت–موجودیت ۱۰ مؤلفه‌ای، ۶+۱ گراف، TDA و ۱۰ ماژول', '۲۰–۲۱'],
          ['فصل ۰۷', 'لایه L3 (تولید دانش): کشف علّی، آینه ۴ سطحی دشمن، ۳۳ تکنیک فرار و ۱۰ ماژول', '۲۲–۲۴'],
          ['فصل ۰۸', 'لایه L4 (پشتیبانی تصمیم): مولد COA، شش فیلتر MCDM، شاخص DSI و ۹ ماژول', '۲۵–۲۶'],
          ['فصل ۰۹', 'لایه L5 (طرح‌ریزی): ماتریس ۴ سناریو، متدهای DMDU، پسنگر (Backcasting) و ۸ ماژول', '۲۷–۲۸'],
          ['فصل ۱۰', 'لایه L6 (شبیه‌سازی): حلقه دوقلوی دیجیتال ۵ لایه، Mean-Field، MARL و ۱۰ ماژول', '۲۹–۳۰'],
          ['فصل ۱۱', 'لایه L7 (فرماندهی و کنترل): Mosaic C2، وب کشتار سه‌گانه، ۱۰ ماژول و C1–C14', '۳۱–۳۴'],
        ].map(([code, title, pg]) => (
          <div key={code + title} className="flex items-baseline justify-between border-b border-dashed border-slate-200 pb-0.5">
            <span>
              <span className="font-bold text-[#1D4ED8] inline-block w-20 tabular-nums">{code}</span>
              <span className="font-semibold text-[#0B192C]">{title}</span>
            </span>
            <span className="font-bold text-slate-600 tabular-nums">{pg}</span>
          </div>
        ))}
      </div>

      <SectionHeading title="فهرست دیاگرام‌های تخصصی دوبعدی (جلد اول — اشکال ۱ تا ۱۸)" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[7.6pt]">
        {[
          ['شکل ۱ (ص ۱۲)', 'نمودار راداری پوشش هفت‌لایه و ماتریس حرارتی رقبا'],
          ['شکل ۲ (ص ۱۳)', 'بلوپرینت جامع دوبعدی کل سیستم روی بوم سفید (۶۹ ماژول)'],
          ['شکل ۳ (ص ۱۴)', 'جریان صعودی کشف الگو و نزولی نیت فرماندهی (تمام‌عرض)'],
          ['شکل ۴ (ص ۱۵)', 'توپولوژی پروتکل‌های بین‌لایه‌ای و بودجه تأخیر (تمام‌عرض)'],
          ['شکل ۵ (ص ۱۷)', 'خط لوله جریان‌محور ۹ جریان L1 تا ۷ گراف L2'],
          ['شکل ۶ (ص ۱۸)', 'حلقه بسته استنتاج فعال L1 و ارزش اطلاعات VOI'],
          ['شکل ۷ (ص ۱۸)', 'خط لوله ۷ مرحله‌ای گردآوری L1 (Ingest←Serve)'],
          ['شکل ۸ (ص ۲۰)', 'مؤلفه‌های ده‌گانه بردار حالت–موجودیت (Entity-State)'],
          ['شکل ۹ (ص ۲۲)', 'معماری استنتاج عصب–نمادین علّی (SCM)'],
          ['شکل ۱۰ (ص ۲۲)', 'مدل‌سازی مرتبه دوم آینه دشمن در ۴ سطح'],
          ['شکل ۱۱ (ص ۲۵)', 'جریان تولید خودکار گزینه اقدام (COA Generator)'],
          ['شکل ۱۲ (ص ۲۵)', 'توزیع وزن ۶ فیلتر MCDM و فرمول DSI'],
          ['شکل ۱۳ (ص ۲۷)', 'ماتریس سناریوسازی مولد چهارربعی (A/B/C/D)'],
          ['شکل ۱۴ (ص ۲۷)', 'مخروط پسنگر و افق استحکام Info-Gap (L5)'],
          ['شکل ۱۵ (ص ۲۹)', 'حلقه دوقلوی دیجیتال و بازخورد واقعیت'],
          ['شکل ۱۶ (ص ۲۹)', 'چرخه بسته L4–L5–L6 دوقلوی ۵ لایه اقتصاد'],
          ['شکل ۱۷ (ص ۳۰)', 'منحنی همگرایی MAPE دوقلو و جبهه پارتو'],
          ['شکل ۱۸ (ص ۳۱)', 'آرایش Mosaic C2 ۱۴ سلولی و وب کشتار سه‌گانه'],
        ].map(([fig, desc]) => (
          <div key={fig} className="flex items-baseline gap-2 border-b border-slate-100 pb-0.5">
            <span className="font-bold text-[#0F766E] w-21 shrink-0 tabular-nums">{fig}</span>
            <span className="text-slate-700 truncate">{desc}</span>
          </div>
        ))}
      </div>
    </PageFrame>

    {/* صفحه ۴: فهرست مطالب جلد دوم و خلاصه کلان */}
    <PageFrame chapterTitle="فهرست مطالب جامع — بخش دوم (فصول ۱۲ تا ۲۵ و پیوست‌های الف، ب و ج)" pageNum={4}>
      <ChapterHeading num="۰۰" title="فهرست مطالب — جلد دوم: زیرساخت، کاتالوگ ۶۹ ماژول، قیمت‌گذاری، رقابت و پیوست‌ها" />

      <div className="space-y-0.5 text-[7.5pt] mb-2">
        {[
          ['فصل ۱۲', 'معماری داده و یکپارچه‌سازی: ۷ موجودیت هسته، اسکیما، ۶ موتور و حاکمیت داده', '۳۵–۳۶'],
          ['فصل ۱۳', 'معماری فنی ۱۴ طبقه، ۷ لایه مدل AI، BOM سخت‌افزار و ۴ الگوی استقرار', '۳۷–۳۸'],
          ['فصل ۱۴', 'امنیت اعتماد صفر، ۴ سطح MLS، کنترل‌های ۶ لایه، رمزنگاری پسا‌کوانتومی و ZKP', '۳۹–۴۰'],
          ['فصل ۱۵', 'عملیات و دکترین: چرخه روزانه/هفتگی/ماهانه، ۴ گونه قاعده، ۵ خط قرمز، SLA و نردبان تشدید', '۴۱–۴۴'],
          ['فصل ۱۶', 'کاتالوگ جامع ۹۰ نیازمندی ممیزی‌پذیر (IR-01 تا IR-50 و OR-01 تا OR-40)', '۴۵–۴۹'],
          ['فصل ۱۷', 'کاتالوگ کامل ۶۹ ماژول تخصصی به تفکیک ۷ لایه + ۴ پروفایل تفصیلی ماژول', '۵۰–۵۴'],
          ['فصل ۱۸', 'نقشه راه و فازبندی (۴۶ هفته / ۴۸ هفته)، ۱۴ مایلستون، معیارهای پذیرش و تیم', '۵۵–۵۷'],
          ['فصل ۱۹', 'پروپوزال تجاری و سرمایه‌گذاری: بسته‌های نرم‌افزاری، ماتریس ۷×۷، تحلیل دستمزد/بیمه/مالیات/سربار، ۲۸ تسک WBS، CAPEX/OPEX، نقدینگی و ROI', '۵۸–۶۸'],
          ['فصل ۲۰', 'مزیت رقابتی، صرفه‌جویی ۳۸ میلیارد تومانی، ادبیات علمی و استراتژی مذاکره و کف قیمت', '۶۹–۷۰'],
          ['فصل ۲۱', 'حاکمیت پروژه، ساختار تیم اجرایی و ماتریس مسئولیت‌های RACI', '۷۱'],
          ['فصل ۲۲', 'برنامه جامع آزمون مهندسی، راستی‌آزمایی V&V، رزمایش و امتیاز SUS', '۷۲'],
          ['فصل ۲۳', 'ماتریس ثبت ریسک‌ها (۸ ریسک کلان + ۶ ریسک تحویل) و طرح‌های اضطرار', '۷۳'],
          ['فصل ۲۴', 'طرح استقرار، آموزش ۱۴۰ ساعته ۷ نقش و انتقال کامل مالکیت کد', '۷۴'],
          ['فصل ۲۵', 'جمع‌بندی و استنتاج نهایی: ۱۳ ردیف دارایی ساخته‌شده، ۴ لبه، ۳ پیام و آماده گام بعد', '۷۵'],
          ['پیوست الف', 'فهرست و مشخصات فنی ۱۳۳ دیاگرام معماری و مهندسی سامانه کفیل', '۷۶–۷۷'],
          ['پیوست ب', 'واژه‌نامه تخصصی ۴ دامنه + فرهنگ اختصارات مرجع', '۷۸'],
          ['پیوست ج', 'پیوست فنی و نمودارهای تکمیلی معماری زیرساخت (کلاستر GPU، استقرار Air-Gap و HA/DR) + پشت جلد', '۷۹–۸۲'],
        ].map(([code, title, pg]) => (
          <div key={code + title} className="flex items-baseline justify-between border-b border-dashed border-slate-200 pb-0.5">
            <span>
              <span className="font-bold text-[#1D4ED8] inline-block w-18 tabular-nums">{code}</span>
              <span className="font-semibold text-[#0B192C]">{title}</span>
            </span>
            <span className="font-bold text-slate-600 tabular-nums">{pg}</span>
          </div>
        ))}
      </div>

      <SectionHeading title="شاخص‌های تراز اول سند تحویل نهایی (در یک نگاه)" />
      <div className="grid grid-cols-3 gap-1.5 text-center mb-2">
        {[
          ['۷ لایه + F0', 'معماری یکپارچه شناخت تا کنش'],
          ['۶۹ ماژول', 'میکروسرویس مستقل در کاتالوگ کامل'],
          ['۱۴ سلول C2', 'فرماندهی موزائیکی خودترمیم‌شونده'],
          ['۹۰ نیازمندی', '۵۰ اطلاعاتی و ۴۰ عملیاتی ممیزی‌پذیر'],
          ['۱۲ م‌ت / ۴۶ هفته', 'بسته Full نرم‌افزاری (شروع از ۳ م‌ت)'],
          ['۶۰.۳۶ م‌ت / ۴۸ هفته', 'بودجه کلان (نرم‌افزار + GPU + OPEX)'],
        ].map(([val, lbl]) => (
          <div key={lbl} className="border border-slate-300 bg-[#F8FAFC] rounded py-1 px-2">
            <div className="text-[10.5pt] font-black text-[#1D4ED8] tabular-nums">{val}</div>
            <div className="text-[7.2pt] font-semibold text-slate-600">{lbl}</div>
          </div>
        ))}
      </div>

      <SectionHeading title="فهرست نمودارهای جلد دوم و پیوست فنی (اشکال ۱۹ تا ۳۲)" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[7.2pt]">
        {[
          ['شکل ۱۹ (ص ۳۱)', 'معماری وب کشتار سه‌گانه (Sanctum Fusion)'],
          ['شکل ۲۰ (ص ۳۵)', 'خط لوله ۸ مرحله‌ای حاکمیت داده و ۶ موتور ذخیره'],
          ['شکل ۲۱ (ص ۳۷)', 'پشته ۷ طبقه میکروسرویس و ۴ الگوی استقرار'],
          ['شکل ۲۲ (ص ۳۹)', 'امنیت ۵ لایه اعتماد صفر و ۴ سطح MLS'],
          ['شکل ۲۳ (ص ۴۱)', 'موتور اجرای دکترین و اثبات صوری Z3'],
          ['شکل ۲۴ (ص ۴۳)', 'ساعت عملیات روزانه و شاخص‌های SLA'],
          ['شکل ۲۵ (ص ۴۴)', 'نردبان تشدید هفت‌سطحی عملیات بحران'],
          ['شکل ۲۶ (ص ۴۵)', 'توزیع ۹۰ نیازمندی در ۸ گروه معماری'],
          ['شکل ۲۷ (ص ۵۵)', 'نمودار گانت نقشه راه و دروازه‌های G0–G6'],
          ['شکل ۲۸ (ص ۵۹)', 'منحنی جریان نقدینگی S-Curve و ترکیب بودجه'],
          ['شکل ۲۹ (ص ۷۹)', 'توپولوژی فیزیکی کلاستر GPU و تفکیک ۳ ناحیه امنیتی'],
          ['شکل ۳۰ (ص ۸۰)', 'زنجیره استقرار آفلاین Signed Harbor و DevSecOps'],
          ['شکل ۳۱ (ص ۸۰)', 'معماری دو سایت Active–Active DWDM و خودترمیم C2'],
          ['شکل ۳۲ (ص ۸۱)', 'بودجه تأخیر مسیر داغ ۳۴۰ms و تقلیل GPU با HJB'],
        ].map(([fig, desc]) => (
          <div key={fig} className="flex items-baseline gap-2 border-b border-slate-100 pb-0.5">
            <span className="font-bold text-[#0F766E] w-21 shrink-0 tabular-nums">{fig}</span>
            <span className="text-slate-700 truncate">{desc}</span>
          </div>
        ))}
      </div>
    </PageFrame>

    {/* صفحه ۵: تشریح منسجم کل پروژه — بخش اول (متن پیوسته و عمیق درباره چیستی، فلسفه و معماری کلان کفیل (KAFIL)) */}
    <PageFrame chapterTitle="تشریح منسجم کل پروژه — بخش اول: چیستی، ضرورت و پارادایم کفیل (KAFIL)" pageNum={5}>
      <ChapterHeading
        num="۰۰"
        title="تشریح جامع پروژه کفیل (KAFIL): مسئله ملی، جهش پارادایمی و معماری یکپارچه"
        subtitle="پژوهش و مهندسی سیستم فرماندهی–کنترل نسل ششم برای تبدیل داده پراکنده به تصمیم پیش‌دستانه و کنش هماهنگ"
      />

      <div className="prose-editorial text-[9.3pt] leading-[1.9] space-y-3 mb-4 text-slate-800">
        <p>
          در اقتصاد سیاسی و امنیت ملی معاصر، تحریم و فشار اقتصادی دیگر یک فهرست ایستا از اسامی یا محدودیت‌های خطی بانکی نیست؛ بلکه به یک <strong>سیستم پیچیده تطبیقی (Complex Adaptive System)</strong> در چارچوب جنگ‌های ترکیبی نسل ششم تبدیل شده است. در چنین محیطی، کنشگر مهاجم به‌صورت هم‌زمان بر گره‌های مالی و کارگزاری‌های بانکی، شبکه‌های کشتیرانی و بیمه دریایی، مسیرهای ترانزیت و لجستیک، گلوگاه‌های فناوری و تجهیزات و همچنین فضای ادراکی–رسانه‌ای بازارها عمل می‌کند تا از طریق هم‌افزایی غیرخطی و اثر پروانه‌ای، نقاط شکست زنجیره تأمین را فعال سازد. تجربه جهانی نشان داده است که ابزارهای مرسوم تحلیل اطلاعات و ردیابی تحریم—از سامانه‌های کشف ارتباط شرکت‌ها تا داشبوردهای هوش تجاری—ذاتاً بر پارادایم <strong>«پرس‌وجو–پاسخ» (Query–Response)</strong> استوارند. این ابزارها پس از وقوع رخداد به کاربر نشان می‌دهند کدام شرکت به کدام بانک متصل بوده یا کدام محموله متوقف شده است؛ یعنی چرخه کاری آن‌ها در لایه گردآوری و همبستگی متوقف می‌شود و فاقد قدرت کشف علّی، طراحی بسته اقدام، شبیه‌سازی اثر پیش از اجرا و فرماندهی هماهنگ عملیاتی هستند.
        </p>

        <p>
          <strong>پروژه کفیل (KAFIL)</strong> برای شکستن قطعی این عدم تقارن طراحی شده است. فلسفه بنیادین این سامانه، برعکس‌کردن پارادایم منفعل و واکنشی به پارادایم <strong>«پیش‌بینی–عمل» (Predict–Act)</strong> است: ماشینی شناختی–عملیاتی که به‌جای انتظار کشیدن برای پرسش تحلیلگر یا بروز بحران در میدان، پیوسته جریان‌های محیطی را رصد کرده و خود پرسش‌های راهبردی می‌آفریند؛ به‌جای نمایش جدول‌های خام، علت ریشه‌ای تهدید و مدل ادراک دشمن را کشف می‌کند؛ به‌جای توقف در سطح گزارش، بسته‌های ترکیبی اقدام را با تضمین آماری طراحی می‌نماید؛ و پیش از صدور هر فرمانی، پیامد اقتصادی، حقوقی و روانی آن را در دوقلوی دیجیتال صد میلیون عاملی می‌آزماید تا کشور از موضع دفاع پرهزینه به ابتکار عمل پیش‌دستانه دست یابد.
        </p>

        <p>
          ساختار مهندسی کفیل (KAFIL) برای تحقق این جهش، بر پایه <strong>هفت لایه پیوسته (L1 تا L7)</strong> با مجموع <strong>۶۹ ماژول تخصصی</strong> بر فراز یک بزرگراه داده همگانی موسوم به <strong>بستر داده مشترک (Common Data Fabric / F0)</strong> شکل گرفته است. در این معماری، هیچ‌گونه ارتباط جزیره‌ای یا پردازش دسته‌ای (Batch) با تأخیر بالا وجود ندارد؛ تمامی نه جریان زنده داده در لایه L1 از طریق گذرگاه جریان‌محور F0 به گراف‌های دانش زمان‌مند در لایه L2، موتور کشف علّی عصب–نمادین و آینه چهارسطحی دشمن در لایه L3، سنتز خودکار گزینه‌های اقدام در لایه L4، آزمون‌های پایداری تحت عدم‌قطعیت عمیق در لایه L5، موتور شبیه‌سازی میدان–میانگین و بازی چندعاملی در لایه L6 و در نهایت به فرماندهی موزائیکی ۱۴ سلولی در لایه L7 پیوند می‌خورند.
        </p>
      </div>

      <SectionHeading title="سه ستون تضمین مهندسی، شفافیت ممیزی‌پذیر و حاکمیت انسانی در طراحی کفیل (KAFIL)" />
      <div className="grid grid-cols-3 gap-3 text-[8pt]">
        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2.5 bg-[#F8FAFC]">
          <div className="font-extrabold text-[#0B192C] mb-1">۱. حذف جعبه‌سیاه با دفتر Merkle</div>
          <p className="prose-editorial text-[7.9pt] text-slate-700 leading-relaxed">
            هر فرضیه تحلیلی و هر فرمان عملیاتی با هش تغییرناپذیر در <strong>Merkle Evidence Ledger</strong> به اسناد خام اولیه، وزن ضرایب SHAP و بازه اطمینان هم‌نهشت ۹۵٪ متصل است تا هیچ خروجی غیرقابل ممیزی صادر نشود.
          </p>
        </div>
        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] rounded p-2.5 bg-[#F8FAFC]">
          <div className="font-extrabold text-[#0B192C] mb-1">۲. حاکمیت انسانی و دکترین صوری Z3</div>
          <p className="prose-editorial text-[7.9pt] text-slate-700 leading-relaxed">
            ماشین هرگز به‌طور خودکار اقدام قهری اجرا نمی‌کند؛ هر گزینه پیش از نمایش باید از دروازه ریاضی <strong>Doctrine-as-Code (Z3)</strong> عبور کرده و سپس تنها با امضای رمزنگاری‌شده فرمانده انسانی (HITL) ابلاغ شود.
          </p>
        </div>
        <div className="border border-slate-300 border-t-2 border-t-[#B45309] rounded p-2.5 bg-[#F8FAFC]">
          <div className="font-extrabold text-[#0B192C] mb-1">۳. استقلال کامل و استقرار Air-Gap</div>
          <p className="prose-editorial text-[7.9pt] text-slate-700 leading-relaxed">
            تمامی ۶۹ ماژول، مدل‌های هوش مصنوعی و پشته امنیتی <strong>Zero-Trust + رمزنگاری پسا‌کوانتومی</strong> با ۱۰۰٪ مالکیت سورس‌کد بدون وابستگی به لایسنس خارجی و آماده استقرار در محیط ایزوله سطح ۴ تحویل می‌گردند.
          </p>
        </div>
      </div>
    </PageFrame>

    {/* صفحه ۶: تشریح منسجم کلان — بخش دوم (چرخه زنده عملیات از سیگنال تا فرماندهی و بسته‌های استقرار) */}
    <PageFrame chapterTitle="تشریح منسجم کل پروژه — بخش دوم: چرخه زنده عملیات، ۴ حلقه کنترلی و مسیر تحویل" pageNum={6}>
      <ChapterHeading
        num="۰۰"
        title="سامانه کفیل (KAFIL) در عمل چگونه کار می‌کند؟ از دریافت اولین سیگنال تا کالیبراسیون میدان"
        subtitle="روایت پیوسته یک چرخه کامل تصمیم‌سازی و فرماندهی، سازوکار ۴ حلقه پایداری و نقشه تملک تدریجی سیستم"
      />

      <div className="prose-editorial text-[9.2pt] leading-[1.88] space-y-2.5 mb-3.5 text-slate-800">
        <p>
          برای لمس کارکرد واقعی <strong>کفیل (KAFIL)</strong>، یک رخداد عملیاتی عادی در ساعت ۰۶:۱۴ بامداد را دنبال می‌کنیم: در این لحظه تغییر نامحسوسی در الگوی پرس‌وجوی کارگزاری‌های یک بانک در کشور ثالث هم‌زمان با انتشار پیش‌نویس یک سند مقرراتی در منابع باز حقوقی (OSINT) و تغییر مسیر ناگهانی دو شناور فله‌بر در رصد راداری و خودکار دریایی (SAR/AIS) پدیدار می‌شود. در نخستین گام، <strong>لایه گردآوری هوشمند (L1)</strong> که به‌صورت تمام‌جریان به نه منبع اطلاعاتی متصل است، رویدادها را از گذرگاه Kafka با قراردادهای سخت‌گیرانه Avro دریافت می‌کند؛ سپس موتور <em>استنتاج فعال (Active Inference)</em> تشخیص می‌دهد این هم‌زمانی دارای ارزش اطلاعاتی (VOI) بالایی است و بی‌آنکه منتظر دستور اپراتور بماند، بسامد رصد ماهواره‌ای و مالی آن کریدور را افزایش می‌دهد.
        </p>

        <p>
          کمتر از صد میلی‌ثانیه بعد، داده‌های پالایش‌شده روی <strong>بزرگراه داده F0</strong> وارد <strong>لایه همجوشی (L2)</strong> می‌شوند. الگوریتم‌های حل هویت احتمالی (Fellegi-Sunter و شبکه‌های عصبی گرافی) دو شرکت پوششی تازه‌تأسیس در دو حوزه قضایی متفاوت را به یک ذی‌نفع واحد پیوند می‌دهند، تحلیل توپولوژیک فراگراف‌ها (TDA) یک چرخه تسویه پنهان سه‌ضلعی را آشکار می‌کند و هفت گراف دانش زمان‌مند در پایگاه داده گرافی به‌روزرسانی می‌شوند. در <strong>لایه تولید دانش (L3)</strong>، استنتاج‌گر عصب–نمادین (KG-RAG بدون امکان توهم) همراه با حساب مداخله‌ای <em>Do-Calculus</em> طی کمتر از پانزده ثانیه فرضیه‌ای مستند با زنجیره کامل شواهد صادر می‌کند: «احتمال ۷۸ درصد برای اعمال محدودیت هدفمند روی کریدور تسویه X طی ۱۴ روز آینده»؛ و هم‌زمان <strong>آینه ۴ سطحی دشمن</strong> مشخص می‌سازد کدام بخش از تردد لجستیکی ما برای حسگرهای رقیب رؤیت‌پذیر شده است.
        </p>

        <p>
          از این نقطه به بعد، ابتکار عمل راهبردی آغاز می‌شود. <strong>لایه تصمیم (L4)</strong> با استفاده از ۳۳ الگوی مقابله و شبکه وظایف سلسله‌مراتبی، بسته‌های ترکیبی اقدام—شامل جابه‌جایی بخشی از تسویه به ریل کالایی (سلول C5)، تغییر مسیر ناوگان (C3) و آماده‌سازی سپر حقوقی (C7)—را تولید کرده و در شش فیلتر وزن‌دار MCDM همراه با بازه اطمینان هم‌نهشت ۹۵٪ رتبه‌بندی می‌کند. <strong>لایه طرح‌ریزی (L5)</strong> بسته‌های برگزیده را در برابر ده‌ها شوک ناشناخته (Info-Gap و PRIM) می‌سنجد و <strong>دوقلوی دیجیتال ۵ لایه (L6)</strong> با تقلیل رفتار صد میلیون بنگاه و عامل اقتصادی به معادلات میدان–میانگین HJB و خودبازی چهار جناحه MARL، اثر دقیق بر نرخ ارز، تورم و واکنش بانک‌های ثالث را پیش از اجرا محاسبه می‌کند. سرانجام فرمانده با مشاهده شواهد و نتیجه شبیه‌سازی، دستور را امضا کرده و <strong>لایه فرماندهی موزائیکی (L7)</strong> نیت واحد را میان <strong>۱۴ سلول مستقل (C1–C14)</strong> توزیع می‌نماید تا سامانه ضمن حفظ انعطاف خودترمیم زیر پنج ثانیه، از نظر اقتصادی، اجرایی و مهندسی در چهار بسته نرم‌افزاری (۳ تا ۱۲ میلیارد تومان در ۱۲ تا ۴۶ هفته) یا طرح کلان ملی همراه با سخت‌افزار و بهره‌برداری (۶۰.۳۶ میلیارد تومان در ۴۸ هفته) به‌صورت فازبندی‌شده و با ارزش‌آفرینی از فاز نخست تحویل گردد.
        </p>
      </div>

      <SectionHeading title="چهار حلقه کنترلی و تضمین پایداری پیش از اجرا تا پس از عملیات" />
      <div className="grid grid-cols-2 gap-2.5 text-[7.8pt]">
        {[
          ['۱. دروازه دکترین صوری (Doctrine-as-Code / Z3)', 'پیش از نمایش فرمان نهایی، حل‌گر SMT/Z3 در زیر ۵۰ میلی‌ثانیه ۵ خط قرمز حاکمیتی (از جمله حفاظت دارو/غذا و تناسب پاسخ) را اثبات ریاضی می‌کند تا تعارض حقوقی رخ ندهد.'],
          ['۲. فرماندهی موزائیکی ۱۴ سلولی و بازیابی ۵ ثانیه‌ای', 'پس از امضای دیجیتال فرمانده انسانی، نیت واحد روی کانال‌های تفکیک‌شده F0 به سلول‌های C1 تا C14 می‌رسد؛ با مسدود شدن هر کانال، بار کاری زیر ۵ ثانیه بین سلول‌های مکمل توزیع می‌شود.'],
          ['۳. مدیریت سایبرنتیک ردپا (Von Foerster Loop)', 'ماژول M7-C اثر دیده‌شدن کنش سلول‌های ما توسط حسگرهای رقیب را تحلیل کرده و هم‌زمان اقدامات فریب و پراکندگی ترافیک مالی را برای گمراه‌سازی رقیب تنظیم می‌کند.'],
          ['۴. حلقه کالیبراسیون واقعیت (Bayesian Feedback)', 'تفاوت میان اثر پیش‌بینی‌شده در دوقلوی دیجیتال و داده واقعی میدان (موضوع فیدبک دلتا روی F0) به‌طور خودکار خطای MAPE دوقلو را به زیر ۱۴٪ رسانده و وزن ۶ فیلتر MCDM را بازآموزی می‌کند.'],
        ].map(([t, d]) => (
          <div key={t} className="border border-slate-300 rounded p-2.5 bg-[#F8FAFC]">
            <div className="font-extrabold text-[#1D4ED8] mb-0.5">{t}</div>
            <p className="prose-editorial text-[7.7pt] text-slate-700 leading-snug">{d}</p>
          </div>
        ))}
      </div>
    </PageFrame>

    {/* صفحه ۷: فصل ۰۰ — خلاصه اجرایی تحویل */}
    <PageFrame chapterTitle="فصل ۰۰ — خلاصه اجرایی تحویل: پارادایم نوین و بسته‌های قیمتی" pageNum={7}>
      <ChapterHeading
        num="۰۰"
        title="خلاصه اجرایی"
        subtitle="پاسخ راهبردی نسل ششم به سیستم پیچیده تطبیقی تحریم و جنگ ترکیبی اقتصادی"
      />

      <p className="prose-editorial text-[9.1pt] mb-2.5">
        در عصر جنگ‌های ترکیبی نسل ششم، تحریم از یک «ابزار فشار اقتصادی» به یک <strong>سیستم پیچیده تطبیقی</strong> تبدیل شده است. <strong>کفیل (KAFIL)</strong> برای پاسخ به این تحول طراحی شده — یک سامانه فرماندهی–کنترل راهبردی که چرخه کامل اطلاعاتی–عملیاتی را از گردآوری داده تا تصمیم، طرح‌ریزی، شبیه‌سازی و فرماندهی پوشش می‌دهد.
      </p>

      <div className="grid grid-cols-4 gap-2.5 mb-3 text-center">
        {[
          ['۷', 'لایه معماری (+ F0)'],
          ['۶۹', 'ماژول تخصصی'],
          ['۱۴', 'سلول Mosaic C2'],
          ['۴۶', 'هفته توسعه نرم‌افزار'],
        ].map(([v, l]) => (
          <div key={l} className="border border-slate-300 bg-[#F8FAFC] rounded py-2 px-2">
            <div className="text-[18pt] font-black text-[#1D4ED8] leading-none mb-1 tabular-nums">{v}</div>
            <div className="text-[7.7pt] font-bold text-slate-600">{l}</div>
          </div>
        ))}
      </div>

      <SectionHeading title="پارادایم نوین: معکوس‌سازی «پرس‌وجو–پاسخ» به «پیش‌بینی–عمل»" />
      <p className="prose-editorial text-[8.9pt] mb-2.5">
        ابزارهای سنتی در حوزه تحریم بر پارادایم «پرس‌وجو–پاسخ» استوارند. کفیل (KAFIL) این پارادایم را معکوس می‌کند: <strong>«پیش‌بینی–عمل»</strong>. این سامانه نه منتظر پرسش می‌ماند، که خودش سؤال می‌سازد؛ نه داده را نمایش می‌دهد، که دانش تولید می‌کند؛ نه گزارش می‌دهد، که گزینه اقدام می‌آفریند.
      </p>

      <SectionHeading title="خلاصه بسته‌های قیمت‌گذاری نرم‌افزار و تحویل تدریجی" />
      <table className="w-full border-collapse text-[7.8pt] mb-2.5">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right w-24">بسته</th>
            <th className="p-1.5 text-center w-24">قیمت</th>
            <th className="p-1.5 text-center w-18">مدت</th>
            <th className="p-1.5 text-right">آنچه مشتری از روز اول تحویل می‌گیرد</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {COMMERCIAL_PACKAGES.map((pkg) => (
            <tr key={pkg.id} className={pkg.recommended ? 'bg-amber-50/50' : ''}>
              <td className="p-1.5 font-black text-slate-900">{pkg.name}</td>
              <td className="p-1.5 text-center font-bold text-[#1D4ED8]">{pkg.priceLabel}</td>
              <td className="p-1.5 text-center font-semibold">{pkg.durationLabel}</td>
              <td className="p-1.5 text-slate-700">{pkg.dayOneSummary}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <SectionHeading title="خلاصه مزیت رقابتی در برابر رقیب خارجی" />
      <table className="w-full border-collapse text-[7.8pt] mb-2.5">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right w-40">بُعد مقایسه</th>
            <th className="p-1.5 text-right w-48">کفیل (KAFIL)</th>
            <th className="p-1.5 text-right">رقیب خارجی</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          <tr><td className="p-1.5 font-bold">قیمت (Full)</td><td className="p-1.5 font-bold text-[#1D4ED8]">۱۲ میلیارد تومان (طرح کلان سخت‌افزاری ۶۰.۳۶ م‌ت)</td><td className="p-1.5 text-slate-600">۵۰–۸۰ میلیارد تومان</td></tr>
          <tr><td className="p-1.5 font-bold">مدت اجرا</td><td className="p-1.5 font-bold text-[#1D4ED8]">۴۶ هفته (توسعه) / ۴۸ هفته (با سخت‌افزار)</td><td className="p-1.5 text-slate-600">۷۸–۱۰۴ هفته</td></tr>
          <tr><td className="p-1.5 font-bold">مالکیت کد</td><td className="p-1.5 font-bold text-emerald-800">۱۰۰٪ مشتری بدون وابستگی</td><td className="p-1.5 text-slate-600">لایسنس محدود</td></tr>
          <tr><td className="p-1.5 font-bold">Mosaic C2 اقتصادی و دوقلوی دیجیتال</td><td className="p-1.5 font-bold text-emerald-800">دارد (۱۴ سلول + ۵ لایه دوقلو)</td><td className="p-1.5 font-bold text-rose-700">ندارد</td></tr>
        </tbody>
      </table>

      <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-[#F8FAFC] rounded p-2.5 text-[8pt] text-slate-800">
        <div className="font-black text-[#B45309] mb-0.5">توصیه اجرایی ما:</div>
        <span className="font-editorial">با توجه به فلسفه «ارزش از فاز اول»، پیشنهاد اصلی ما <strong>بسته Analysis (۵ میلیارد تومان)</strong> است — که در ۲۰ هفته، یک موتور دانش زنده به مشتری تحویل می‌دهد. اگر مشتری خواهان دیدگاه کامل باشد، <strong>بسته Full (۱۲ میلیارد تومان)</strong> مسیر کامل ۴۶ هفته‌ای است.</span>
      </div>
    </PageFrame>

    {/* صفحه ۸: فصل ۰۰–ب — کالبدشکافی ۸ طبقه ورودی ← پردازش ← خروجی */}
    <PageFrame chapterTitle="فصل ۰۰–ب — کالبدشکافی ۸ طبقه ورودی تا خروجی و انسجام ۶۹ ماژول" pageNum={8}>
      <ChapterHeading
        num="۰۰"
        title="کالبدشکافی کامل زنجیره کارکرد کل سیستم: ورودی ← پردازش ← خروجی"
        subtitle="نقشه جریان تبدیل داده خام به دانش علّی، شبیه‌سازی پیش‌دستانه و اقدام هماهنگ ۱۴ سلولی در ۸ طبقه"
      />

      <SectionHeading title="زنجیره تبدیل مهندسی در تمام ۸ طبقه معماری (F0 و L1 تا L7)" />
      <table className="w-full border-collapse text-[8pt] mb-4">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-2 text-right w-14">طبقه</th>
            <th className="p-2 text-right w-40">مأموریت و تعداد ماژول</th>
            <th className="p-2 text-right">ورودی ← منطق تبدیل و الگوریتم هسته ← خروجی عملیاتی</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {[
            ['F0', 'بزرگراه داده و دفتر شواهد', 'رویدادهای Avro ← اعتبارسنجی اسکیما و هش Merkle SHA-3 ← بردار حالت–موجودیت یکتا روی ۶ پایگاه داده'],
            ['L1', 'گردآوری هوشمند (۱۲ ماژول)', '۹ جریان مالی، گمرکی، SAR/AIS و OSINT ← هدایت Active Inference (VOI) ← پیام‌های پالایش‌شده زیر ۱۰۰ms'],
            ['L2', 'همجوشی و ۷ گراف (۱۰ ماژول)', 'جریان‌های نرمال L1 ← حل هویت Fellegi-Sunter و توپولوژی فراگرافی TDA ← تصویر عملیاتی مشترک و ماتریس ۳۰/۹۰/۱۸۰'],
            ['L3', 'کشف علّی و آینه (۱۰ ماژول)', '۷ گراف زمان‌مند ← KG-RAG بدون توهم + Do-Calculus + آینه ۴ سطحی ← فرضیه‌های مستند و ۳۳ الگوی مقابله'],
            ['L4', 'تصمیم و سنتز COA (۹ ماژول)', 'فرضیه‌های L3 ← مولد HTN + شش فیلتر MCDM + پیش‌بینی هم‌نهشت ۹۵٪ ← بسته‌های رتبه‌بندی‌شده با شاخص DSI'],
            ['L5', 'عدم‌قطعیت عمیق (۸ ماژول)', 'بسته‌های کاندید L4 ← پسنگر، مولد سناریوی حدی و آزمون Info-Gap/PRIM ← استراتژی مقاوم برابر شوک ناشناخته'],
            ['L6', 'دوقلوی دیجیتال (۱۰ ماژول)', 'طرح‌های مقاوم L5 ← هم‌افزایی ۵ لایه ABM/SD/GNN و معادلات HJB + بازی ۴ جناحه MARL ← اثر ضدواقع پیش از اجرا'],
            ['L7', 'فرماندهی موزائیکی (۱۰ ماژول)', 'نیت امضاشده فرمانده ← تایید دروازه صوری دکترین Z3 + وب کشتار سه‌گانه ← اجرای ۱۴ سلول با خودترمیمی زیر ۵ ثانیه'],
          ].map(([l, m, flow]) => (
            <tr key={l}>
              <td className="p-2 font-mono font-black text-[#1D4ED8]" dir="ltr">{l}</td>
              <td className="p-2 font-bold text-[#0B192C]">{m}</td>
              <td className="p-2 text-slate-700 leading-relaxed">{flow}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border border-slate-300 border-t-2 border-t-[#0B192C] bg-[#F8FAFC] rounded p-3 text-[8.3pt] mb-3">
        <div className="font-extrabold text-[#0B192C] mb-1">انسجام عمودی و هم‌افزایی ۶۹ ماژول بر فراز گذرگاه F0</div>
        <p className="prose-editorial text-[8.3pt] text-slate-700 leading-relaxed">
          برخلاف سامانه‌های تک‌منظوره، هر لایه خروجی خود را با فرمت رویدادهای استاندارد روی باس Kafka مشترک قرار می‌دهد تا بدون تاخیر بچی، تمام زنجیره تصمیم در کمتر از ۵ دقیقه و اجرای تاکتیکی در کمتر از ۵ ثانیه همگام‌سازی شوند. هیچ سرویسی به پایگاه داده سرویس دیگر دسترسی مستقیم ندارد و هر پیام با امضای سرویس (mTLS + SPIFFE) و شناسه ردیابی OpenLineage همراه است.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-[7.8pt]">
        <div className="border border-slate-300 rounded p-2.5 bg-white">
          <div className="font-bold text-[#1D4ED8] mb-0.5">کالبد داده (۴ لایه اول)</div>
          <div className="text-slate-700">تبدیل ۹ جریان خام و ناهمگون به دانش علّی مستند و گراف‌های زمان‌مند در لایه‌های L1–L3 روی ستون فقرات F0.</div>
        </div>
        <div className="border border-slate-300 rounded p-2.5 bg-white">
          <div className="font-bold text-[#B45309] mb-0.5">مغز راهبردی (L4–L6)</div>
          <div className="text-slate-700">خلق گزینه‌های اقدام، آزمون در برابر قوهای سیاه و آزمایش پیامد در دوقلوی ۵ لایه اقتصاد پیش از هر حرکت واقعی.</div>
        </div>
        <div className="border border-slate-300 rounded p-2.5 bg-white">
          <div className="font-bold text-[#0F766E] mb-0.5">بازوی اجرا (L7)</div>
          <div className="text-slate-700">فرماندهی نیت‌محور بر ۱۴ سلول مستقل با دروازه اثبات صوری Z3، مدیریت ردپا و بازخورد بیزین میدان.</div>
        </div>
      </div>
    </PageFrame>

    {/* صفحه ۹: فصل ۰۱ — چشم‌انداز، مأموریت، اصول طراحی، دامنه و ارزش‌های بنیادین */}
    <PageFrame chapterTitle="فصل ۰۱ — چشم‌انداز، مأموریت، اصول هشت‌گانه و ارزش‌های بنیادین" pageNum={9}>
      <ChapterHeading
        num="۰۱"
        title="چشم‌انداز و مأموریت: اصول طراحی، محدوده سامانه و ارزش‌های بنیادین"
        subtitle="چارچوب کلان طراحی کفیل (KAFIL) و خط‌مشی حاکم بر تمام ۶۹ ماژول"
      />

      <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-[#F8FAFC] rounded p-2.5 mb-2.5 text-[8.6pt]">
        <div className="font-black text-[#1D4ED8] mb-0.5">بیانیه مأموریت کفیل (KAFIL):</div>
        <div className="font-editorial font-semibold text-[#0B192C] leading-relaxed">
          تبدیل داده‌های چنددامنه‌ای به دانش، تصمیم، سناریو، شبیه‌سازی و فرماندهی — در حوزه تحریم، ضدتحریم و جنگ‌های ترکیبی اقتصادی.
        </div>
      </div>

      <SectionHeading title="۱.۲. اصول هشت‌گانه مهندسی و طراحی" />
      <table className="w-full border-collapse text-[7.6pt] mb-2.5">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="py-1 px-1.5 text-center w-8">#</th>
            <th className="py-1 px-1.5 text-right w-34">اصل معماری</th>
            <th className="py-1 px-1.5 text-right">تجلی و پیاده‌سازی دقیق در معماری کفیل (KAFIL)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {[
            ['۱', 'لایه‌ای (Layered)', 'هفت لایه مستقل با واسط‌های صریح gRPC و Kafka و قابلیت ارتقای هر بخش بدون اختلال'],
            ['۲', 'جریان‌محور (Streaming)', 'پردازش پیوسته بدون بچ؛ حالت سامانه و بردار موجودیت همواره زیر ۱۰۰ms به‌روز است'],
            ['۳', 'اعتماد صفر (Zero-Trust)', 'احراز هویت چندلایه سخت‌افزاری، رمزنگاری متقابل mTLS سرتاسری و خردجداسازی سرویس‌ها'],
            ['۴', 'توضیح‌پذیری ممیزی‌شده', 'هر فرضیه و توصیه با زنجیره شواهد خام، ضرایب SHAP و بازه اطمینان هم‌نهشت ۹۵٪'],
            ['۵', 'انسان-در-حلقه (HITL)', 'تصمیم نهایی منحصراً انسانی است؛ ماشین گزینه‌های رتبه‌بندی‌شده را با شواهد تولید می‌کند'],
            ['۶', 'ضدشکنندگی تطبیقی', 'هر شوک میدانی یا خطای پیش‌بینی به داده آموزشی برای کالیبراسیون دوقلو تبدیل می‌شود'],
            ['۷', 'ماژولار پلاگ‌اندپلی', 'همه ۶۹ ماژول با قراردادهای داده استاندارد (Data Contracts) قابل جایگزینی و توسعه‌اند'],
            ['۸', 'حاکمیت داده و ایزولاسیون', 'استقلال کامل فنی، رمزنگاری در حال انتقال/سکون و توان استقرار در محیط Air-Gap سطح ۴'],
          ].map(([n, t, d]) => (
            <tr key={n}>
              <td className="py-1 px-1.5 text-center font-bold text-[#1D4ED8]">{n}</td>
              <td className="py-1 px-1.5 font-bold text-slate-900">{t}</td>
              <td className="py-1 px-1.5 text-slate-700">{d}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <SectionHeading title="۱.۳. مرزبندی دقیق دامنه سامانه (در محدوده در برابر خارج از محدوده)" />
      <div className="grid grid-cols-2 gap-2.5 mb-2.5 text-[7.7pt]">
        <div className="border border-emerald-200 bg-emerald-50/40 rounded-lg p-2">
          <div className="font-extrabold text-emerald-900 mb-1">در محدوده مأموریت</div>
          <ul className="space-y-0.5 text-slate-700 pr-4 list-disc">
            <li>پایش و تحلیل چنددامنه‌ای و هشدار زودهنگام</li>
            <li>همجوشی داده و ساخت گراف دانش زمان‌مند</li>
            <li>تولید دانش، فرضیه علّی و آینه دشمن</li>
            <li>تصمیم‌سازی (COA) و سناریوسازی DMDU</li>
            <li>شبیه‌سازی در دوقلوی دیجیتال و پیش‌بینی اثر</li>
            <li>فرماندهی و کنترل موزائیکی ۱۴ سلولی</li>
          </ul>
        </div>
        <div className="border border-rose-200 bg-rose-50/40 rounded-lg p-2">
          <div className="font-extrabold text-rose-900 mb-1">خارج از محدوده (خطوط قرمز غیرقابل تخطی)</div>
          <ul className="space-y-0.5 text-slate-700 pr-4 list-disc">
            <li>اجرای خودکار اقدامات قهری بدون امضای فرمانده</li>
            <li>مداخله تخریبی مستقیم در سیستم‌های خارجی یا آسیب غیرنظامی</li>
            <li>دستکاری غیرقانونی داده یا صدور ادعای فاقد زنجیره شواهد</li>
            <li>تصمیم‌گیری خودکار بدون انسان در حلقه تصمیم</li>
          </ul>
        </div>
      </div>

      <SectionHeading title="۱.۵. پنج ارزش بنیادین حاکم بر سامانه" />
      <div className="grid grid-cols-5 gap-1.5 text-[7.6pt]">
        {[
          ['۱. حاکمیت', 'همه تصمیم‌ها با معیار حفظ حاکمیت ملی سنجیده می‌شوند.'],
          ['۲. مشروعیت', 'همه اقدامات از فیلتر مشروعیت حقوقی عبور می‌کنند.'],
          ['۳. تناسب', 'شدت پاسخ با شدت تهدید کاملاً متناسب است.'],
          ['۴. برگشت‌پذیری', 'همه اقدامات دارای گزینه بازگشت (Plan B) هستند.'],
          ['۵. شفافیت داخلی', 'همه تصمیمات ثبت و قابل حسابرسی هستند.'],
        ].map(([t, d]) => (
          <div key={t} className="border border-slate-200 rounded p-1.5 bg-slate-50">
            <div className="font-bold text-slate-900 mb-0.5">{t}</div>
            <div className="text-slate-600 leading-snug">{d}</div>
          </div>
        ))}
      </div>
    </PageFrame>

    {/* صفحه ۱۰: فصل ۰۱ — ذی‌نفعان، تشبیه پایگاه نظامی و پایه‌های علمی لبه */}
    <PageFrame chapterTitle="فصل ۰۱ — ماتریس ذی‌نفعان، معماری به زبان ساده و مرز علمی" pageNum={10}>
      <ChapterHeading
        num="۰۱"
        title="۱.۴ تا ۱.۶. ذی‌نفعان ۷گانه، تشبیه پایگاه نظامی مدرن و ۵ پایه علمی لبه"
        subtitle="نقشه دسترسی نقش‌های سازمانی به لایه‌های F0 تا L7 و زبان ساده معماری"
      />

      <SectionHeading title="ماتریس دسترسی هفت نقش سازمانی به لایه‌های معماری (RBAC + ABAC)" />
      <table className="w-full border-collapse text-[7.7pt] mb-2.5">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="py-1 px-1.5 text-right w-34">نقش سازمانی</th>
            <th className="py-1 px-1.5 text-right">نیاز اصلی و مأموریت تخصصی کاربر</th>
            {['F0', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7'].map((c) => (
              <th key={c} className="py-1 px-1 text-center w-8 font-mono">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {STAKEHOLDER_ROLES.map((s) => (
            <tr key={s.role}>
              <td className="py-1 px-1.5 font-bold text-slate-900">{s.role}</td>
              <td className="py-1 px-1.5 text-slate-600">{s.need}</td>
              {s.layers.map((has, i) => (
                <td key={i} className="py-1 px-1 text-center">
                  <span
                    className={`inline-block w-4 h-4 leading-4 rounded text-[7.5pt] font-bold ${
                      has ? 'bg-[#1D4ED8] text-white' : 'bg-slate-100 text-slate-300'
                    }`}
                  >
                    {has ? '✓' : '–'}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <SectionHeading title="۱.۶. معماری به زبان ساده (تشبیه کفیل (KAFIL) به یک پایگاه نظامی مدرن)" />
      <div className="grid grid-cols-2 gap-1.5 mb-2.5 text-[7.7pt]">
        {[
          ['L1 (گردآوری)', 'دیده‌بان‌ها و ماهواره‌ها — آنچه در دنیا می‌گذرد را می‌بینند و سیگنال می‌فرستند.'],
          ['L2 (همجوشی)', 'مرکز تحلیل تصاویر و اطلاعات — داده‌های خام پراکنده را به یک تصویر واحد عملیاتی تبدیل می‌کند.'],
          ['L3 (دانش)', 'اتاق فکر راهبردی — از دل تصویر، معنا، علت و الگوهای پنهان را استخراج می‌کند.'],
          ['L4 (تصمیم)', 'ستاد عملیات — گزینه‌های اقدام بدیع می‌سازد و با ۶ معیار وزن‌دار ارزیابی می‌کند.'],
          ['L5 (طرح‌ریزی)', 'اتاق نقشه و آینده‌پژوهی — سناریوهای جایگزین می‌بافد و استحکام طرح را می‌سنجد.'],
          ['L6 (شبیه‌سازی)', 'میدان تمرین مجازی — قبل از اجرای واقعی در میدان، همه آثار تحریم و ضدتحریم را می‌آزماید.'],
          ['L7 (فرماندهی)', 'اتاق جنگ و کنترل — تصمیم نهایی فرمانده گرفته می‌شود و دستورکار به ۱۴ سلول صادر می‌گردد.'],
        ].map(([l, desc]) => (
          <div key={l} className="border border-sky-200 bg-sky-50/40 rounded px-2.5 py-1.5">
            <span className="font-bold text-[#0B192C]">{l}: </span>
            <span className="text-slate-700">{desc}</span>
          </div>
        ))}
      </div>

      <SectionHeading title="پنج پایه علمی–پژوهشی لبه مرز دانش در معماری کفیل (KAFIL)" />
      <div className="grid grid-cols-2 gap-1.5 text-[7.6pt]">
        {[
          ['۱. استنتاج فعال و همولوژی پایدار (Active Inference & TDA)', 'کمینه‌سازی انرژی آزاد برای هدایت خودکار حسگرها در L1 و کشف کارتل‌های پنهان با توپولوژی فراگرافی و شیف تئوری در L2.'],
          ['۲. استنتاج عصب–نمادین علّی (Neuro-Symbolic SCM)', 'ترکیب مدل‌های زبانی لنگرانداخته روی گراف (KG-RAG) با حساب مداخله‌ای دو-کلکولوس برای حذف کامل توهم و کشف علت واقعی.'],
          ['۳. پیش‌بینی هم‌نهشت و تصمیم‌گیری عمیق (Conformal DMDU)', 'تولید بازه‌های اطمینان دارای ضمانت ریاضی ۹۵٪ در L4 و بهینه‌سازی Min-Max Regret / Info-Gap برابر شوک‌های غیرخطی در L5.'],
          ['۴. معادلات میدان–میانگین و بازی‌های MARL (HJB + QMIX)', 'فشرده‌سازی رفتار ۱۰۰ میلیون بنگاه در قالب PDE پیوسته به‌همراه یادگیری تقویتی ۴ جناحه برای کشف استراتژی‌های نوظهور ضدتحریم در L6.'],
        ].map(([t, d]) => (
          <div key={t} className="border border-slate-200 rounded p-2 bg-slate-50">
            <div className="font-bold text-slate-900 mb-0.5">{t}</div>
            <div className="text-slate-600 leading-snug">{d}</div>
          </div>
        ))}
      </div>
    </PageFrame>

    {/* صفحه ۱۱: فصل ۰۲ — مسئله بنیادین، شکاف ابزارها، ماتریس رقبا و خندق دفاعی */}
    <PageFrame chapterTitle="فصل ۰۲ — مسئله و راه‌حل: عدم تقارن معماری و ماتریس رقبا" pageNum={11}>
      <ChapterHeading
        num="۰۲"
        title="مسئله و راه‌حل: تحلیل سیستم پیچیده تحریم و برتری پارادایمی کفیل (KAFIL)"
        subtitle="چرا ابزارهای فعلی کافی نیستند و چگونه خندق دفاعی پیش‌بینی–عمل ایجاد می‌شود"
      />

      <div className="grid grid-cols-12 gap-3 mb-2.5 text-[7.7pt]">
        <div className="col-span-5 border border-slate-300 rounded p-2.5 bg-[#F8FAFC]">
          <div className="font-bold text-slate-900 mb-1">۲.۱. پنج ویژگی سیستم پیچیده تطبیقی تحریم</div>
          <ul className="space-y-1 text-slate-700 pr-4 list-disc">
            <li>دارای <strong>حلقه‌های بازخورد مثبت و منفی</strong> است</li>
            <li>معماری <strong>شبکه‌ای چندلایه</strong> دارد</li>
            <li><strong>عوامل خودمختار</strong> (الگوریتم‌ها، بانک‌ها) در آن فعال‌اند</li>
            <li><strong>پویایی غیرخطی</strong> دارد (اثر پروانه‌ای، آستانه‌های شکست)</li>
            <li>بُعد <strong>شناختی–ادراکی</strong> آن با بُعد مادی درهم‌تنیده است</li>
          </ul>
        </div>

        <div className="col-span-7">
          <div className="font-bold text-slate-900 mb-1 text-[8.2pt]">۲.۲. شکاف بنیادین ابزارهای موجود جهان</div>
          <table className="w-full border-collapse text-[7.6pt]">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300">
                <th className="p-1 text-right">نیاز واقعی</th>
                <th className="p-1 text-right">وضعیت ابزارهای موجود</th>
                <th className="p-1 text-center w-14">شکاف</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[
                ['پیش‌بینی تحریم‌های آینده', 'فقط پس از وقوع گزارش می‌دهند', 'کامل'],
                ['تولید گزینه اقدام (COA)', 'فقط داده را نمایش می‌دهند', 'کامل'],
                ['شبیه‌سازی سناریو و دوقلو', 'فاقد قابلیت شبیه‌سازی', 'کامل'],
                ['کشف علّی (SCM)', 'فقط همبستگی را نشان می‌دهند', 'کامل'],
                ['فرماندهی موزائیکی', 'معماری سلسله‌مراتبی سنتی', 'کامل'],
              ].map(([need, status, gap]) => (
                <tr key={need}>
                  <td className="p-1 font-bold text-slate-900">{need}</td>
                  <td className="p-1 text-slate-600">{status}</td>
                  <td className="p-1 text-center font-bold text-rose-800 bg-rose-50">{gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="border border-rose-300 border-t-2 border-t-[#9F1239] bg-rose-50/40 rounded p-2.5 mb-2.5 text-[8pt] text-rose-950">
        <div className="font-black mb-0.5">۲.۳. نتیجه عدم تقارن معماری:</div>
        <span className="font-editorial">اگر معماری شما «پرس‌وجو–پاسخ» است و معماری دشمن «پیش‌بینی–عمل»، شما همیشه در حال واکنش هستید — و در جنگ، کسی که همیشه واکنش نشان می‌دهد، می‌بازد. کفیل (KAFIL) برای عبور از این تله، به عنوان یک <strong>ماشین راهبردی شناختی–عملیاتی</strong> طراحی شده است.</span>
      </div>

      <SectionHeading title="۲.۵. مقایسه لایه‌ای کفیل (KAFIL) در برابر Palantir, Kharon, Sayari و Anduril" />
      <table className="w-full border-collapse text-[7.7pt] mb-2">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right w-34">لایه معماری</th>
            <th className="p-1.5 text-center">Palantir</th>
            <th className="p-1.5 text-center">Kharon</th>
            <th className="p-1.5 text-center">Sayari</th>
            <th className="p-1.5 text-center">Anduril</th>
            <th className="p-1.5 text-center bg-sky-100 text-sky-950">کفیل (KAFIL)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {[
            ['L1 — گردآوری', '◐', '◐', '◐', '◐', '●'],
            ['L2 — همجوشی', '●', '●', '●', '◐', '●'],
            ['L3 — تولید دانش', '◐', '◐', '◐', '◐', '●'],
            ['L4 — پشتیبانی تصمیم', '◐', '○', '○', '○', '●'],
            ['L5 — طرح‌ریزی', '○', '○', '○', '○', '●'],
            ['L6 — شبیه‌سازی', '○', '○', '○', '○', '●'],
            ['L7 — C2', '○', '○', '○', '◐ نظامی', '● اقتصادی'],
          ].map(([layer, p, k, s, a, s6]) => (
            <tr key={layer}>
              <td className="p-1 font-bold text-slate-900">{layer}</td>
              <td className="p-1 text-center">{p}</td>
              <td className="p-1 text-center">{k}</td>
              <td className="p-1 text-center">{s}</td>
              <td className="p-1 text-center">{a}</td>
              <td className="p-1 text-center font-black text-[#1D4ED8] bg-sky-50/70">{s6}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="text-center text-[7.6pt] text-slate-600 mb-2">راهنما: ● پوشش کامل | ◐ پوشش جزئی | ○ فاقد پوشش</div>

      <SectionHeading title="۲.۶. شش شکاف مشترک رقبا و خندق دفاعی کفیل (KAFIL)" />
      <div className="grid grid-cols-3 gap-1.5 text-[7.6pt] mb-2">
        {[
          ['۱. واکنشی', 'همه در پارادایم «پرس‌وجو–پاسخ» متوقف‌اند.'],
          ['۲. یک‌طرفه', 'همه صرفاً به اجراکننده تحریم خدمت می‌کنند.'],
          ['۳. بی‌سناریو', 'هیچ قابلیت «اگر... چه می‌شد» ندارند.'],
          ['۴. بی‌COA', 'گزینه اقدام ترکیبی تولید نمی‌کنند.'],
          ['۵. بی‌C2 اقتصادی', 'فرماندهی توزیع‌شده در حوزه اقتصادی صفر است.'],
          ['۶. لایه‌های جزیره‌ای', 'پل تبدیل داده به دانش راهبردی وجود ندارد.'],
        ].map(([t, d]) => (
          <div key={t} className="border border-slate-200 rounded p-1.5 bg-slate-50">
            <span className="font-bold text-slate-900">{t}: </span>
            <span className="text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <div className="border border-emerald-300 border-t-2 border-t-[#047857] bg-emerald-50/40 rounded px-3 py-1.5 text-[8pt] font-bold text-emerald-950">
        خندق دفاعی کفیل (KAFIL): ارتقا از «پرس‌وجو–پاسخ» به «پیش‌بینی–عمل» — این مرز پارادایمی است که هیچ رقیبی از آن عبور نکرده است.
      </div>
    </PageFrame>

    {/* صفحه ۱۲: فصل ۰۲ — تحلیل کمی شکاف پارادایمی و نمودار راداری مقایسه جهانی */}
    <PageFrame chapterTitle="فصل ۰۲ — تحلیل کمی شکاف جهانی و ماتریس حرارتی ۵ سامانه" pageNum={12}>
      <ChapterHeading num="۰۲" title="تحلیل کمی پوشش هفت‌لایه در برابر ۵ سامانه تراز اول بین‌المللی" />

      <p className="prose-editorial text-[8.8pt] mb-2.5">
        بررسی تطبیقی کمی فناوری‌های بین‌المللی (از پلتفرم‌های اطلاعاتی و ردیابی بلاکچین تا سامانه‌های C2 نظامی) تأیید می‌کند که انباشت سرمایه‌گذاری جهانی بر لایه‌های L1 و L2 متمرکز است، در حالی که کفیل (KAFIL) در تمام لایه‌های L3 تا L7 و یکپارچگی افقی F0 پوشش بالای ۹۲٪ ارائه می‌دهد.
      </p>

      <div className="mb-3">
        <CompetitiveGapRadarDiagram />
        <div className="font-editorial text-center text-[7.8pt] text-slate-600 mt-1">
          شکل ۱ — نمودار راداری پوشش هفت‌لایه و ماتریس حرارتی مقایسه کفیل (KAFIL) با ۵ سامانه بین‌المللی
        </div>
      </div>

      <SectionHeading title="جدول مقایسه کارکردی و محدودیت ساختاری ۵ رقیب در برابر کفیل (KAFIL)" />
      <table className="w-full border-collapse text-[7.8pt]">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-right w-40">سامانه / پلتفرم</th>
            <th className="p-1.5 text-right w-32">تمرکز لایه‌ای</th>
            <th className="p-1.5 text-right">محدودیت ساختاری رقبا یا مزیت مطلق کفیل (KAFIL)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {COMPETITOR_BENCHMARK.map((c) => (
            <tr key={c.system}>
              <td className="p-1.5 font-bold text-slate-900">{c.system}</td>
              <td className="p-1.5 text-[#1D4ED8] font-semibold">{c.focusLayers}</td>
              <td className="p-1.5 text-slate-700">{c.limitationFa}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PageFrame>

    {/* صفحه ۱۳: فصل ۰۳ — بلوپرینت مهندسی دوبعدی کل سیستم روی بوم سفید خالص */}
    <PageFrame chapterTitle="فصل ۰۳ — بلوپرینت مهندسی دوبعدی کل سیستم کفیل (KAFIL)" pageNum={13}>
      <ChapterHeading
        num="۰۳"
        title="بلوپرینت جامع و یکپارچه دوبعدی معماری سیستم کفیل (KAFIL)"
        subtitle="نمایش کامل تمام ۶۹ ماژول در ۷ لایه (L1–L7)، بستر F0 (۶ موتور + دفتر Merkle)، ۹ جریان، ۱۴ سلول C2 و کمربند اعتماد صفر / Air-Gap"
      />

      <div className="w-full">
        <Master2DArchitectureDiagram />
        <div className="font-editorial text-center text-[7.8pt] text-slate-700 mt-1.5 font-semibold">
          شکل ۲ — بلوپرینت مهندسی دوبعدی کل سیستم کفیل (KAFIL) روی بوم سفید خالص: پوشش یکپارچه حسگرها، همجوشی، علّیت، تصمیم، دوقلوی دیجیتال و ۱۴ سلول موزائیکی
        </div>
      </div>
    </PageFrame>

    {/* صفحه ۱۴: فصل ۰۳ (ادامه ۱) — دیاگرام تمام‌عرض جریان دوطرفه و ۵ مؤلفه لایه داده مشترک */}
    <PageFrame chapterTitle="فصل ۰۳ — جریان دوطرفه دانش–فرمان و ۵ مؤلفه لایه داده مشترک (F0)" pageNum={14}>
      <ChapterHeading
        num="۰۳"
        title="معماری جریان دوطرفه (صعودی/نزولی) و پنج مؤلفه لایه داده مشترک"
        subtitle="تفکیک فضای کامل A4 برای نمایش شفاف زنجیره کشف الگو (L1←L7)، نزول فرمان (L7←L1) و هسته ذخیره‌سازی Fabric"
      />

      <div className="mb-3">
        <SevenLayerReferenceDiagram />
        <div className="font-editorial text-center text-[7.8pt] text-slate-600 mt-1 font-semibold">
          شکل ۳ — جریان صعودی کشف الگو از ۹ منبع تا C2 (چپ)، هسته مشترک F0 (میانه) و جریان نزولی نیت فرماندهی (راست)
        </div>
      </div>

      <SectionHeading title="۳.۴. پنج مؤلفه بنیادین لایه داده مشترک (Common Data Fabric)" />
      <div className="grid grid-cols-5 gap-2 text-[7.6pt] mb-3">
        {[
          ['بردار حالت–موجودیت', 'بردار احتمالی ده‌مؤلفه‌ای از هویت، صفات، روابط، رفتار و مواجهه'],
          ['گراف دانش زمان‌مند', 'تمام موجودیت‌ها و یال‌ها با بازه اعتبار زمانی در Neo4j'],
          ['آینه ۴ سطحی دشمن', 'مدل دشمن از ما در سه سطح مرتبه‌ای + سطح واقعیت'],
          ['کتابخانه زنده COA', 'مخزن گزینه‌های اقدام تاریخی، ترکیبی و قواعد ۳۳ الگوی مقابله'],
          ['زنجیره شواهد Merkle', 'اتصال رمزنگاری‌شده هر ادعا به سند خام و ضریب اعتبار'],
        ].map(([t, d]) => (
          <div key={t} className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">{t}</div>
            <div className="text-slate-600 leading-snug">{d}</div>
          </div>
        ))}
      </div>

      <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-[#F8FAFC] rounded px-3.5 py-2.5 text-[8.2pt] text-slate-800">
        <strong className="text-[#0F766E]">اصل جریان‌محوری (Stream-First Architecture):</strong>{' '}
        <span className="font-editorial">
          در کفیل (KAFIL) هیچ پردازش بچی (Batch) منفعل وجود ندارد؛ تمامی تبادلات بین هفت لایه به‌صورت جریانی از طریق باس رویداد F0 انجام می‌شود. حالت سامانه پیوسته در لحظه به‌روز است و هیچ‌یک از ۶۹ ماژول خارج از گذرگاه رمزنگاری‌شده mTLS و قراردادهای اسکیما ارتباط نقطه–به–نقطه برقرار نمی‌کنند.
        </span>
      </div>
    </PageFrame>

    {/* صفحه ۱۵: فصل ۰۳ (ادامه ۲) — دیاگرام تمام‌عرض توپولوژی پروتکل‌ها و جدول ماژول‌های کلیدی */}
    <PageFrame chapterTitle="فصل ۰۳ — توپولوژی پروتکل‌های بین‌لایه‌ای، بودجه تأخیر و ماژول‌های کلیدی" pageNum={15}>
      <ChapterHeading
        num="۰۳"
        title="توپولوژی پروتکل‌های ارتباطی، بودجه تأخیر و ماژول‌های محوری هر لایه"
        subtitle="واسط‌های صریح Kafka / gRPC / WebSocket، پنجره‌های زمانی SLA و نقش ماژول‌های کلیدی در هفت لایه"
      />

      <div className="mb-3">
        <InterLayerProtocolTopologyDiagram />
        <div className="font-editorial text-center text-[7.8pt] text-slate-600 mt-1 font-semibold">
          شکل ۴ — ماتریس پروتکل‌های ارتباطی بین‌لایه‌ای، توپیک‌های پرسرعت و بودجه تأخیر سرتاسری از L1 تا L7
        </div>
      </div>

      <SectionHeading title="۳.۳. جدول ماژول‌های کلیدی به تفکیک هفت لایه معماری" />
      <table className="w-full border-collapse text-[7.8pt] mb-3">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="p-1.5 text-center w-14">لایه</th>
            <th className="p-1.5 text-right w-44">ماژول کلیدی مرجع</th>
            <th className="p-1.5 text-right">مأموریت محوری و خروجی قراردادی به لایه بعدی</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {[
            ['L1', 'رادار تعیین (M1-A)', 'پیش‌بینی تعیین‌های جدید OFAC/EU/UK پیش از وقوع و تنظیم نرخ نمونه‌برداری با VOI'],
            ['L2', 'موتور همجوشی S-Fusion (M4)', 'همجوشی چنددامنه‌ای ۹ جریان، کشف کارتل‌های TDA و ساخت تصویر عملیاتی مشترک (COP)'],
            ['L3', 'موتور فرضیه علّی (M3-A)', 'تولید فرضیه مستند از مشاهدات با KG-RAG و کشف ریشه‌علل با Do-Calculus'],
            ['L4', 'مولد گزینه اقدام COA (M4-A)', 'ترکیب خودکار گزینه‌های اقدام، غربالگری شش‌فیلتره MCDM و محاسبه شاخص DSI'],
            ['L5', 'مولد سناریو DMDU (M5-A)', 'تولید سناریوهای ضدتحریمی، پسنگر از هدف مطلوب و آزمون شکاف اطلاعاتی'],
            ['L6', 'دوقلوی دیجیتال ۵ لایه (M6-A)', 'شبیه‌سازی اثر ضدواقع تحریم و COA بر اقتصاد کلان و واکنش چهار جناحه بازیگران'],
            ['L7', 'موتور فرماندهی Mosaic C2 (M7-A)', 'ترجمه نیت فرمانده به دستورکار ۱۴ سلول مستقل با دروازه Z3 و بازخورد واقعیت'],
          ].map(([l, m, d]) => (
            <tr key={l}>
              <td className="p-1.5 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{l}</td>
              <td className="p-1.5 font-bold text-slate-900">{m}</td>
              <td className="p-1.5 text-slate-700">{d}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-[#F8FAFC] rounded px-3.5 py-2 text-[8pt] text-slate-800">
        <strong className="text-[#B45309]">تضمین قراردادهای داده و بودجه تأخیر سرتاسری:</strong>{' '}
        <span className="font-editorial">
          تمامی پیام‌های بین‌لایه‌ای تحت Schema Registry (Protobuf / Avro نسخه ۴) نسخه‌گذاری می‌شوند تا هر ارتقا در یکی از لایه‌ها بدون شکستن لایه‌های مجاور انجام پذیرد و بودجه تأخیر کل از حسگر تا نمایشگر تصمیم همواره زیر ۵ دقیقه حفظ گردد.
        </span>
      </div>
    </PageFrame>
  </>
);
