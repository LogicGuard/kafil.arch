import React from 'react';
import {
  PROJECT_TEAM,
  ROADMAP_PHASES,
  toPersianDigits,
} from '../../engine/architecture';
import {
  APPENDIX_B_GLOSSARY_DOMAINS,
  COMMERCIAL_PACKAGES,
  DETAILED_MODULE_CARDS,
  DIAGRAM_CATEGORIES_4_TO_15,
  DIAGRAM_CATEGORY_1_STRATEGIC,
  DIAGRAM_CATEGORY_2_C4,
  DIAGRAM_CATEGORY_3_SEPEHR,
  FULL_69_MODULE_GROUPS,
  SCIENTIFIC_LITERATURE_POSITIONING,
  SOFTWARE_PHASE_PRICING,
  TOTAL_69_MODULES_COUNT,
} from '../../engine/deliveryDocumentData';
import {
  DETAILED_MILESTONES,
  EXPANDED_RISK_REGISTER,
  RACI_MATRIX,
  V_AND_V_TEST_SUITE,
} from '../../engine/proposalData';
import { RoadmapGanttAndBudgetDiagram } from '../AnalyticalCharts';
import {
  APPENDIX_B_PAGE,
  ChapterHeading,
  PageFrame,
  SectionHeading,
  TOTAL_PAGES,
} from './MonographPrimitives';
import { PagesCommercialProposal } from './PagesCommercialProposal';
import { KafilVectorLogo } from '../brand/KafilVectorLogo';

export const PagesExtendedDelivery: React.FC = () => {
  return (
    <>
      {/* صفحه ۵۰: فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول (بخش اول: لایه‌های L1 و L2) */}
      <PageFrame chapterTitle="فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول: لایه‌های L1 و L2" pageNum={50}>
        <ChapterHeading
          num="۱۷"
          title="کاتالوگ جامع ۶۹ ماژول تخصصی کفیل (KAFIL) — بخش اول (لایه‌های L1 و L2)"
          subtitle={`پوشش کامل ${toPersianDigits(22)} ماژول نخست از ${toPersianDigits(TOTAL_69_MODULES_COUNT)} ماژول رسمی سامانه (گردآوری هوشمند و همجوشی چنددامنه‌ای)`}
        />

        {FULL_69_MODULE_GROUPS.slice(0, 2).map((group) => (
          <div key={group.layer} className="mb-2.5">
            <SectionHeading title={`${group.titleFa} (${toPersianDigits(group.count)} ماژول · ${group.summaryRange})`} />
            <table className="w-full border-collapse text-[7.5pt] leading-[1.3]">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1.5 text-right w-12">کد</th>
                  <th className="py-1 px-1.5 text-right w-36">نام ماژول</th>
                  <th className="py-1 px-1.5 text-right">وظیفه تخصصی و نقش عملیاتی</th>
                  <th className="py-1 px-1.5 text-right w-38">الگوریتم / پشته</th>
                  <th className="py-1 px-1.5 text-center w-22">هدف / SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {group.modules.map((m) => (
                  <tr key={m.id}>
                    <td className="py-[3px] px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{m.id}</td>
                    <td className="py-[3px] px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                    <td className="py-[3px] px-1.5 text-slate-700">{m.mission}</td>
                    <td className="py-[3px] px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                    <td className="py-[3px] px-1.5 text-center font-semibold text-[#0F766E]">{m.slaOrTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </PageFrame>

      {/* صفحه ۵۱: فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول (بخش دوم: لایه‌های L3 و L4) */}
      <PageFrame chapterTitle="فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول: لایه‌های L3 و L4" pageNum={51}>
        <ChapterHeading
          num="۱۷"
          title="کاتالوگ جامع ۶۹ ماژول تخصصی کفیل (KAFIL) — بخش دوم (لایه‌های L3 و L4)"
          subtitle={`پوشش کامل ${toPersianDigits(19)} ماژول تولید دانش راهبردی، کشف علّی و پشتیبانی تصمیم`}
        />

        {FULL_69_MODULE_GROUPS.slice(2, 4).map((group) => (
          <div key={group.layer} className="mb-3.5">
            <SectionHeading title={`${group.titleFa} (${toPersianDigits(group.count)} ماژول · ${group.summaryRange})`} />
            <table className="w-full border-collapse text-[7.6pt] leading-[1.38]">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1.5 text-right w-12">کد</th>
                  <th className="py-1 px-1.5 text-right w-36">نام ماژول</th>
                  <th className="py-1 px-1.5 text-right">وظیفه تخصصی و نقش عملیاتی</th>
                  <th className="py-1 px-1.5 text-right w-38">الگوریتم / پشته</th>
                  <th className="py-1 px-1.5 text-center w-22">هدف / SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {group.modules.map((m) => (
                  <tr key={m.id}>
                    <td className="py-1 px-1.5 font-mono font-bold text-[#B45309]" dir="ltr">{m.id}</td>
                    <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                    <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                    <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                    <td className="py-1 px-1.5 text-center font-semibold text-[#0F766E]">{m.slaOrTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </PageFrame>

      {/* صفحه ۵۲: فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول (بخش سوم: لایه‌های L5 و L6) */}
      <PageFrame chapterTitle="فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول: لایه‌های L5 و L6" pageNum={52}>
        <ChapterHeading
          num="۱۷"
          title="کاتالوگ جامع ۶۹ ماژول تخصصی کفیل (KAFIL) — بخش سوم (لایه‌های L5 و L6)"
          subtitle={`پوشش کامل ${toPersianDigits(18)} ماژول طرح‌ریزی آینده DMDU و شبیه‌سازی دوقلوی دیجیتال ۵ لایه`}
        />

        {FULL_69_MODULE_GROUPS.slice(4, 6).map((group) => (
          <div key={group.layer} className="mb-4">
            <SectionHeading title={`${group.titleFa} (${toPersianDigits(group.count)} ماژول · ${group.summaryRange})`} />
            <table className="w-full border-collapse text-[7.6pt] leading-[1.4]">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1.5 text-right w-12">کد</th>
                  <th className="py-1 px-1.5 text-right w-36">نام ماژول</th>
                  <th className="py-1 px-1.5 text-right">وظیفه تخصصی و نقش عملیاتی</th>
                  <th className="py-1 px-1.5 text-right w-38">الگوریتم / پشته</th>
                  <th className="py-1 px-1.5 text-center w-22">هدف / SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {group.modules.map((m) => (
                  <tr key={m.id}>
                    <td className="py-1 px-1.5 font-mono font-bold text-[#0F766E]" dir="ltr">{m.id}</td>
                    <td className="py-1 px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                    <td className="py-1 px-1.5 text-slate-700">{m.mission}</td>
                    <td className="py-1 px-1.5 font-mono text-[7.5pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                    <td className="py-1 px-1.5 text-center font-semibold text-[#1D4ED8]">{m.slaOrTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </PageFrame>

      {/* صفحه ۵۳: فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول (بخش چهارم: لایه L7 و خلاصه شمارشی ۶۹ ماژول) */}
      <PageFrame chapterTitle="فصل ۱۷ — کاتالوگ کامل ۶۹ ماژول: لایه L7 و جمع‌بندی شمارشی" pageNum={53}>
        <ChapterHeading
          num="۱۷"
          title="کاتالوگ جامع ۶۹ ماژول تخصصی کفیل (KAFIL) — بخش پایانی (لایه L7 و جمع‌بندی کل)"
          subtitle="تکمیل ۱۰ ماژول فرماندهی و کنترل موزائیکی L7 و جدول جمع‌بندی شمارشی ۶۹ ماژول در ۷ لایه"
        />

        {FULL_69_MODULE_GROUPS.slice(6, 7).map((group) => (
          <div key={group.layer} className="mb-2">
            <SectionHeading title={`${group.titleFa} (${toPersianDigits(group.count)} ماژول · ${group.summaryRange})`} />
            <table className="w-full border-collapse text-[7.5pt]">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1.5 text-right w-13">کد</th>
                  <th className="py-1 px-1.5 text-right w-36">نام ماژول</th>
                  <th className="py-1 px-1.5 text-right">وظیفه تخصصی و نقش در Mosaic C2</th>
                  <th className="py-1 px-1.5 text-right w-40">الگوریتم / پشته</th>
                  <th className="py-1 px-1.5 text-center w-22">هدف / SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {group.modules.map((m) => (
                  <tr key={m.id}>
                    <td className="py-[3px] px-1.5 font-mono font-bold text-[#B45309]" dir="ltr">{m.id}</td>
                    <td className="py-[3px] px-1.5 font-bold text-[#0B192C]">{m.name}</td>
                    <td className="py-[3px] px-1.5 text-slate-700">{m.mission}</td>
                    <td className="py-[3px] px-1.5 font-mono text-[7.4pt] text-slate-600" dir="ltr">{m.algorithmOrStack}</td>
                    <td className="py-[3px] px-1.5 text-center font-semibold text-[#0F766E]">{m.slaOrTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        <SectionHeading title="جدول جمع‌بندی تراز کاتالوگ ۶۹ ماژول تخصصی کفیل (KAFIL)" />
        <table className="w-full border-collapse text-[7.5pt] mb-2">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1 text-center w-16">لایه</th>
              <th className="p-1 text-right">عنوان لایه معماری</th>
              <th className="p-1 text-center w-20">تعداد ماژول</th>
              <th className="p-1 text-right w-44">دامنه شناسه‌ها</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_69_MODULE_GROUPS.map((g) => (
              <tr key={g.layer}>
                <td className="p-1 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{g.layer}</td>
                <td className="p-1 font-bold text-[#0B192C]">{g.titleFa}</td>
                <td className="p-1 text-center font-black tabular-nums">{toPersianDigits(g.count)}</td>
                <td className="p-1 font-mono text-slate-700" dir="ltr">{g.summaryRange}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={2} className="p-1 text-right">جمع کل ماژول‌های تخصصی کاتالوگ کفیل (KAFIL) (+ ۲ زیرسیستم F0-A و F0-B روی بزرگراه داده)</td>
              <td className="p-1 text-center tabular-nums">{toPersianDigits(TOTAL_69_MODULES_COUNT)} ماژول</td>
              <td className="p-1 font-mono" dir="ltr">M1..M9 + L1..L7 Modules</td>
            </tr>
          </tfoot>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>انسجام شمارشی و ارتباط با ۱۴ سلول C2:</strong> این ۶۹ ماژول تخصصی در لایه‌های L1 تا L7 مستقیماً خدمات خود را روی بزرگراه مشترک F0 به ۱۴ سلول عملیاتی C1–C14 در لبه اجرایی L7 عرضه می‌کنند.
        </div>
      </PageFrame>

      {/* صفحه ۵۴: فصل ۱۷ — پروفایل تفصیلی ۴ ماژول محوری (M1-A, M3-E, M4-A, M7-A) */}
      <PageFrame chapterTitle="فصل ۱۷ — پروفایل فنی ۴ ماژول محوری (M1-A، M3-E، M4-A و M7-A)" pageNum={54}>
        <ChapterHeading
          num="۱۷"
          title="پروفایل مهندسی ۴ ماژول محوری و الگویی در معماری کفیل (KAFIL)"
          subtitle="شناسنامه کامل ورودی، پردازش، خروجی، وابستگی‌ها و KPI سنجش عملکرد برای ۴ ستون اصلی سامانه"
        />

        <div className="grid grid-cols-2 gap-3 text-[7.5pt]">
          {DETAILED_MODULE_CARDS.map((card) => (
            <div
              key={card.id}
              className="border border-slate-300 border-t-2 rounded p-3 bg-white flex flex-col justify-between"
              style={{ borderTopColor: card.accentColor }}
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 mb-2">
                  <span className="font-mono font-black text-[10pt]" style={{ color: card.accentColor }} dir="ltr">{card.id}</span>
                  <span className="font-extrabold text-[#0B192C] text-[8.8pt]">{card.title}</span>
                </div>

                <div className="space-y-1.5 text-slate-700 leading-relaxed">
                  <div className="border border-slate-200 rounded p-1.5 bg-slate-50 prose-editorial">
                    <span className="font-bold text-[#0B192C]">هدف و مأموریت: </span>
                    {card.mission}
                  </div>
                  <div>
                    <span className="font-bold text-[#0B192C]">ورودی‌های داده: </span>
                    {card.inputs}
                  </div>
                  <div>
                    <span className="font-bold text-[#0B192C]">خط لوله پردازش: </span>
                    <span className="font-mono text-[7.6pt]" dir="ltr">{card.processing}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#0B192C]">خروجی‌های ممیزی‌پذیر: </span>
                    {card.outputs}
                  </div>
                  <div>
                    <span className="font-bold text-[#0B192C]">وابستگی بین‌ماژولی: </span>
                    <span className="font-semibold text-[#1D4ED8]">{card.dependencies}</span>
                  </div>
                </div>
              </div>

              <div
                className="mt-2.5 rounded px-2.5 py-1.5 text-white font-bold text-[7.6pt]"
                style={{ backgroundColor: card.accentColor }}
              >
                شاخص پذیرش (KPI): {card.kpi}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 border border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 leading-relaxed prose-editorial">
          <strong>الگوی استاندارد مستندسازی سایر ۶۵ ماژول در فاز صفر:</strong> پیش از عبور از دروازه معماری <code>G0</code>، تمامی ۶۹ ماژول با همین قالب سه‌ساعتی قرارداد ورودی/خروجی (Avro/Protobuf Schema Contract)، معیار SLA و آزمون واحد مستقل در مخزن DataHub و OpenLineage ثبت می‌شوند.
        </div>
      </PageFrame>

      {/* صفحه ۵۵: فصل ۱۸ — نقشه راه و فازبندی (۴۶ هفته نرم‌افزاری / ۴۸ هفته کلان) + نمودار گانت */}
      <PageFrame chapterTitle="فصل ۱۸ — نقشه راه، فازبندی اجرایی و دروازه‌های تحویل G0–G6" pageNum={55}>
        <ChapterHeading
          num="۱۸"
          title="نقشه راه ۴۶ هفته‌ای نرم‌افزاری و ۴۸ هفته‌ای کلان همراه با دروازه‌های G0–G6"
          subtitle="گانت اجرایی و تطابق کامل مراحل تحویل تدریجی نرم‌افزار (۴۸ ن‌م) و برنامه جامع زیرساخت کلان (۹۶ ن‌م)"
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <RoadmapGanttAndBudgetDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۷ — نمودار گانت زمان‌بندی ۴۸ هفته‌ای، توزیع نفر–ماه و نقاط کنترل مرحله‌ای G0 تا G6
          </div>
        </div>

        <SectionHeading title="جدول تطبیقی فازهای ۰ تا ۶ (زمان‌بندی، تحویل‌دادنی و دروازه پذیرش G0–G6)" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-36">فاز اجرایی</th>
              <th className="p-1.5 text-center w-16">نرم‌افزار</th>
              <th className="p-1.5 text-center w-16">طرح کلان</th>
              <th className="p-1.5 text-center w-14">دروازه</th>
              <th className="p-1.5 text-right w-40">تحویل‌دادنی شاخص</th>
              <th className="p-1.5 text-right">معیار خروج قطعی دروازه (Gate Criteria)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ROADMAP_PHASES.map((rp, i) => {
              const sw = SOFTWARE_PHASE_PRICING[i];
              const turnkeyGateWeek = rp.startWeek + rp.durationWeeks;
              return (
                <tr key={rp.id}>
                  <td className="p-1 text-[#0B192C] font-bold">{rp.title}</td>
                  <td className="p-1 text-center font-mono text-[#1D4ED8]">{toPersianDigits(sw.durationWeeks)} هـ / {toPersianDigits(sw.personMonths)} ن‌م</td>
                  <td className="p-1 text-center font-mono text-slate-700">{toPersianDigits(rp.durationWeeks)} هـ / {toPersianDigits(rp.personMonths)} ن‌م</td>
                  <td className="p-1 text-center font-mono font-bold text-[#0F766E]">{rp.gateId} (هـ{toPersianDigits(sw.gateWeek)}/{toPersianDigits(turnkeyGateWeek)})</td>
                  <td className="p-1 font-semibold text-slate-800">{rp.deliverable}</td>
                  <td className="p-1 text-slate-700">{sw.gateCriterion} · {rp.gateCriterion}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="grid grid-cols-3 gap-2.5 text-[7.6pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2">
            <strong>ارزش زودهنگام از هفته ۱۲ (گیت G1):</strong> تحویل بسته Bootstrap شامل داشبورد زنده رصد تعیین‌ها، کاوشگر گراف و رادار پیش‌بینی OFAC بدون انتظار تا پایان سال.
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-2">
            <strong>هوش علّی در هفته ۲۰ (گیت G2):</strong> عملیاتی‌شدن موتور دانش، فرضیه‌سازی KG-RAG بدون توهم و آینه ۴ سطحی دشمن (بسته پیشنهادی Analysis).
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2">
            <strong>خودکفایی کامل در هفته ۴۶–۴۸ (گیت G6):</strong> فعال‌سازی دوقلوی دیجیتال ۵ لایه، ۱۴ سلول موزائیکی، کد منبع بومی و SLA ۹۹.۹٪.
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۵۶: فصل ۱۸ — ۱۴ مایلستون مهندسی M0.1 تا M6.2 */}
      <PageFrame chapterTitle="فصل ۱۸ — جدول جامع ۱۴ مایلستون مهندسی و کنترل پروژه" pageNum={56}>
        <ChapterHeading
          num="۱۸"
          title="تفکیک ۱۴ مایلستون مهندسی (M0.1 تا M6.2) و مکانیسم ممیزی دروازه‌ای"
          subtitle="برنامه عملیاتی تحویل افزایشی روی محیط Air-Gap کارفرما با سند پذیرش رسمی در هر مایلستون"
        />

        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-14">کد</th>
              <th className="p-1.5 text-center w-16">بازه</th>
              <th className="p-1.5 text-center w-12">گیت</th>
              <th className="p-1.5 text-right w-44">عنوان مایلستون اجرایی</th>
              <th className="p-1.5 text-right">تحویل‌دادنی ملموس روی محیط کارفرما</th>
              <th className="p-1.5 text-right w-40">روش راستی‌آزمایی و پذیرش</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {DETAILED_MILESTONES.map((ms) => (
              <tr key={ms.code}>
                <td className="p-1.5 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{ms.code}</td>
                <td className="p-1.5 text-center font-semibold">{ms.weekRange}</td>
                <td className="p-1.5 text-center font-mono font-bold text-[#0F766E]">{ms.gateId}</td>
                <td className="p-1.5 font-bold text-[#0B192C]">{ms.titleFa}</td>
                <td className="p-1.5 text-slate-700">{ms.deliverables}</td>
                <td className="p-1.5 text-slate-600">{ms.verificationMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 leading-relaxed prose-editorial">
          <strong>پروتکل خروج دروازه‌های Stage-Gate (G0 تا G6):</strong> عبور از هر دروازه نیازمند سه گواهی امضاشده است: (۱) گذر موفق آزمون‌های خودکار بار و همگوشی روی داده‌های نمونه واقعی، (۲) تأیید کمیته مشترک معماری و امنیت (C13)، و (۳) تحویل کامل مستندات، اسکریپت‌های استقرار Helm/Docker و آموزش کاربری آن فاز.
        </div>
      </PageFrame>

      {/* صفحه ۵۷: فصل ۱۸ — ۷ معیار پذیرش + سهم ۴۸ نفر-ماه نرم‌افزاری + ساختار تیم */}
      <PageFrame chapterTitle="فصل ۱۸ — معیارهای ۷گانه پذیرش، سهم نفر-ماه و تیم تخصصی" pageNum={57}>
        <ChapterHeading num="۱۸" title="معیارهای ۷ گانه پذیرش فنی–عملیاتی، تفکیک ۴۸ نفر–ماه و ساختار تیم اجرایی" />

        <SectionHeading title="ماتریس ۷ معیار کمی و کیفی پذیرش نهایی (Acceptance Criteria)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-40">بُعد پذیرش</th>
              <th className="p-1.5 text-right w-36">روش سنجش ممیزی</th>
              <th className="p-1.5 text-right">آستانه موفقیت و حد پذیرش قطعی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۱. کیفیت کد و مهندسی</td><td className="p-1.5">تحلیل ایستا + Code Review</td><td className="p-1.5">پوشش آزمون واحد بالای ۸۰٪، صفر نقص بحرانی و مستندات کامل OpenAPI</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۲. کارایی و پایداری (Performance)</td><td className="p-1.5">آزمون بار واقعی (Load Test)</td><td className="p-1.5">عبور ۱ میلیون پیام/ثانیه در F0، همجوشی L2 زیر ۱۰۰ms و آپتایم ۹۹.۹٪</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۳. اعتبار علمی مدل‌ها (Scientific)</td><td className="p-1.5 font-semibold text-[#1D4ED8]">ممیزی ۱۰ خبره (Delphi)</td><td className="p-1.5">دقت پیش‌بینی تعیین بالای ۷۰٪، حل هویت F1 بالای ۹۴٪ و خطای دوقلو MAPE زیر ۲۰٪</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۴. آمادگی عملیاتی (Operational)</td><td className="p-1.5 font-semibold text-[#B45309]">۳ رزمایش واقعی (Wargame)</td><td className="p-1.5">اجرای هماهنگ ۱۴ سلول زیر ۶۰ ثانیه و خودترمیم‌شوندگی توپولوژی زیر ۵ ثانیه</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۵. امنیت و حفاظت (Security)</td><td className="p-1.5">آزمون نفوذ تیم سرخ + چک MLS</td><td className="p-1.5">صفر آسیب‌پذیری بحرانی، صحت قیدهای Z3 دکترین ۱۰۰٪ و ایزولاسیون Air-Gap</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۶. کاربردپذیری کنسول (Usability)</td><td className="p-1.5">سنجش استاندارد کاربران (SUS)</td><td className="p-1.5">کسب امتیاز SUS بالای ۸۰ توسط ۷ نقش کاربری در کار با اتاق جنگ M7</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۷. مستندات و انتقال دانش</td><td className="p-1.5">ممیزی تحویل + آزمون عملی</td><td className="p-1.5">تحویل کد منبع، پایگاه دانش، ۱۰۰٪ پوشش ۱۴۰ ساعته آموزش و مالکیت انحصاری</td></tr>
          </tbody>
        </table>

        <div className="grid grid-cols-12 gap-3 text-[7.6pt]">
          <div className="col-span-6">
            <SectionHeading title="توزیع ۴۸ نفر–ماه در بسته‌های نرم‌افزاری" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right">فاز</th>
                  <th className="p-1.5 text-center w-14">مدت</th>
                  <th className="p-1.5 text-center w-14">نفر–ماه</th>
                  <th className="p-1.5 text-center w-14">سهم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SOFTWARE_PHASE_PRICING.map((sp) => (
                  <tr key={sp.phase}>
                    <td className="p-1 font-bold text-[#0B192C]">{sp.phase}: {sp.title}</td>
                    <td className="p-1 text-center">{toPersianDigits(sp.durationWeeks)} هفته</td>
                    <td className="p-1 text-center font-bold tabular-nums">{toPersianDigits(sp.personMonths)}</td>
                    <td className="p-1 text-center text-[#1D4ED8] font-semibold">{sp.sharePercent}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#0B192C] text-white font-bold">
                  <td className="p-1.5">مجموع پکیج نرم‌افزاری Full</td>
                  <td className="p-1.5 text-center">۴۶ هفته</td>
                  <td className="p-1.5 text-center">۴۸ ن‌م</td>
                  <td className="p-1.5 text-center">۱۰۰٪</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="col-span-6">
            <SectionHeading title="ساختار تیم تخصصی اجرایی (۷ نقش · ۱ تا ۲ نفر)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right">نقش تخصصی</th>
                  <th className="p-1.5 text-center w-12">تعداد</th>
                  <th className="p-1.5 text-right">تمرکز مأموریتی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PROJECT_TEAM.map((pt) => (
                  <tr key={pt.role}>
                    <td className="p-1 font-bold text-[#0B192C]">{pt.role}</td>
                    <td className="p-1 text-center font-bold text-[#1D4ED8]">{pt.count} نفر</td>
                    <td className="p-1 text-slate-600">{pt.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageFrame>

      {/* صفحات ۵۸ تا ۶۸: فصل ۱۹ — پروپوزال تجاری جامع و طرح سرمایه‌گذاری (۱۱ صفحه) */}
      <PagesCommercialProposal />

      {/* صفحه ۶۹: فصل ۲۰ — مزیت رقابتی، صرفه‌جویی ۳۸ میلیارد تومانی و جایگاه در ادبیات علمی */}
      <PageFrame chapterTitle="فصل ۲۰ — مزیت رقابتی، مقایسه با جایگزین خارجی و ادبیات علمی" pageNum={69}>
        <ChapterHeading
          num="۲۰"
          title="مزیت رقابتی، صرفه‌جویی مستقیم (۳۸ تا ۶۸ م‌ت) و جایگاه در ادبیات علمی"
          subtitle="چرا طراحی مهندسی بومی کفیل (KAFIL) از خرید پلتفرم‌های خارجی در کارایی، امنیت و هزینه برتر است؟"
        />

        <div className="grid grid-cols-12 gap-2.5 mb-2.5 text-[7.6pt]">
          <div className="col-span-7">
            <SectionHeading title="مقایسه کفیل (KAFIL) با ساخت/خرید معادل خارجی" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-28">معیار مقایسه</th>
                  <th className="p-1.5 text-right w-32">معادل خارجی</th>
                  <th className="p-1.5 text-right">سامانه کفیل (KAFIL)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1.5 font-bold text-[#0B192C]">هزینه تملک نرم‌افزار</td><td className="p-1.5 font-semibold text-[#9F1239]">۵۰ تا ۸۰ میلیارد تومان</td><td className="p-1.5 font-bold text-[#0F766E]">۱۲ میلیارد (شروع از ۳ م‌ت)</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">زمان تحویل</td><td className="p-1.5">۷۸ تا ۱۰۴ هفته (۱.۵–۲ سال)</td><td className="p-1.5 font-bold text-[#0F766E]">۴۶ هفته (نتیجه از هفته ۱۲)</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">بومی‌سازی و زبان فارسی</td><td className="p-1.5 text-[#9F1239]">ندارد (قالب غربی)</td><td className="p-1.5 font-bold text-[#0F766E]">۱۰۰٪ بومی، دکترین‌محور و فارسی</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">تناسب با معماری تحریم</td><td className="p-1.5">طراحی شده برای طرف تحریم‌گر</td><td className="p-1.5 font-bold text-[#0F766E]">مهندسی‌شده برای دفاع و عبور فعال</td></tr>
                <tr><td className="p-1.5 font-bold text-[#0B192C]">ریسک تحریم/قطع لایسنس</td><td className="p-1.5 text-[#9F1239]">زیاد (Backdoor & Lock-in)</td><td className="p-1.5 font-bold text-[#0F766E]">صفر (Air-Gap و مالکیت کامل کد)</td></tr>
              </tbody>
            </table>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2">
            <div className="border border-[#0F766E] border-t-2 bg-emerald-50/40 rounded p-2.5 text-center">
              <div className="text-[7.6pt] font-bold text-[#0F766E]">صرفه‌جویی مستقیم نسبت به جایگزین خارجی</div>
              <div className="text-[12.5pt] font-black text-[#0B192C] my-0.5 tabular-nums">۳۸ تا ۶۸ میلیارد تومان + ۳۲ تا ۵۸ هفته</div>
              <div className="text-[7.5pt] text-slate-700">تفاوت ۱۲ م‌ت (۴۶ هفته) با معادل ۵۰–۸۰ م‌ت (۷۸–۱۰۴ هفته) و حذف ریسک تحریم</div>
            </div>

            <div className="border border-slate-300 bg-slate-50 rounded p-2 text-[7.6pt]">
              <div className="font-bold text-[#0B192C] mb-0.5">۷ نوآوری متمایز کفیل (KAFIL) (انحصاری)</div>
              <ol className="list-decimal list-inside space-y-0.5 text-slate-700">
                <li><strong>۷ لایه یکپارچه + F0:</strong> از داده تا C2</li>
                <li><strong>آینه دشمن ۴ سطحی:</strong> مدل‌سازی متقابل M3-E</li>
                <li><strong>وب کشتار سه‌گانه:</strong> سایبری + اقتصادی + شناختی</li>
                <li><strong>Mosaic C2 ۱۴ سلولی:</strong> خودترمیم تحت نیت واحد</li>
                <li><strong>۶ فیلتر MCDM تطبیقی:</strong> به‌همراه شاخص DSI</li>
                <li><strong>دوقلوی دیجیتال ۵ لایه:</strong> ABM تا Mean-Field</li>
                <li><strong>Doctrine-as-Code صوری:</strong> راستی‌آزمایی Z3/TLA+</li>
              </ol>
            </div>
          </div>
        </div>

        <SectionHeading title="جایگاه کفیل (KAFIL) در ادبیات علمی و پژوهشی بین‌المللی (پنج حوزه مرجع)" />
        <table className="w-full border-collapse text-[7.6pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-36">حوزه پژوهشی</th>
              <th className="p-1.5 text-right w-36">ادبیات مرجع علمی</th>
              <th className="p-1.5 text-right w-40">شکاف موجود در پژوهش‌های قبلی</th>
              <th className="p-1.5 text-right">سهم و نوآوری کفیل (KAFIL)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {SCIENTIFIC_LITERATURE_POSITIONING.map((s) => (
              <tr key={s.field}>
                <td className="p-1.5 font-mono font-bold text-[#0B192C]" dir="ltr">{s.field}</td>
                <td className="p-1.5 font-mono text-slate-700" dir="ltr">{s.literature}</td>
                <td className="p-1.5 text-[#9F1239] font-semibold">{s.gap}</td>
                <td className="p-1.5 font-bold text-[#0F766E]">{s.contribution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۷۰: فصل ۲۰ — ۶ برتری قیمت‌گذاری، استراتژی مذاکره و کف قیمت */}
      <PageFrame chapterTitle="فصل ۲۰ — استراتژی مذاکره تجاری، نقاط قوت و کف قیمت‌ها" pageNum={70}>
        <ChapterHeading
          num="۲۰"
          title="مزایای ۶ گانه مدل قیمت‌گذاری، استراتژی مذاکره و حداقل کف قیمتی (Price Floors)"
          subtitle="چارچوب انعطاف‌پذیر عقد قرارداد با تضمین حاشیه ایمنی مهندسی و کیفیت تحویل در هر ۴ بسته"
        />

        <SectionHeading title="شش برتری راهبردی ساختار قیمت‌گذاری کفیل (KAFIL) برای تصمیم‌گیرنده" />
        <div className="grid grid-cols-3 gap-2.5 mb-3 text-[7.6pt]">
          {[
            ['۱. منطقی و قابل دفاع در ممیزی', 'نرخ نفر–ماه دقیقاً منطبق بر استاندارد فنی و مهندسی بومی (۴۸ ن‌م در ۱۲ م‌ت نرم‌افزاری) بوده و از هزینه‌های کلان ۵۰–۸۰ میلیاردی مشابه خارجی به‌مراتب پایین‌تر است.'],
            ['۲. ورود تدریجی بدون ریسک (۳ تا ۱۲ م‌ت)', 'کارفرما مجبور به تعهد ۱۲ میلیاردی از روز اول نیست؛ می‌تواند با بسته Bootstrap (۳ میلیارد / ۱۲ هفته) پروژه را کلید بزند و از هفته ۱۲ ارزش ببیند.'],
            ['۳. هم‌راستایی کامل منافع طرفین', 'هیچ پولی صرفاً برای ساعات حضور پرداخت نمی‌شود؛ هر قسط مستقیماً به تحویل یک Gate (G0–G6) و آزمون کارایی متصل است.'],
            ['۴. تفکیک شفاف نرم‌افزار و سخت‌افزار', 'قیمت نرم‌افزار از هزینه سرمایه‌ای سرورها (BOM) و اشتراک فیدهای تجاری جداست تا با زیرساخت موجود کارفرما تداخل بودجه‌ای نداشته باشد.'],
            ['۵. حذف قفل‌شدگی و انتقال کامل کد', 'کارفرما مالک کامل سورس‌کد، وزن مدل‌ها و اسکیماهای داده می‌شود و هیچ وابستگی لایسنس یا کارمزد تکراری به پیمانکار ندارد.'],
            ['۶. تضمین مالی متقابل (ضمانت‌نامه‌ها)', 'ارائه ضمانت‌نامه پیش‌پرداخت (۹۰۰ م‌ت تا ۱.۸ م‌ت) و ضمانت حسن انجام کار تا ۶ ماه پس از تحویل نهایی برای صیانت کامل از اعتبار قرارداد.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded p-2.5 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-0.5">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="ماتریس ۴ گانه استراتژی مذاکره تجاری با توجه به بودجه کارفرما" />
        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-44">سناریوی مذاکره‌ای</th>
              <th className="p-1.5 text-right">راهکار اجرایی و استدلال پیشنهادی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۱. اگر بودجه کل کافی است (۱۰–۱۲ م‌ت)</td><td className="p-1.5">عقد قرارداد یکپارچه بسته Full (۱۲ م‌ت / ۴۶ هفته) یا قرارداد دو مرحله‌ای Analysis + ادامه تکمیلی با تثبیت نرخ تیم</td></tr>
            <tr><td className="p-1.5 font-bold text-[#1D4ED8]">۲. اگر کارفرما محافظه‌کار و ریسک‌گریز است</td><td className="p-1.5">شروع فوری با بسته <strong>Bootstrap (۳ م‌ت / ۱۲ هفته)</strong> برای اثبات عملکرد داشبورد و رادار تعیین و عقد متمم فازهای بعد پس از G1</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0F766E]">۳. اگر بهترین تعادل ارزش/هزینه مطلوب است</td><td className="p-1.5">پیشنهاد بسته <strong>Analysis (۵ م‌ت / ۲۰ هفته)</strong> به‌عنوان نقطه شیرین شامل L1+L2+L3، کشف علّی و آینه دشمن</td></tr>
            <tr><td className="p-1.5 font-bold text-[#9F1239]">۴. اگر درخواست تخفیف قیمتی مطرح شود</td><td className="p-1.5">مدیریت محدوده به‌جای افت کیفیت: انتقال بسته‌های زیرمجموعه غیربحرانی به فاز توسعه بعدی یا کاهش تعداد فیدهای غیردائم</td></tr>
          </tbody>
        </table>

        <SectionHeading title="حدود حداقل کف قیمت مجاز (Minimum Price Floors) بدون افت کیفیت مهندسی" />
        <div className="grid grid-cols-4 gap-2.5 text-center text-[7.6pt]">
          {COMMERCIAL_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-2">
              <div className="font-mono font-bold text-[#0B192C]" dir="ltr">{pkg.name}</div>
              <div className="text-[7.6pt] text-slate-500 my-0.5">قیمت مرجع: {pkg.priceLabel}</div>
              <div className="text-[11pt] font-black text-[#B45309]">کف قیمت: {toPersianDigits(pkg.priceFloorBillion)} م‌ت</div>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۷۱: فصل ۲۱ — حاکمیت پروژه و ماتریس RACI */}
      <PageFrame chapterTitle="فصل ۲۱ — حاکمیت پروژه و ماتریس مسئولیت‌های RACI" pageNum={71}>
        <ChapterHeading
          num="۲۱"
          title="چارچوب حاکمیت اجرایی پروژه و ماتریس مسئولیت‌های RACI"
          subtitle="تقسیم کار شفاف میان معمار کل، تیم داده، هوش مصنوعی، امنیت و فرماندهی در ۹ جریان کاری پروژه"
        />

        <SectionHeading title="ماتریس مسئولیت‌های RACI در جریان‌های کلیدی پروژه" />
        <table className="w-full border-collapse text-[7.6pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right">جریان کاری کلیدی (Workstream)</th>
              <th className="p-1.5 text-center w-18">معمار کل</th>
              <th className="p-1.5 text-center w-18">تیم داده</th>
              <th className="p-1.5 text-center w-18">تیم AI/شبیه‌ساز</th>
              <th className="p-1.5 text-center w-18">تیم امنیت</th>
              <th className="p-1.5 text-center w-18">فرمانده/کارفرما</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {RACI_MATRIX.map((r) => (
              <tr key={r.workstream}>
                <td className="p-1.5 font-bold text-[#0B192C]">{r.workstream}</td>
                <td className="p-1.5 text-center font-mono font-bold text-[#1D4ED8]">{r.arch}</td>
                <td className="p-1.5 text-center font-mono font-bold">{r.data}</td>
                <td className="p-1.5 text-center font-mono font-bold text-[#0F766E]">{r.ai}</td>
                <td className="p-1.5 text-center font-mono font-bold text-[#9F1239]">{r.sec}</td>
                <td className="p-1.5 text-center font-mono font-bold text-[#B45309]">{r.cmd}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="نهادهای حاکمیتی پروژه، ضرب‌آهنگ گزارش‌دهی و کنترل تغییر (CCB)" />
        <div className="grid grid-cols-3 gap-2.5 text-[7.5pt]">
          {[
            ['کمیته راهبری عالی (Steering Committee)', 'نشست ماهانه با حضور نماینده عالی کارفرما و معمار کل برای تصویب عبور از دروازه‌های G0–G6 و تخصیص بودجه.'],
            ['شورای معماری و امنیت (ARC / C13)', 'جلسات هفتگی ممیزی قراردادهای داده F0، بررسی گزارش‌های Z3 دکترین و پایش آزمون‌های نفوذ مستمر.'],
            ['هیئت کنترل تغییر (Change Control Board)', 'هرگونه تغییر در محدوده ۶۹ ماژول یا نیازمندی‌های ۹۰گانه نیازمند تحلیل اثر فنی، زمانی و بودجه‌ای پیش از تصویب است.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-1">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۷۲: فصل ۲۲ — برنامه جامع آزمون مهندسی و راستی‌آزمایی V&V */}
      <PageFrame chapterTitle="فصل ۲۲ — برنامه جامع آزمون مهندسی، راستی‌آزمایی V&V و رزمایش" pageNum={72}>
        <ChapterHeading
          num="۲۲"
          title="برنامه جامع راستی‌آزمایی و اعتبارسنجی مهندسی (V&V Test Suite)"
          subtitle="۶ بسته آزمون الزامی پیش از تحویل قطعی شامل آزمون بار، ممیزی کور، پس‌نگری، رزمایش ۱۴ سلول و تیم سرخ"
        />

        <SectionHeading title="ماتریس ۶ بسته آزمون V&V و شاخص‌های قطعی قبولی" />
        <table className="w-full border-collapse text-[7.5pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-14">شناسه</th>
              <th className="p-1.5 text-center w-16">فاز</th>
              <th className="p-1.5 text-right w-40">دامنه آزمون</th>
              <th className="p-1.5 text-right w-48">متدولوژی و اجرای آزمون</th>
              <th className="p-1.5 text-right">سنجه قبولی قطعی (Exit Metric)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {V_AND_V_TEST_SUITE.map((v) => (
              <tr key={v.id}>
                <td className="p-1.5 text-center font-mono font-bold text-[#1D4ED8]">{v.id}</td>
                <td className="p-1.5 text-center font-semibold">{v.phase}</td>
                <td className="p-1.5 font-bold text-[#0B192C]">{v.scope}</td>
                <td className="p-1.5 text-slate-700">{v.method}</td>
                <td className="p-1.5 font-bold text-[#0F766E]">{v.targetMetric}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid grid-cols-2 gap-3 text-[7.6pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-3">
            <div className="font-bold text-[#0B192C] mb-1">آزمون پس‌نگری تاریخی (۱۲ شوک ۱۰ ساله) + پنل ۱۰ خبره Delphi</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              پیش از اتکای عملیاتی به دوقلوی دیجیتال و آینه دشمن، داده‌های تاریخی بحران‌های گذشته بدون افشای نتایج واقعی به سیستم تزریق می‌شود تا هم انطباق MAPE زیر ۲۰٪ ثابت شود و هم امتیاز پنل ۱۰ خبره (Delphi) و ۳ رزمایش واقعی اخذ گردد.
            </p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-3">
            <div className="font-bold text-[#0B192C] mb-1">آزمون تزریق خطای آشوب (Chaos & Self-Healing Wargame)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              در ۳ رزمایش تهاجمی، قطع ناگهانی کانال مالی C1 یا ناوگان C3 شبیه‌سازی می‌شود؛ موتور M7-A باید در کمتر از ۵ ثانیه وظایف را به سلول‌های جایگزین (C5/C6) منتقل کند و امتیاز کاربردپذیری SUS بالای ۸۰ ثبت شود.
            </p>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۷۳: فصل ۲۳ — ماتریس ثبت ریسک‌های فنی–سازمانی (۸ کلان + ۶ تحویل) */}
      <PageFrame chapterTitle="فصل ۲۳ — ماتریس جامع مدیریت ریسک (۸ ریسک کلان + ۶ ریسک تحویل)" pageNum={73}>
        <ChapterHeading
          num="۲۳"
          title="ماتریس جامع ثبت ریسک‌ها: ۸ ریسک فنی–سازمانی کلان و ۶ ریسک اجرایی تحویل"
          subtitle="تمامی تهدیدهای محتمل پروژه از مسموم‌سازی داده و پیچیدگی دوقلو تا فرسایش نرخ و تعارض سلولی همراه با برنامه کاهش"
        />

        <SectionHeading title="الف) ۸ ریسک کلان فنی، داده‌ای، مدلی و امنیتی سامانه" />
        <table className="w-full border-collapse text-[7.6pt] mb-2.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-13">کد</th>
              <th className="p-1.5 text-right w-20">دسته</th>
              <th className="p-1.5 text-right w-44">شرح دقیق ریسک</th>
              <th className="p-1.5 text-center w-12">امتیاز</th>
              <th className="p-1.5 text-right">اقدام کنترلی و برنامه کاهش (Mitigation)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {EXPANDED_RISK_REGISTER.map((rk) => (
              <tr key={rk.code}>
                <td className="p-1 text-center font-mono font-bold text-[#9F1239]">{rk.code}</td>
                <td className="p-1 font-semibold text-slate-700">{rk.category}</td>
                <td className="p-1 font-bold text-[#0B192C]">{rk.risk}</td>
                <td className="p-1 text-center font-black text-[#9F1239] tabular-nums">{toPersianDigits(rk.score)}</td>
                <td className="p-1 text-slate-700">{rk.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="ب) ۶ ریسک تحویل و اجرای پیمانکاری و راهکارهای پیشگیرانه (از سند تحویل)" />
        <table className="w-full border-collapse text-[7.6pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-44">ریسک تحویل پروژه</th>
              <th className="p-1.5 text-center w-16">احتمال</th>
              <th className="p-1.5 text-center w-16">اثر</th>
              <th className="p-1.5 text-right">راهکار پیشگیرانه و واکنش اضطراری</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['۱. دسترس‌پذیری و آماده نبودن داده‌های کارفرما', 'متوسط', 'زیاد', 'استقرار کانکتورهای منعطف و شروع فوری فاز ۱ با ۲۰+ منبع باز و تجاری موجود'],
              ['۲. تغییر نیازمندی‌ها و گستره در حین توسعه', 'زیاد', 'متوسط', 'فرآیند صریح Change Control در کمیته مشترک و تحویل افزایشی بسته‌ها'],
              ['۳. پیچیدگی فنی مدل‌های علّی و Mean-Field', 'متوسط', 'متوسط', 'ساده‌سازی کنترل‌شده مرحله‌ای، نمونه‌سازی سریع و تثبیت پیش از فاز ۱'],
              ['۴. کمبود یا جابه‌جایی نیروی انسانی کلیدی', 'کم', 'زیاد', 'مستندسازی کامل از روز اول، کدنویسی استاندارد و چندمهارتی بودن اعضای ۷ نقش'],
              ['۵. تطبیق و هم‌ترازی زمانی با تغییر رژیم تحریم‌ها', 'کم', 'متوسط', 'معماری مدولار ۶۹ واحدی و موتور قابل تنظیم دکترین برای تغییر سریع قواعد'],
              ['۶. تحریم دسترسی به منابع/ابزارهای ابری بین‌المللی', 'کم', 'زیاد', 'طراحی ۱۰۰٪ بومی روی سرورهای داخلی Air-Gap با استقرار Docker/K8s بدون اینترنت'],
            ].map(([r, p, i, m]) => (
              <tr key={r}>
                <td className="p-1 font-bold text-[#0B192C]">{r}</td>
                <td className="p-1 text-center">{p}</td>
                <td className="p-1 text-center font-bold text-[#9F1239]">{i}</td>
                <td className="p-1 text-slate-700">{m}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۷۴: فصل ۲۴ — طرح استقرار، برنامه ۱۴۰ ساعته آموزش و انتقال مالکیت کامل کد */}
      <PageFrame chapterTitle="فصل ۲۴ — طرح استقرار ۴ حالته، آموزش ۱۴۰ ساعته و انتقال مالکیت" pageNum={74}>
        <ChapterHeading
          num="۲۴"
          title="طرح استقرار بومی، برنامه آموزش ۱۴۰ ساعته و انتقال کامل مالکیت کد و دانش"
          subtitle="بومی‌سازی ۱۰۰٪ در محیط Air-Gap، توانمندسازی ۷ نقش کاربری و تحویل کامل سورس‌کد بدون هیچ قفل‌شدگی"
        />

        <SectionHeading title="سرفصل‌های آموزشی جامع ۱۴۰ ساعته برای ۷ نقش سازمانی (کارگاه + شبیه‌ساز)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-40">مخاطب هدف</th>
              <th className="p-1.5 text-center w-16">ساعت</th>
              <th className="p-1.5 text-right">سرفصل‌های عملی، کارگاهی و آزمون صلاحیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۱. فرماندهان و مدیران عالی C2</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۱۶ ساعت</td><td className="p-1.5">کنسول تصمیم M7، تحلیل جبهه پارتو، تفسیر شاخص DSI، قواعد دکترین و امضای HITL</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۲. تحلیلگران اطلاعاتی (L1–L3)</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۲۸ ساعت</td><td className="p-1.5">کاوش گراف زمان‌مند Neo4j، کشف علّی KG-RAG، کتابخانه ۳۳ الگو و آینه ۴ سطحی دشمن</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۳. تحلیلگران اقتصادی و مالی</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۲۴ ساعت</td><td className="p-1.5">ممیزی مواجهه ۳۰/۹۰/۱۸۰، تحلیل ظرفیت SPFS/CIPS، تهاتر کالا و رصد دارایی دیجیتال</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۴. افسران عملیات ۱۴ سلول و تیم سرخ</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۲۴ ساعت</td><td className="p-1.5">اجرای رزمایش Mosaic C2، پروتکل خودترمیم ۵ ثانیه‌ای و نردبان تشدید ۷ سطحی</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۵. پژوهشگران AI و مدل‌سازی دوقلو</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۲۴ ساعت</td><td className="p-1.5">کالیبراسیون بیزین دوقلو، حل‌گر HJB PDE، بازی ۴ جناحه MARL و سناریوسازی PRIM/DMDU</td></tr>
            <tr><td className="p-1.5 font-bold text-[#0B192C]">۶. مدیران امنیت و DevOps بومی</td><td className="p-1.5 text-center font-bold text-[#1D4ED8]">۲۴ ساعت</td><td className="p-1.5">پشته Air-Gap کوبرنتیز، دیود نوری Data Diode، مدیریت کلید HSM، mTLS و آزمون UEBA</td></tr>
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td className="p-1.5">مجموع کل دوره توانمندسازی رسمی</td>
              <td className="p-1.5 text-center">۱۴۰ ساعت</td>
              <td className="p-1.5">به‌همراه تمرین روی سناریوهای زنده، راهنمای فارسی و گواهی راهبری مستقل</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="تعهدنامه تحویل دارایی، انتقال کامل مالکیت و پشتیبانی پس از استقرار" />
        <div className="grid grid-cols-3 gap-2.5 text-[7.5pt]">
          {[
            ['۱. مالکیت ۱۰۰٪ کد منبع و مدل‌ها', 'تمامی مخازن کد (Git + Helm Charts)، وزن مدل‌های آموزش‌دیده و اسکیماهای داده با حق دسترسی کامل و انحصاری به کارفرما منتقل می‌شود.'],
            ['۲. استقرار آفلاین بدون وابستگی', 'پکیج کامل سامانه روی رجیستری محلی Signed Harbor بدون حتی یک کیلوبایت ترافیک بیرونی در حالت Air-Gap سطح ۴ نصب و ممیزی می‌گردد.'],
            ['۳. دوره تضمین ۶ ماهه و SLA', 'پشتیبانی سه‌سطحه ۲۴×۷ (L1 زیر ۴ ساعت، L2 زیر ۱ ساعت و بحرانی L3 زیر ۱۵ دقیقه) همراه با کالیبراسیون مستمر پس از تحویل نهایی.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-1">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۷۵: فصل ۲۵ — جمع‌بندی و استنتاج نهایی */}
      <PageFrame chapterTitle="فصل ۲۵ — جمع‌بندی، استنتاج نهایی و آمادگی ورود به اجرای پروژه" pageNum={75}>
        <ChapterHeading
          num="۲۵"
          title="جمع‌بندی نهایی: ۱۳ ردیف دارایی ساخته‌شده، ۴ لبه، ۳ پیام و آماده گام بعد"
          subtitle="چکیده یک‌پارچه مهندسی، راهبردی و بازرگانی برای تصمیم‌گیری و صدور دستور آغاز فاز صفر"
        />

        <div className="grid grid-cols-12 gap-2.5 mb-2.5 text-[7.6pt]">
          <div className="col-span-7">
            <SectionHeading title="موجودی کلان ۱۳ ردیف دارایی طراحی‌شده در کفیل (KAFIL)" />
            <table className="w-full border-collapse">
              <tbody className="divide-y divide-slate-200 border border-slate-300">
                {[
                  ['۱. معماری کلان', '۷ لایه + Common Data Fabric (F0)'],
                  ['۲. ماژول‌های تخصصی', '۶۹ ماژول با پروفایل و SLA کامل'],
                  ['۳. سلول‌های Mosaic C2', '۱۴ سلول عملیاتی مستقل و خودترمیم'],
                  ['۴. نیازمندی‌های ممیزی', '۹۰ نیازمندی (۵۰ IR + ۴۰ OR)'],
                  ['۵. تکنیک‌های مقابله و فرار', '۳۳ تکنیک زنده در ۶ دسته'],
                  ['۶. فیلترهای تصمیم (MCDM)', '۶ فیلتر تطبیقی + شاخص برتری DSI'],
                  ['۷. مدل‌ها و دوقلو', '۱۱ مدل تحلیلی + دوقلوی ۵ لایه اقتصاد'],
                  ['۸. دیاگرام‌های مهندسی', '۱۳۳ دیاگرام در ۱۵ دسته (پیوست الف ص ۷۶–۷۷ + ۲۸ شکل فصول)'],
                  ['۹. استانداردهای معماری', '۴ الگوی DoDAF/TOGAF/C4/ArchiMate + ۳ نظام امنیت'],
                  ['۱۰. فازهای اجرایی و گیت‌ها', '۷ فاز (۰ تا ۶) در ۴۶ تا ۴۸ هفته و ۷ گیت'],
                  ['۱۱. بسته‌های قیمتی نرم‌افزار', '۴ بسته تجاری (۳ تا ۱۲ میلیارد تومان)'],
                  ['۱۲. بودجه کلان زیرساخت کلان', 'طرح جامع ۶۰,۳۶۰ م‌ت (GPU + OPEX + ۹۶ ن‌م)'],
                  ['۱۳. برنامه مذاکره و کف قیمت', 'استراتژی ۴ گانه + کف ۲.۵ تا ۱۰ م‌ت'],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td className="p-1 px-1.5 font-bold text-[#0B192C] bg-slate-50 w-40">{k}</td>
                    <td className="p-1 px-1.5 text-slate-700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-5 space-y-2">
            <SectionHeading title="چهار لبه برتری (۴ Edges) و ۶ ویژگی الیت" />
            <div className="border border-slate-300 rounded p-2 bg-slate-50 space-y-0.5">
              <div><strong>لبه نظری:</strong> نظام دانشی و پارادایم پیش‌بینی–عمل بومی</div>
              <div><strong>لبه سیستمی:</strong> هم‌افزایی ۷ لایه با بزرگراه داده مشترک</div>
              <div><strong>لبه عملیاتی:</strong> C2 موزائیکی ۱۴ سلول + دوقلوی آزمایش پیش‌دستانه</div>
              <div><strong>لبه فناورانه:</strong> AI علّی، MARL، Mean-Field و Air-Gap</div>
            </div>

            <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2">
              <div className="font-bold text-[#0B192C] mb-0.5">شش شاخص ممتاز (Elite Standards):</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
                جامع (۰ تا ۱۰۰)، عملی (مبتنی بر مسئله واقعی)، عمیق (بر لبه علم)، استاندارد (DoDAF/TOGAF/C4)، آماده ارائه (بسته‌های قیمتی شفاف) و متمایز از رقبای صرفاً L1–L2.
              </p>
            </div>

            <div className="border border-[#0B192C] bg-[#0B192C] text-white rounded p-2.5">
              <div className="font-bold text-[#FDE68A] text-[7.6pt] mb-0.5">کفیل (KAFIL) در یک جمله:</div>
              <p className="text-[7.6pt] leading-snug text-slate-100">
                «یک سیستم جامع ۷ لایه‌ای با ۶۹ ماژول، ۱۲ تا ۴۸ هفته، ۳ تا ۱۱ متخصص، ۳ تا ۱۲ میلیارد تومان نرم‌افزار (و حداقل ۳۸ میلیارد تومان صرفه‌جویی نسبت به نمونه خارجی).»
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2.5 text-[7.6pt]">
          <div className="col-span-6 border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2">
            <div className="font-bold text-[#0B192C] mb-1">سه پیام کلیدی و قاطع برای مشتری و کارفرما:</div>
            <ul className="list-disc list-inside space-y-0.5 text-slate-700">
              <li><strong>پیام ۱:</strong> «کفیل (KAFIL) از تحریم جلوتر است، نه اینکه فقط گزارش گذشته دهد.»</li>
              <li><strong>پیام ۲:</strong> «بومی، مستقل در Air-Gap و بدون وابستگی ابری یا قفل خارجی است.»</li>
              <li><strong>پیام ۳:</strong> «شروع سریع و کم‌ریسک با ۳ م‌ت (۱۲ هفته) تا کامل ۱۲ م‌ت و ارزش ملموس از روز اول.»</li>
            </ul>
          </div>

          <div className="col-span-6">
            <table className="w-full border-collapse border border-slate-300">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right">اقدام آماده شروع</th>
                  <th className="p-1.5 text-center w-24">وضعیت کنونی</th>
                  <th className="p-1.5 text-right">هدف گام بعدی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 font-bold">۱. ارائه اجرایی برای تصمیم‌گیرنده</td><td className="p-1 text-center text-[#0F766E] font-bold">آماده ✓</td><td className="p-1">جلسه تصمیم بسته Bootstrap/Analysis</td></tr>
                <tr><td className="p-1 font-bold">۲. پیش‌نویس قرارداد و BOM</td><td className="p-1 text-center text-[#0F766E] font-bold">آماده ✓</td><td className="p-1">نهایی‌سازی توافق‌نامه تجاری</td></tr>
                <tr><td className="p-1 font-bold">۳. تیم ۷ نقشه مهندسی</td><td className="p-1 text-center text-[#0F766E] font-bold">آماده ✓</td><td className="p-1">شروع فوری فاز صفر (G0 در هفته ۴)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۷۶: پیوست الف — فهرست کامل ۱۳۳ دیاگرام معماری (بخش اول: دسته‌های ۱، ۲ و ۳) */}
      <PageFrame chapterTitle="پیوست الف — فهرست ۱۳۳ دیاگرام معماری کفیل (KAFIL) (بخش اول)" pageNum={76}>
        <ChapterHeading
          num="الف"
          title="پیوست الف: فهرست کامل ۱۳۳ دیاگرام معماری کفیل (KAFIL) — بخش اول (دسته‌های ۱ تا ۳)"
          subtitle="پوشش کامل دیدگاه‌های راهبردی (۵)، C4 چهار سطحی (۱۳) و ۲۱ دیاگرام تخصصی کفیل (KAFIL) به‌همراه وضعیت رسم در این سند"
        />

        <div className="grid grid-cols-12 gap-2.5 text-[7.2pt] leading-tight mb-1.5">
          <div className="col-span-6">
            <SectionHeading title="دسته ۱ — دیاگرام‌های استراتژیک (۵ دیاگرام)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-[2.5px] px-1 text-center w-10">کد</th>
                  <th className="py-[2.5px] px-1 text-right">عنوان دیاگرام</th>
                  <th className="py-[2.5px] px-1 text-center w-16">استاندارد</th>
                  <th className="py-[2.5px] px-1 text-center w-14">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DIAGRAM_CATEGORY_1_STRATEGIC.map((d) => (
                  <tr key={d.id}>
                    <td className="py-[2.5px] px-1 text-center font-mono font-bold text-[#1D4ED8]">{d.id}</td>
                    <td className="py-[2.5px] px-1 font-semibold text-[#0B192C]">{d.name} — {d.figureNote}</td>
                    <td className="py-[2.5px] px-1 text-center font-mono text-[7pt]" dir="ltr">{d.standard}</td>
                    <td className="py-[2.5px] px-1 text-center font-bold text-[#0F766E]">{d.rendered ? 'رسم شد ✓' : 'کدگذاری'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-6">
            <SectionHeading title="دسته ۲ — دیاگرام‌های استاندارد C4 (۱۳ دیاگرام)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-[2.5px] px-1 text-center w-14">کد</th>
                  <th className="py-[2.5px] px-1 text-right">سطح و موضوع C4</th>
                  <th className="py-[2.5px] px-1 text-center w-10">تعداد</th>
                  <th className="py-[2.5px] px-1 text-center w-14">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DIAGRAM_CATEGORY_2_C4.map((d) => (
                  <tr key={d.id}>
                    <td className="py-[2.5px] px-1 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{d.id}</td>
                    <td className="py-[2.5px] px-1 font-semibold text-[#0B192C]">{d.name} ({d.level})</td>
                    <td className="py-[2.5px] px-1 text-center font-bold tabular-nums">{toPersianDigits(d.count)}</td>
                    <td className="py-[2.5px] px-1 text-center font-bold text-[#0F766E]">{d.rendered ? 'رسم شد ✓' : 'فاز ۰'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <SectionHeading title="دسته ۳ — دیاگرام‌های ویژه معماری کفیل (KAFIL) (۲۱ دیاگرام محوری)" />
        <table className="w-full border-collapse text-[6.8pt] leading-tight mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-[2.5px] px-1.5 text-center w-18">شناسه</th>
              <th className="py-[2.5px] px-1.5 text-right">عنوان و کارکرد دیاگرام تخصصی کفیل (KAFIL)</th>
              <th className="py-[2.5px] px-1.5 text-center w-28">ارجاع در این سند</th>
              <th className="py-[2.5px] px-1.5 text-center w-20">وضعیت در PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {DIAGRAM_CATEGORY_3_SEPEHR.map((d) => (
              <tr key={d.id}>
                <td className="py-[2px] px-1.5 text-center font-mono font-bold text-[#B45309]" dir="ltr">{d.id}</td>
                <td className="py-[2px] px-1.5 font-bold text-[#0B192C]">{d.name}</td>
                <td className="py-[2px] px-1.5 text-center font-semibold text-[#1D4ED8]">{d.figRef}</td>
                <td className="py-[2px] px-1.5 text-center font-bold text-[#0F766E]">{d.rendered ? 'رسم کامل ✓' : 'فاز ۰'}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2 text-[7.2pt] text-slate-800 prose-editorial">
          <strong>پوشش کامل ۱۰۰٪ منظومه ۱۳۳ دیاگرام معماری:</strong> تمامی <strong>۱۳۳ دیاگرام مهندسی کفیل (KAFIL)</strong> از <strong>S1 تا DM4</strong> (شامل ۵ استراتژیک، ۱۳ دیاگرام C4، ۲۱ دیاگرام ویژه و ۹۴ دیاگرام تخصصی دسته‌های ۴ تا ۱۵) به‌همراه ۲۸ شکل مهندسی برداری SVG داخل فصول، به‌صورت یکپارچه فهرست و نمایه‌سازی شده‌اند (پیوست الف — صفحات ۷۶ تا ۷۷).
        </div>
      </PageFrame>

      {/* صفحه ۷۷: پیوست الف — فهرست ۱۳۳ دیاگرام معماری (بخش دوم: دسته‌های ۴ تا ۱۵) */}
      <PageFrame chapterTitle="پیوست الف — فهرست ۱۳۳ دیاگرام معماری کفیل (KAFIL) (دسته‌های ۴ تا ۱۵)" pageNum={77}>
        <ChapterHeading
          num="الف"
          title="پیوست الف: فهرست ۱۳۳ دیاگرام معماری — بخش دوم (دسته‌های ۴ تا ۱۵ و جمع کل)"
          subtitle="پوشش دیاگرام‌های داده، یکپارچه‌سازی، امنیت، استقرار، AI/ML، عملیاتی، رفتاری، DevOps، حاکمیت، کیفیت، کسب‌وکار و DDD"
        />

        <table className="w-full border-collapse text-[7.5pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-22">بازه کد</th>
              <th className="p-1.5 text-right">دسته مهندسی و موضوع دیاگرام‌ها</th>
              <th className="p-1.5 text-center w-16">تعداد</th>
              <th className="p-1.5 text-right w-44">وضعیت پوشش و استناد در سند</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {DIAGRAM_CATEGORIES_4_TO_15.map((cat) => (
              <tr key={cat.code}>
                <td className="p-1.5 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{cat.code}</td>
                <td className="p-1.5 font-semibold text-[#0B192C]">{cat.name}</td>
                <td className="p-1.5 text-center font-black tabular-nums">{toPersianDigits(cat.count)}</td>
                <td className="p-1.5 text-[#0F766E] font-semibold">{cat.status}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td className="p-1.5 text-center font-mono" dir="ltr">15 Cat</td>
              <td className="p-1.5">جمع کل منظومه دیاگرام‌های معماری کفیل (KAFIL) (۵ استراتژیک + ۱۳ C4 + ۲۱ ویژه + ۹۴ تخصصی دسته‌های ۴–۱۵)</td>
              <td className="p-1.5 text-center tabular-nums">۱۳۳ دیاگرام</td>
              <td className="p-1.5 text-[#FDE68A]">نمایه‌سازی کامل + ۲۸ شکل SVG ✓</td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-3 gap-2.5 text-[7.5pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">انطباق با چارچوب DoDAF 2.02</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">پوشش کامل دیدگاه‌های عملیاتی (OV)، سیستمی (SV)، داده و اطلاعات (DIV) و استانداردها (StdV) در سطوح ۵ تا ۲۵.</p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">مدل‌سازی چهارلایه C4 Systems</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">نگاشت سلسله‌مراتبی از نمودار بافت کلان (L1) تا کانتینرها (L2)، ۶۹ کامپوننت (L3) و قراردادهای کد Avro (L4).</p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">رندر برداری SVG در اطلس ۳۴ صفحه‌ای</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">تمامی ۱۳۳ دیاگرام کاتالوگ (به‌همراه ۲۸ نمودار کلان فصول) با تایپوگرافی دوزبانه استاندارد، شبکه‌بندی بلوپرینت مهندسی و رنگ‌بندی لایه‌های L1–L7 رندر می‌شوند.</p>
          </div>
        </div>
      </PageFrame>
    </>
  );
};

export const PagesClosingAppendixB: React.FC = () => {
  return (
    <>
      {/* صفحه ۱۰۶: پیوست ب — واژه‌نامه تخصصی ۴ دامنه و فرهنگ اختصارات مرجع */}
      <PageFrame chapterTitle="پیوست ب — واژه‌نامه تخصصی ۴ دامنه و فرهنگ اختصارات مرجع" pageNum={APPENDIX_B_PAGE}>
        <ChapterHeading
          num="ب"
          title="پیوست ب: واژه‌نامه تخصصی کفیل (KAFIL) در چهار دامنه و فرهنگ اختصارات فنی"
          subtitle="تعریف دقیق اصطلاحات معماری، تصمیم‌سازی، فرماندهی موزائیکی و هوش مصنوعی برای هم‌زبانی فنی و مدیریتی"
        />

        <div className="grid grid-cols-2 gap-3 mb-3 text-[7.6pt]">
          {APPENDIX_B_GLOSSARY_DOMAINS.map((dom) => (
            <div key={dom.title} className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2.5 bg-slate-50/70">
              <div className="font-extrabold text-[#0B192C] border-b border-slate-200 pb-1 mb-1.5 text-[8.4pt]">
                {dom.title}
              </div>
              <div className="space-y-1">
                {dom.entries.map((e) => (
                  <div key={e.term} className="leading-snug">
                    <span className="font-mono font-bold text-[#0B192C]" dir="ltr">{e.term}: </span>
                    <span className="text-slate-700">{e.definition}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <SectionHeading title="فرهنگ اختصارات فنی و عملیاتی مرجع" />
        <div className="grid grid-cols-3 gap-2 text-[7.6pt]">
          {[
            ['COP', 'تصویر عملیاتی مشترک بلادرنگ بر پایه ۷ گراف L2'],
            ['VOI', 'ارزش اطلاعات در استنتاج فعال حسگرهای L1'],
            ['TDA / Betti-1', 'همولوژی پایدار توپولوژیک کشف کارتل و حلقه پنهان'],
            ['KG-RAG', 'تولید تقویت‌شده با بازیابی لنگرانداخته روی گراف دانش'],
            ['Do-Calculus', 'حساب مداخله علّی برای جداسازی علیت از همبستگی'],
            ['DMDU / Info-Gap', 'تصمیم‌گیری تحت عدم‌قطعیت عمیق و شکاف اطلاعاتی'],
            ['PRIM', 'روش استقرای قواعد صبور برای کشف مرزهای شکست'],
            ['HJB PDE', 'معادله همیلتون–ژاکوبی–بلمن در بازی‌های میدان–میانگین'],
            ['MLS / CDS', 'امنیت چندسطحی ۴ تراز و کنترل تبادل مرزی (Data Diode)'],
            ['PQC (ML-KEM/DSA)', 'رمزنگاری مقاوم در برابر رایانش کوانتومی'],
            ['ZKP (zk-SNARKs)', 'اثبات دانایی صفر انطباق بدون افشای جزئیات حساس'],
            ['HITL / WORM', 'انسان در حلقه با امضای رمزنگاری و دفتر شواهد تغییرناپذیر'],
          ].map(([acr, def]) => (
            <div key={acr} className="border border-slate-300 rounded px-2 py-1.5 bg-white">
              <span className="font-mono font-bold text-[#1D4ED8]" dir="ltr">{acr}: </span>
              <span className="text-slate-700">{def}</span>
            </div>
          ))}
        </div>
      </PageFrame>
    </>
  );
};

export const PagesClosingBackCover: React.FC = () => {
  return (
    <>
      {/* صفحه ۸۲: پشت جلد رسمی آتلیه نشر کفیل (KAFIL) */}
      <article
        data-testid="pdf-page"
        data-page-num={TOTAL_PAGES}
        data-duplex-side="recto"
        className="a4-page a4-page-dark relative flex flex-col justify-between bg-[#0F1218] text-[#F6F3EC]"
      >
        {/* Subtle Architectural Edge Lines */}
        <svg
          viewBox="0 0 794 1123"
          style={{ direction: 'ltr' }}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <line x1="54" y1="0" x2="54" y2="1123" stroke="#D97742" strokeOpacity="0.3" strokeWidth="0.9" />
          <line x1="740" y1="0" x2="740" y2="1123" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.7" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[8.2pt] text-[#CEC9BE] border-b border-white/15 pb-3">
          <span className="font-mono tracking-[0.14em]" dir="ltr">KAFIL · STRATEGIC MONOGRAPH · V3.0</span>
          <span>محرمانه راهبردی — ویژه تصمیم‌گیرندگان عالی</span>
        </div>

        <div className="relative z-10 my-auto text-center px-6 flex flex-col items-center">
          <div className="w-22 h-22 bg-[#171C26] border border-[#D97742]/80 flex items-center justify-center p-4 mb-6">
            <KafilVectorLogo size={58} variant="3d" />
          </div>

          <div className="text-[9pt] text-[#D97742] font-bold mb-3">
            پایان سند مرجع معماری، کاتالوگ ۶۹ ماژول، ۹۰ نیازمندی و پیوست‌های فنی کفیل
          </div>

          <h2 className="text-[28pt] font-black text-[#F6F3EC] leading-tight mb-2">
            سامانه راهبردی اطلاعات اقتصادی <span className="text-[#78BCC9]">کفیل (KAFIL)</span>
          </h2>
          <div className="font-mono text-[9.5pt] text-[#D97742] font-bold tracking-[0.18em] mb-6" dir="ltr">
            STRATEGIC ECONOMIC INTELLIGENCE PLATFORM · GUARDIAN OF CONTINUITY
          </div>

          <div className="flex items-center justify-center gap-2 w-48 mb-6" aria-hidden="true">
            <span className="w-16 h-[1.5px] bg-[#D97742]" />
            <span className="w-6 h-[1.5px] bg-[#3B8296]" />
            <span className="flex-1 h-[1px] bg-white/20" />
          </div>

          <p className="font-editorial text-[10.2pt] text-[#E2DDD2] max-w-xl mx-auto leading-[1.9] mb-8">
            این مونوگراف تحویل نهایی شامل معماری جامع هفت لایه (F0 + L1–L7)، ۶۹ ماژول تخصصی، ۱۴ سلول فرماندهی موزائیکی، ۹۰ نیازمندی ممیزی‌پذیر، پشته امنیت اعتماد صفر و پسا‌کوانتومی، ۴ بسته تجاری (۳ تا ۱۲ میلیارد تومان)، طرح زیرساختی کلان (۶۰.۳۶ میلیارد تومان) و پیوست‌های معماری زیرساخت است.
          </p>

          <div className="grid grid-cols-4 border-t border-b border-white/15 divide-x divide-x-reverse divide-white/15 text-center w-full max-w-3xl mx-auto mb-8 py-4">
            {[
              ['۷ لایه + F0', 'یکپارچگی شناخت تا کنش'],
              ['۶۹ ماژول', 'میکروسرویس کامل با SLA'],
              ['۱۴ سلول C2', 'خودترمیم زیر ۵ ثانیه'],
              ['۹۰ نیازمندی', '۵۰ اطلاعاتی و ۴۰ عملیاتی'],
            ].map(([v, l]) => (
              <div key={l} className="px-3">
                <div className="text-[12.5pt] font-black text-[#78BCC9] mb-1 tabular-nums">{v}</div>
                <div className="text-[7.4pt] text-[#CEC9BE]">{l}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-b border-[#D97742]/45 py-3.5 px-6 max-w-2xl mx-auto text-[8.6pt] text-[#E2DDD2] leading-relaxed font-editorial">
            <strong className="text-[#D97742]">گام بعدی عملیاتی:</strong> تعیین بسته ورود (پیشنهاد ویژه: بسته <strong>Analysis — ۵ م‌ت / ۲۰ هفته</strong> یا <strong>Bootstrap — ۳ م‌ت / ۱۲ هفته</strong>)، تشکیل جلسه Kickoff و آغاز فوری فاز صفر جهت تصویب دروازه G0 در هفته چهارم.
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[8.2pt] text-[#CEC9BE] pt-4 border-t border-white/15">
          <span>کمیته مهندسی سیستم و پژوهش‌های راهبردی کفیل (KAFIL) · انتشار ۱۴۰۴</span>
          <span className="font-bold text-[#F6F3EC] tabular-nums">
            صفحه {toPersianDigits(TOTAL_PAGES)} از {toPersianDigits(TOTAL_PAGES)}
          </span>
        </div>
      </article>
    </>
  );
};
