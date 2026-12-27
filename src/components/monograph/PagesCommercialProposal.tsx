import React from 'react';
import { toPersianDigits } from '../../engine/architecture';
import {
  ANALYSIS_PACKAGE_TRANCHES,
  COMMERCIAL_PACKAGES,
  FULL_PACKAGE_TRANCHES,
  SOFTWARE_PHASE_PRICING,
} from '../../engine/deliveryDocumentData';
import {
  ADMIN_OVERHEAD_BREAKDOWN,
  CAPEX_HARDWARE_ITEMS,
  CASH_FLOW_QUARTERLY,
  CONTRACTUAL_SAFEGUARDS,
  DETAILED_WBS_TASKS,
  FINANCIAL_SENSITIVITY_SCENARIOS,
  INVESTOR_ROI_CASES,
  INVESTOR_UNIT_ECONOMICS,
  MODULE_CATEGORY_COSTS,
  OPEX_ANNUAL_ITEMS,
  PAYMENT_TRANCHES,
  PHASE_FINANCIAL_BURN,
  ROLE_HR_COST_BREAKDOWN,
  ROLE_PHASE_ALLOCATION,
  computeFinancialSummary,
  computeHrCostTotals,
} from '../../engine/proposalData';
import { FinancialBudgetAndBurnChart } from '../AnalyticalCharts';
import { ChapterHeading, PageFrame, SectionHeading } from './MonographPrimitives';

export const PagesCommercialProposal: React.FC = () => {
  const fin = computeFinancialSummary();
  const hrTotals = computeHrCostTotals();
  const wbsPart1 = DETAILED_WBS_TASKS.filter((t) => t.phaseId <= 3);
  const wbsPart2 = DETAILED_WBS_TASKS.filter((t) => t.phaseId >= 4);
  const part1PM = wbsPart1.reduce((s, t) => s + t.personMonths, 0);
  const part1Cost = wbsPart1.reduce((s, t) => s + t.costMT, 0);
  const part2PM = wbsPart2.reduce((s, t) => s + t.personMonths, 0);
  const part2Cost = wbsPart2.reduce((s, t) => s + t.costMT, 0);

  const phaseRoleSums = [0, 1, 2, 3, 4, 5, 6].map((pIdx) => ({
    pm: ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.phasePMs[pIdx], 0),
    mt: ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.phasePMs[pIdx] * r.monthlyRateMT, 0),
  }));
  const totalStaffCount = ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.headcount, 0);
  const totalTrackAPM = ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.trackAPMs, 0);

  const cfYear1Labor = CASH_FLOW_QUARTERLY.slice(0, 4).reduce((s, c) => s + c.laborOutMT, 0);
  const cfYear1Capex = CASH_FLOW_QUARTERLY.slice(0, 4).reduce((s, c) => s + c.capexOutMT, 0);
  const cfYear1Opex = CASH_FLOW_QUARTERLY.slice(0, 4).reduce((s, c) => s + c.opexOutMT, 0);
  const cfTotalOut3Y = CASH_FLOW_QUARTERLY.reduce((s, c) => s + c.totalOutflowMT, 0);
  const cfTotalIn3Y = CASH_FLOW_QUARTERLY.reduce((s, c) => s + c.trancheInflowMT, 0);

  return (
    <>
      {/* صفحه ۵۸: فصل ۱۹ — پروپوزال تجاری نرم‌افزار (مسیر الف: ۴ بسته ۳ تا ۱۲ میلیارد تومان) */}
      <PageFrame chapterTitle="فصل ۱۹ — پروپوزال تجاری نرم‌افزار: ۴ بسته قیمتی، پرداخت و ضمانت" pageNum={58}>
        <ChapterHeading
          num="۱۹"
          title="پروپوزال تجاری نرم‌افزار (مسیر الف): ۴ بسته قیمتی (۳ تا ۱۲ م‌ت)، پرداخت و ضمانت"
          subtitle="مدل تحویل پیمانکاری–نرم‌افزاری مبتنی بر دستاوردهای مرحله‌ای در بستر دیتاسنتر آماده کارفرما (۴۸ نفر–ماه · ۴۶ هفته)"
        />

        <SectionHeading title="چهار بسته تجاری سامانه نرم‌افزاری کفیل (KAFIL) (بسته Analysis نقطه ورود پیشنهادی)" />
        <div className="grid grid-cols-4 gap-2.5 mb-2.5 text-[7.5pt]">
          {COMMERCIAL_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded p-2.5 border flex flex-col justify-between ${
                pkg.recommended
                  ? 'border-[#1D4ED8] border-t-2 border-t-[#1D4ED8] bg-blue-50/40'
                  : 'border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-mono font-black text-[9pt] text-[#11141B]" dir="ltr">{pkg.name.replace('⭐', '').trim()}</span>
                  {pkg.recommended && (
                    <span className="text-[#A6431A] text-[7pt] font-bold whitespace-nowrap shrink-0">
                      · منتخب پیشنهادی
                    </span>
                  )}
                </div>
                <div className="text-[11.5pt] font-black text-[#1D4ED8] leading-tight mb-0.5">{pkg.priceLabel}</div>
                <div className="font-bold text-slate-600 mb-1.5">{pkg.durationLabel}</div>
                <p className="prose-editorial text-slate-700 leading-snug mb-1.5 text-[7.4pt]">{pkg.scopeDetail}</p>
              </div>
              <div className="border-t border-slate-200 pt-1 text-[7.2pt] text-slate-600">
                <div>ضمانت پیش‌پرداخت: <strong>{pkg.prepayGuaranteeLabel}</strong></div>
                <div>ضمانت حسن انجام: <strong>{pkg.performanceGuaranteeLabel}</strong></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-2.5 text-[7.5pt] mb-2">
          <div className="col-span-6">
            <SectionHeading title="قیمت‌گذاری تفکیکی ۷ فاز بسته Full (جمع: ۱۲ میلیارد تومان)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1 text-right">فاز</th>
                  <th className="p-1 text-center w-14">مدت</th>
                  <th className="p-1 text-right">تحویل‌دادنی</th>
                  <th className="p-1 text-center w-18">مبلغ (تومان)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SOFTWARE_PHASE_PRICING.map((sp) => (
                  <tr key={sp.phase}>
                    <td className="p-1 font-bold text-[#0B192C]">{sp.phase}: {sp.title}</td>
                    <td className="p-1 text-center">{toPersianDigits(sp.durationWeeks)} هـ</td>
                    <td className="p-1 text-slate-700">{sp.deliverable}</td>
                    <td className="p-1 text-center font-bold text-[#1D4ED8]">{sp.priceLabel}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#0B192C] text-white font-extrabold">
                  <td className="p-1">جمع کل بسته کامل نرم‌افزاری</td>
                  <td className="p-1 text-center">۴۶ هفته</td>
                  <td className="p-1">کل ۶۹ ماژول</td>
                  <td className="p-1 text-center">۱۲ میلیارد</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="col-span-6 space-y-2">
            <div>
              <SectionHeading title="برنامه پرداخت بسته Analysis (۵ م‌ت) و بسته Full (۱۲ م‌ت)" />
              <div className="grid grid-cols-2 gap-1.5">
                <table className="w-full border-collapse border border-slate-300 text-[7.3pt]">
                  <thead><tr className="bg-[#0B192C] text-white"><th colSpan={3} className="p-1 text-right">بسته ۵ میلیاردی Analysis</th></tr></thead>
                  <tbody className="divide-y divide-slate-200">
                    {ANALYSIS_PACKAGE_TRANCHES.map((t) => (
                      <tr key={t.stage}><td className="p-1 font-semibold">{t.stage}</td><td className="p-1 text-center">{toPersianDigits(t.percent)}٪</td><td className="p-1 font-bold text-[#1D4ED8]">{t.amountLabel}</td></tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full border-collapse border border-slate-300 text-[7.3pt]">
                  <thead><tr className="bg-[#0B192C] text-white"><th colSpan={3} className="p-1 text-right">بسته ۱۲ میلیاردی Full</th></tr></thead>
                  <tbody className="divide-y divide-slate-200">
                    {FULL_PACKAGE_TRANCHES.map((t) => (
                      <tr key={t.stage}><td className="p-1 font-semibold">{t.stage}</td><td className="p-1 text-center">{toPersianDigits(t.percent)}٪</td><td className="p-1 font-bold text-[#0B192C]">{t.amountLabel}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2 text-[7.3pt]">
              <div className="font-bold text-[#0B192C] mb-0.5">تطبیق نرخ نفر–ماه و سربار تحویل مستقل بسته‌ها (۱۰۰٪ تراز):</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.3pt]">
                نرخ یکنواخت قرارداد تجاری نرم‌افزار <strong>۲۵۰ م‌ت/ن‌م</strong> (۴۸ ن‌م × ۲۵۰ = ۱۲,۰۰۰ م‌ت) است. در بسته‌های تکی Bootstrap (۲.۷۵+۰.۲۵=۳ م‌ت)، Analysis (۴.۷۵+۰.۲۵=۵ م‌ت) و Decision (۶.۲۵+۰.۲۵=۶.۵ م‌ت)، مبلغ <strong>۲۵۰ م‌ت</strong> بابت سخت‌سازی و تحویل مستقل لحاظ شده که در بسته Full ضمن فاز ۶ (۷۵۰ م‌ت) تجمیع می‌گردد. قیمت‌های نرم‌افزاری بدون سخت‌افزار GPU و اشتراک فید پولی هستند.
              </p>
            </div>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۵۹: فصل ۱۹ — طرح کلان Turnkey (۶۰,۳۶۰ م‌ت)، مقایسه دو مسیر و منحنی S-Curve */}
      <PageFrame chapterTitle="فصل ۱۹ — معماری مالی طرح کلان Turnkey و منحنی جریان هزینه" pageNum={59}>
        <ChapterHeading
          num="۱۹"
          title="طرح مالی کلان Turnkey (۶۰,۳۶۰ م‌ت): مقایسه دو مسیر تملک و ساختار اعتبار"
          subtitle="چارچوب یکپارچه مقایسه مسیر نرم‌افزاری (مسیر الف) با مسیر کلان زیرساختی–عملیاتی (مسیر ب) در افق ۴۸ هفته و ۳ سال"
        />

        <div className="grid grid-cols-2 gap-2.5 mb-2 text-[7.3pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#0B192C] bg-slate-50 rounded p-2">
            <div className="font-extrabold text-[#0B192C] mb-0.5">مسیر الف — توسعه نرم‌افزار محض (۳ تا ۱۲ م‌ت)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.2pt]">
              مناسب زمانی است که کارفرما دارای سرور GPU، بستر دیتاسنتر و تیم راهبری فید داده است. شامل ۴۸ نفر–ماه فشرده (۲۵۰ م‌ت/ن‌م) در ۴۶ هفته با قیمت یکپارچه <strong>۱۲,۰۰۰ م‌ت</strong> و بسته‌های پلکانی ۳، ۵ و ۶.۵ میلیارد تومانی.
            </p>
          </div>
          <div className="border border-[#1D4ED8] border-t-2 border-t-[#1D4ED8] bg-blue-50/40 rounded p-2">
            <div className="font-extrabold text-[#1D4ED8] mb-0.5">مسیر ب — طرح کلان Turnkey کلیدتحویل (۶۰,۳۶۰ م‌ت)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.2pt]">
              شامل تحویل کلاستر GPU/Air-Gap (۳۸,۰۰۰ م‌ت CAPEX)، فیدهای داده و تیم سرخ سال اول (۸,۰۰۰ م‌ت OPEX) و تیم کامل ۴۸ هفته‌ای (<strong>۱۱ متخصص در ۷ نقش · ۹۶ ن‌م · ۱۴,۳۶۰ م‌ت</strong>)؛ مجموع اعتبار سال اول <strong>۶۰,۳۶۰ م‌ت</strong>.
            </p>
          </div>
        </div>

        <div className="w-full mb-2 border border-slate-300 rounded p-0.5 bg-white">
          <FinancialBudgetAndBurnChart />
          <div className="text-center text-[7pt] text-slate-600">
            شکل ۲۸ — ترکیب بودجه کلان ۶۰,۳۶۰ میلیون تومانی (سخت‌افزار، نیروی انسانی و OPEX سال اول) و منحنی S-Curve تجمعی
          </div>
        </div>

        <SectionHeading title="ترازنامه جامع تلفیق مالی طرح کلان Turnkey و راهنمای صفحات ممیزی مالی" />
        <table className="w-full border-collapse text-[7.3pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-48">سرفصل بودجه‌ای کلان</th>
              <th className="p-1.5 text-center w-22">مبلغ (م‌ت)</th>
              <th className="p-1.5 text-center w-18">سهم سال ۱</th>
              <th className="p-1.5 text-center w-18">سهم TCO 3Y</th>
              <th className="p-1.5 text-right">مرجع جدول تفصیلی و ممیزی در همین فصل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="p-1.5 font-bold text-[#0B192C]">۱. دستمزد تخصصی ۱۱ نفر در ۷ نقش (۹۶ ن‌م)</td>
              <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(fin.totalLaborMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">۲۳.۷۹٪</td>
              <td className="p-1.5 text-center tabular-nums">۱۸.۸۱٪</td>
              <td className="p-1.5 text-slate-700">ص ۶۰ (ماتریس ۷×۷)، ص ۶۱ (دستمزد/بیمه/مالیات/سربار) و ص ۶۲–۶۳ (WBS)</td>
            </tr>
            <tr>
              <td className="p-1.5 font-bold text-[#0B192C]">۲. زیرساخت سخت‌افزار GPU و امنیت (CAPEX)</td>
              <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(fin.totalCapexMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">۶۲.۹۶٪</td>
              <td className="p-1.5 text-center tabular-nums">۴۹.۷۶٪</td>
              <td className="p-1.5 text-slate-700">صفحه ۶۴ (جدول CPX-01 تا CPX-05 و توجیه GPU)</td>
            </tr>
            <tr>
              <td className="p-1.5 font-bold text-[#0B192C]">۳. بهره‌برداری، فیدهای داده و SLA سال ۱</td>
              <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(fin.totalAnnualOpexMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">۱۳.۲۵٪</td>
              <td className="p-1.5 text-center tabular-nums">۱۰.۴۸٪</td>
              <td className="p-1.5 text-slate-700">صفحه ۶۵ (جدول OPX-01..04 و منحنی Burn فازی)</td>
            </tr>
            <tr className="bg-blue-50/70 font-bold">
              <td className="p-1.5 text-[#0B192C]">جمع کل اعتبار ۴۸ هفته‌ای (سال ۱ کامل)</td>
              <td className="p-1.5 text-center text-[#1D4ED8] tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))} م‌ت</td>
              <td className="p-1.5 text-center tabular-nums">۱۰۰.۰۰٪</td>
              <td className="p-1.5 text-center tabular-nums">۷۹.۰۵٪</td>
              <td className="p-1.5 text-slate-700">صفحه ۶۶ (جریان نقدینگی فصلی و ۷ قسط دروازه‌ای)</td>
            </tr>
            <tr>
              <td className="p-1.5 font-bold text-[#0B192C]">۴. بهره‌برداری سال‌های دوم و سوم (OPEX Y2+Y3)</td>
              <td className="p-1.5 text-center font-bold text-[#0F766E] tabular-nums">{toPersianDigits((fin.totalAnnualOpexMT * 2).toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center text-slate-400">—</td>
              <td className="p-1.5 text-center tabular-nums">۲۰.۹۵٪</td>
              <td className="p-1.5 text-slate-700">صفحات ۶۷–۶۸ (توجیه اقتصادی ROI و تضامین قراردادی)</td>
            </tr>
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td className="p-1.5">هزینه کل مالکیت سه‌ساله (3-Year TCO)</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.threeYearTcoMT.toLocaleString('en-US'))} م‌ت</td>
              <td className="p-1.5 text-center text-slate-300">—</td>
              <td className="p-1.5 text-center tabular-nums">۱۰۰.۰٪</td>
              <td className="p-1.5">معادل ۷۶.۳۶ میلیارد تومان در افق ۳۶ ماهه</td>
            </tr>
          </tfoot>
        </table>
      </PageFrame>

      {/* صفحه ۶۰: فصل ۱۹ — ماتریس دقیق نفرات، نقش‌ها و تخصیص نفر-ماه در ۷ فاز */}
      <PageFrame chapterTitle="فصل ۱۹ — ماتریس تیم اجرایی، نفرات، نرخ‌ها و تخصیص فازی ۹۶ نفر–ماه" pageNum={60}>
        <ChapterHeading
          num="۱۹"
          title="تخصیص دقیق نیروی انسانی، نقش‌ها، ارشدیت و بودجه نفر–ماه در تمام فازها"
          subtitle="ماتریس مهندسی ظرفیت (FTE-Validated): رعایت سقف نفر–ماه مجاز هر نقش در هر فاز بدون هم‌پوشانی غیرواقعی"
        />

        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded px-2 py-1.5 mb-1.5 text-[7pt] text-slate-800 prose-editorial leading-snug">
          <strong>کنترل ظرفیت واقعی نیروی انسانی (FTE Capacity Check):</strong> تیم اجرایی شامل <strong>{toPersianDigits(totalStaffCount)} متخصص تمام‌وقت در ۷ رده</strong> است. در هر فاز با طول <span dir="ltr">W</span> هفته، نفر–ماه تخصیص‌یافته هر نقش از سقف ظرفیت فیزیکی <strong>تعداد نفرات × سقف ماهانه فاز</strong> تجاوز نمی‌کند و جمع کل دقیقاً برابر با <strong>{toPersianDigits(fin.totalPersonMonths)} نفر–ماه ({toPersianDigits(fin.totalLaborMT.toLocaleString('en-US'))} م‌ت)</strong> در طرح کلان و <strong>{toPersianDigits(totalTrackAPM)} نفر–ماه</strong> در مسیر نرم‌افزاری است.
        </div>

        <SectionHeading title="ماتریس تخصیص نفر–ماه ۷ نقش تخصصی در فازهای ۰ تا ۶ (جمع کلان: ۹۶ ن‌م / نرم‌افزاری: ۴۸ ن‌م)" />
        <table className="w-full border-collapse text-[6.8pt] leading-tight mb-2">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1 text-center w-7">کد</th>
              <th className="py-1 px-1.5 text-right w-48">عنوان نقش تخصصی</th>
              <th className="py-1 px-0.5 text-center w-7">نفر</th>
              <th className="py-1 px-0.5 text-center w-9">نرخ</th>
              <th className="py-1 px-0.5 text-center w-7">ف۰</th>
              <th className="py-1 px-0.5 text-center w-7">ف۱</th>
              <th className="py-1 px-0.5 text-center w-7">ف۲</th>
              <th className="py-1 px-0.5 text-center w-7">ف۳</th>
              <th className="py-1 px-0.5 text-center w-7">ف۴</th>
              <th className="py-1 px-0.5 text-center w-7">ف۵</th>
              <th className="py-1 px-0.5 text-center w-7">ف۶</th>
              <th className="py-1 px-1 text-center w-11">Track A</th>
              <th className="py-1 px-1 text-center w-10">ن‌م کل</th>
              <th className="py-1 px-1 text-center w-14">جمع (م‌ت)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ROLE_PHASE_ALLOCATION.map((r) => (
              <tr key={r.code}>
                <td className="py-1 px-1 text-center font-mono font-black text-[#1D4ED8]">{r.code}</td>
                <td className="py-1 px-1.5 font-bold text-[#0B192C] whitespace-nowrap">{r.role}</td>
                <td className="py-1 px-0.5 text-center font-bold tabular-nums">{toPersianDigits(r.headcount)}</td>
                <td className="py-1 px-0.5 text-center font-mono tabular-nums">{toPersianDigits(r.monthlyRateMT)}</td>
                {r.phasePMs.map((pm, idx) => (
                  <td key={idx} className={`py-1 px-0.5 text-center tabular-nums ${pm === 0 ? 'text-slate-300' : 'font-semibold text-slate-800'}`}>
                    {toPersianDigits(pm)}
                  </td>
                ))}
                <td className="py-1 px-1 text-center font-semibold text-[#0F766E] bg-emerald-50/40 tabular-nums">{toPersianDigits(r.trackAPMs)}</td>
                <td className="py-1 px-1 text-center font-black text-[#0B192C] tabular-nums">{toPersianDigits(r.totalPM)}</td>
                <td className="py-1 px-1 text-center font-black text-[#1D4ED8] tabular-nums">{toPersianDigits(r.totalMT.toLocaleString('en-US'))}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 text-[#0B192C] font-bold border-t border-slate-300">
              <td colSpan={4} className="py-1 px-1.5 text-right">جمع نفر–ماه فاز (تطابق عمودی با جدول Burn)</td>
              {phaseRoleSums.map((ps, idx) => (
                <td key={idx} className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(ps.pm)}</td>
              ))}
              <td className="py-1 px-1 text-center text-[#0F766E] tabular-nums">{toPersianDigits(totalTrackAPM)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.totalPersonMonths)}</td>
              <td className="py-1 px-1 text-center tabular-nums">—</td>
            </tr>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={4} className="py-1 px-1.5 text-right">هزینه دقیق نیروی انسانی هر فاز (میلیون تومان)</td>
              {phaseRoleSums.map((ps, idx) => (
                <td key={idx} className="py-1 px-0.5 text-center tabular-nums text-[6.3pt]">{toPersianDigits(ps.mt.toLocaleString('en-US'))}</td>
              ))}
              <td className="py-1 px-1 text-center text-[#FDE68A] tabular-nums">۱۲,۰۰۰</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.weightedAvgMonthlyRateMT)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.totalLaborMT.toLocaleString('en-US'))}</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="مشخصات صلاحیت حرفه‌ای، نرخ‌ها و شرح مسئولیت کلیدی ۷ نقش تیم اجرایی" />
        <table className="w-full border-collapse text-[6.8pt] leading-tight">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1 text-center w-8">کد</th>
              <th className="py-1 px-1.5 text-right w-44">جایگاه سازمانی</th>
              <th className="py-1 px-1 text-center w-28">سابقه و تراز علمی</th>
              <th className="py-1 px-1 text-center w-14">سهم</th>
              <th className="py-1 px-1.5 text-right">تکالیف محوری و تحویل‌دادنی‌های تحت مسئولیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ROLE_PHASE_ALLOCATION.map((r) => {
              const pct = Math.round((r.totalMT / fin.totalLaborMT) * 1000) / 10;
              return (
                <tr key={r.code}>
                  <td className="py-[3px] px-1 text-center font-mono font-bold text-[#1D4ED8]">{r.code}</td>
                  <td className="py-[3px] px-1.5 font-bold text-[#0B192C] whitespace-nowrap">{r.role}</td>
                  <td className="py-[3px] px-1 text-center font-mono text-[6.5pt] text-slate-600 whitespace-nowrap" dir="ltr">{r.seniority}</td>
                  <td className="py-[3px] px-1 text-center font-bold text-[#0F766E] tabular-nums">{toPersianDigits(pct)}٪</td>
                  <td className="py-[3px] px-1.5 text-slate-700">{r.responsibilityScope}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۶۱: فصل ۱۹ — آنالیز تفکیکی هزینه‌های منابع انسانی، دستمزد، بیمه، مالیات و سربار اداری */}
      <PageFrame chapterTitle="فصل ۱۹ — تحلیل حسابداری دستمزد، بیمه، مالیات و سربار اداری تیم اجرایی" pageNum={61}>
        <ChapterHeading
          num="۱۹"
          title="تحلیل حسابداری هزینه‌های منابع انسانی: دستمزد ماهانه، بیمه، مالیات و سربار اداری"
          subtitle="تطبیق کامل نرخ‌های نفر–ماه (۱۴,۳۶۰ م‌ت) با استاندارد حسابداری ۱ و ۲۵، قانون تأمین اجتماعی (سقف ماده ۳۹) و ماده ۸۵ مالیات‌ها"
        />

        <div className="grid grid-cols-4 gap-2 mb-1.5 text-center text-[6.7pt]">
          {[
            ['بهای تمام‌شده تیم (۹۶ ن‌م)', `${toPersianDigits(hrTotals.grandTotalLaborMT.toLocaleString('en-US'))} م‌ت`, `${toPersianDigits(hrTotals.totalDirectAndStatutoryMT.toLocaleString('en-US'))} م‌ت مستقیم+قانونی (۸۶.۸٪)`],
            ['جمع ناخالص حقوق (Gross)', `${toPersianDigits(hrTotals.totalGrossSalaryMT.toLocaleString('en-US'))} م‌ت`, `خالص ${toPersianDigits(hrTotals.totalNetSalaryMT.toLocaleString('en-US'))} + بیمه ۵۰۶ + مالیات ۱,۵۸۶`],
            ['حق بیمه و مالیات قانونی', `${toPersianDigits((hrTotals.totalInsuranceMT + hrTotals.totalPayrollTaxMT).toLocaleString('en-US'))} م‌ت`, `بیمه ${toPersianDigits(hrTotals.totalInsuranceMT.toLocaleString('en-US'))} (${toPersianDigits(hrTotals.avgInsurancePct.toFixed(1))}٪) + مالیات ${toPersianDigits(hrTotals.avgTaxPct.toFixed(1))}٪`],
            ['ذخایر و سربار جذب‌شده', `${toPersianDigits(hrTotals.totalAdminOverheadMT.toLocaleString('en-US'))} م‌ت`, `سربار ${toPersianDigits(hrTotals.totalPureOverheadMT.toLocaleString('en-US'))} (${toPersianDigits(hrTotals.avgPureOverheadPct.toFixed(1))}٪) + سنوات ${toPersianDigits(hrTotals.totalStatutoryAccrualMT)}`],
          ].map(([lbl, val, sub], idx) => (
            <div key={lbl} className={`border rounded px-1.5 py-1 ${idx === 0 ? 'border-[#1D4ED8] bg-blue-50/40' : 'border-slate-300 bg-slate-50'}`}>
              <div className="font-bold text-slate-600">{lbl}</div>
              <div className={`text-[9.6pt] font-black my-0.5 tabular-nums ${idx === 0 ? 'text-[#1D4ED8]' : 'text-[#0B192C]'}`}>{val}</div>
              <div className="text-[6pt] text-[#0F766E] font-semibold leading-tight whitespace-nowrap">{sub}</div>
            </div>
          ))}
        </div>

        <SectionHeading title="الف) دفتر حسابداری دستمزد ماهانه و بهای تمام‌شده ۷ نقش تخصصی (میلیون تومان به ازای هر نفر–ماه)" />
        <table className="w-full border-collapse text-[6.3pt] leading-tight mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-white/15">
              <th colSpan={3} className="py-[2.5px] px-1 text-center bg-[#0F2440]">شناسنامه نقش و ظرفیت</th>
              <th colSpan={4} className="py-[2.5px] px-1 text-center bg-[#1E3A5F]">حقوق ناخالص و کسور قانونی (م‌ت/ماه)</th>
              <th colSpan={2} className="py-[2.5px] px-1 text-center bg-[#0F2440]">تعهد کارفرما و سربار</th>
              <th colSpan={2} className="py-[2.5px] px-1 text-center bg-[#0B192C]">بهای تمام‌شده کل</th>
            </tr>
            <tr className="bg-[#162C46] text-slate-100 border-b border-[#0B192C]">
              <th className="py-1 px-0.5 text-center w-6">کد</th>
              <th className="py-1 px-1 text-right w-40">عنوان نقش تخصصی</th>
              <th className="py-1 px-0.5 text-center w-9">نفر/ن‌م</th>
              <th className="py-1 px-0.5 text-center w-11">خالص</th>
              <th className="py-1 px-0.5 text-center w-12">بیمه پرسنل</th>
              <th className="py-1 px-0.5 text-center w-10">مالیات</th>
              <th className="py-1 px-0.5 text-center w-12 text-[#FDE68A]">ناخالص</th>
              <th className="py-1 px-0.5 text-center w-12">بیمه کارفرما</th>
              <th className="py-1 px-0.5 text-center w-12">سربار/ذخیره</th>
              <th className="py-1 px-0.5 text-center w-12">نرخ کل</th>
              <th className="py-1 px-1 text-center w-14">جمع ۴۸ هـ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ROLE_HR_COST_BREAKDOWN.map((r) => (
              <tr key={r.code}>
                <td className="py-[2.5px] px-0.5 text-center font-mono font-bold text-[#1D4ED8]">{r.code}</td>
                <td className="py-[2.5px] px-1 font-bold text-[#0B192C] whitespace-nowrap">{r.role}</td>
                <td className="py-[2.5px] px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(r.headcount)} / {toPersianDigits(r.totalPM)}</td>
                <td className="py-[2.5px] px-0.5 text-center font-semibold text-slate-800 tabular-nums">{toPersianDigits(r.netSalaryMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center tabular-nums">{toPersianDigits(r.employeeAndSuppInsMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center tabular-nums">{toPersianDigits(r.payrollTaxMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center font-bold text-[#0B192C] bg-amber-50/60 tabular-nums">{toPersianDigits(r.grossSalaryMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center tabular-nums">{toPersianDigits(r.employerInsuranceMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center text-[#B45309] font-semibold tabular-nums">{toPersianDigits(r.adminOverheadMT)}</td>
                <td className="py-[2.5px] px-0.5 text-center font-black text-[#0B192C] bg-slate-50 tabular-nums">{toPersianDigits(r.monthlyRateMT)}</td>
                <td className="py-[2.5px] px-1 text-center font-black text-[#1D4ED8] tabular-nums">{toPersianDigits(r.totalMT.toLocaleString('en-US'))}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 text-[#0B192C] font-bold border-t border-slate-300">
              <td colSpan={2} className="py-1 px-1 text-right">جمع هزینه ۴۸ هفته به تفکیک سرفصل (میلیون تومان)</td>
              <td className="py-1 px-0.5 text-center tabular-nums">۱۱ / ۹۶</td>
              <td className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(hrTotals.totalNetSalaryMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(hrTotals.totalEmployeeAndSuppInsMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(hrTotals.totalPayrollTaxMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center bg-amber-50 tabular-nums">{toPersianDigits(hrTotals.totalGrossSalaryMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(hrTotals.totalEmployerInsuranceMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center text-[#B45309] tabular-nums">{toPersianDigits(hrTotals.totalAdminOverheadMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-0.5 text-center tabular-nums">{toPersianDigits(fin.weightedAvgMonthlyRateMT)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(hrTotals.grandTotalLaborMT.toLocaleString('en-US'))}</td>
            </tr>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={3} className="py-1 px-1 text-right whitespace-nowrap">سهم درصدی از کل بودجه انسانی (۱۴,۳۶۰ م‌ت)</td>
              <td className="py-1 px-0.5 text-center text-[#FDE68A] tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgNetPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgEmpInsPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgTaxPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center text-[#FDE68A] tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgGrossPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgEmployerInsPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgOverheadPct.toFixed(1))}٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">میانگین</td>
              <td className="py-1 px-1 text-center tabular-nums whitespace-nowrap">۱۰۰.۰٪</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="ب) دفتر تفکیکی مراکز هزینه، ذخایر قانونی و نرخ جذب سربار (جمع: ۲,۵۱۰ م‌ت = ۲۶.۱۵ م‌ت به ازای هر ن‌م)" />
        <table className="w-full border-collapse text-[6.2pt] leading-tight mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1 text-center w-14">کد / حساب</th>
              <th className="py-1 px-1 text-right w-46">سرفصل مرکز هزینه و طبقه‌بندی استاندارد</th>
              <th className="py-1 px-0.5 text-center w-11">جذب/ن‌م</th>
              <th className="py-1 px-0.5 text-center w-12">ماهانه (۱۲م)</th>
              <th className="py-1 px-0.5 text-center w-12">جمع ۴۸ هـ</th>
              <th className="py-1 px-0.5 text-center w-11">سهم سربار</th>
              <th className="py-1 px-0.5 text-center w-10">سهم کل</th>
              <th className="py-1 px-1 text-right">مبنای محاسبه حسابداری و اسناد مثبته ممیزی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ADMIN_OVERHEAD_BREAKDOWN.map((adm) => (
              <tr key={adm.code}>
                <td className="py-[2px] px-1 text-center">
                  <div className="font-mono font-bold text-[#0B192C]">{adm.code}</div>
                  <div className="font-mono text-[5.4pt] text-[#1D4ED8]" dir="ltr">{adm.glAccountCode}</div>
                </td>
                <td className="py-[2px] px-1">
                  <div className="font-bold text-[#0B192C]">{adm.category}</div>
                  <div className="text-[5.6pt] text-[#0F766E] font-semibold">{adm.costType}</div>
                </td>
                <td className="py-[2px] px-0.5 text-center font-mono font-bold text-[#B45309] tabular-nums">{toPersianDigits(adm.perPmMT.toFixed(2))}</td>
                <td className="py-[2px] px-0.5 text-center font-mono tabular-nums">{toPersianDigits(adm.monthlyEquivMT.toFixed(2))}</td>
                <td className="py-[2px] px-0.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(adm.total48WeekMT)}</td>
                <td className="py-[2px] px-0.5 text-center font-semibold text-[#0F766E] tabular-nums">{toPersianDigits(adm.shareOfOverheadPct.toFixed(1))}٪</td>
                <td className="py-[2px] px-0.5 text-center text-slate-600 tabular-nums">{toPersianDigits(adm.shareOfLaborPct.toFixed(1))}٪</td>
                <td className="py-[2px] px-1 text-slate-700">
                  <div className="font-semibold text-[#0B192C]">{adm.allocationBasis}</div>
                  <div className="text-[5.6pt] text-slate-500">{adm.details}</div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 text-[#0B192C] font-bold border-t border-slate-300">
              <td colSpan={2} className="py-1 px-1 text-right">تفکیک طبقه‌بندی استاندارد حسابداری (مراکز هزینه ۶۱۰۱–۶۲۰۱ vs ۵۲۰۴)</td>
              <td colSpan={3} className="py-1 px-1 text-center text-[#1D4ED8] whitespace-nowrap">سربار محض: ۱,۸۹۰ م‌ت (۱۹.۶۹ م‌ت/ن‌م · ۱۳.۲٪)</td>
              <td colSpan={3} className="py-1 px-1 text-right text-[#0F766E] whitespace-nowrap">ذخیره عیدی و سنوات ماده ۲۴: ۶۲۰ م‌ت (۶.۴۶ م‌ت/ن‌م · ۴.۳٪)</td>
            </tr>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={2} className="py-1 px-1 text-right">جمع کل سربار جذب‌شده و ذخایر قانونی تیم (۹۶ ن‌م / ۱۲ ماه تقویمی)</td>
              <td className="py-1 px-0.5 text-center text-[#FDE68A] tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgOverheadPerPmMT.toFixed(2))}</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">۲۰۹.۱۷</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.totalAdminOverheadMT.toLocaleString('en-US'))} م‌ت</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">۱۰۰.۰٪</td>
              <td className="py-1 px-0.5 text-center tabular-nums whitespace-nowrap">{toPersianDigits(hrTotals.avgOverheadPct.toFixed(1))}٪</td>
              <td className="py-1 px-1">تسویه بر اساس لیست بیمه، اظهارنامه مالیات حقوق و سند مرکز هزینه</td>
            </tr>
          </tfoot>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded px-2.5 py-1.5 text-[6.4pt] text-slate-800 prose-editorial leading-snug">
          <strong>معادله تطبیق حسابداری و مبنای اسناد مثبته (استاندارد حسابداری ۱ و ۲۵):</strong>{' '}
          <span className="font-semibold text-[#0B192C]">
            ۸,۰۹۸ (خالص) + ۵۰۶ (بیمه کارمند ۷٪ با سقف و تکمیلی) + ۱,۵۸۶ (مالیات پلکانی ماده ۸۵) = ۱۰,۱۹۰ م‌ت ناخالص حقوق (۷۱.۰٪)
          </span>{' '}
          ← به‌علاوه{' '}
          <span className="font-semibold text-[#1D4ED8]">۱,۶۶۰ م‌ت بیمه سهم کارفرما ۲۳٪ با لحاظ سقف تأمین اجتماعی (۱۱.۶٪)</span> ={' '}
          <strong>۱۱,۸۵۰ م‌ت بهای مستقیم کار (۸۲.۵٪)</strong> ← به‌علاوه{' '}
          <strong>۶۲۰ م‌ت ذخیره قانونی عیدی و سنوات ماده ۲۴ قانون کار (۴.۳٪)</strong> ={' '}
          <strong>۱۲,۴۷۰ م‌ت تعهدات مستقیم نیروی انسانی (۸۶.۸٪)</strong> ← به‌علاوه{' '}
          <strong>۱,۸۹۰ م‌ت سربار محض کارگاه امن SCIF، استهلاک کیت و حاکمیت (۱۳.۲٪)</strong> ={' '}
          <strong className="text-[#0F766E]">۱۴,۳۶۰ م‌ت تراز قطعی بودجه انسانی (۹۶ ن‌م)</strong>.
        </div>
      </PageFrame>

      {/* صفحه ۶۲: فصل ۱۹ — ساختار شکست کار تفصیلی (WBS) بخش اول: فازهای ۰ تا ۳ (۱۶ تسک) */}
      <PageFrame chapterTitle="فصل ۱۹ — ساختار شکست کار تفصیلی (WBS): فازهای ۰ تا ۳ (T0.1–T3.4)" pageNum={62}>
        <ChapterHeading
          num="۱۹"
          title="ساختار شکست کار تفصیلی (WBS) — بخش اول: تسک‌های فازهای ۰ تا ۳ (هفته ۱ تا ۲۶)"
          subtitle="ریز فعالیت‌ها، ماژول‌های تحت پوشش، ترکیب دقیق نفرات هر تسک، نفر–ماه، هزینه مستقیم و شرط قبولی گیت"
        />

        <table className="w-full border-collapse text-[6.5pt] leading-tight mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1 text-center w-10">شناسه</th>
              <th className="py-1 px-1 text-center w-14">فاز/بازه</th>
              <th className="py-1 px-1.5 text-right">شرح دقیق تسک و ماژول‌های مشمول</th>
              <th className="py-1 px-1 text-center w-24">نقش‌ها و نفرات</th>
              <th className="py-1 px-1 text-center w-9">ن‌م</th>
              <th className="py-1 px-1 text-center w-12">مبلغ (م‌ت)</th>
              <th className="py-1 px-1.5 text-right w-40">معیار قطعی پذیرش و خروجی ممیزی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {wbsPart1.map((t) => (
              <tr key={t.id} className={t.phaseId % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                <td className="py-[2.5px] px-1 text-center font-mono font-bold text-[#1D4ED8]">{t.id}</td>
                <td className="py-[2.5px] px-1 text-center font-semibold text-[#0B192C]">
                  <div>ف{toPersianDigits(t.phaseId)} · {t.gate}</div>
                  <div className="text-[5.9pt] text-slate-500">{t.weekRange}</div>
                </td>
                <td className="py-[2.5px] px-1.5">
                  <div className="font-bold text-[#0B192C]">{t.titleFa}</div>
                  <div className="font-mono text-[5.9pt] text-[#0F766E]" dir="ltr">{t.modulesCovered}</div>
                </td>
                <td className="py-[2.5px] px-1 text-center font-mono font-semibold text-slate-700">{t.rolesSummary}</td>
                <td className="py-[2.5px] px-1 text-center font-bold tabular-nums">{toPersianDigits(t.personMonths)}</td>
                <td className="py-[2.5px] px-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(t.costMT.toLocaleString('en-US'))}</td>
                <td className="py-[2.5px] px-1.5 text-slate-700">{t.exitCriteria}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={4} className="py-1 px-1.5 text-right">جمع کل تسک‌های بخش اول WBS (فاز ۰: ۸ ن‌م + فاز ۱: ۱۶ ن‌م + فاز ۲: ۱۶ ن‌م + فاز ۳: ۱۲ ن‌م)</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(part1PM)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(part1Cost.toLocaleString('en-US'))} م‌ت</td>
              <td className="py-1 px-1.5">تحویل کامل F0 و لایه‌های L1 تا L4 در هفته ۲۶</td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-4 gap-2 text-center text-[6.8pt]">
          {[
            ['فاز ۰ (T0.1–T0.4)', '۸ نفر–ماه · ۱,۱۸۵ م‌ت', 'معماری F0 و ممیزی G0'],
            ['فاز ۱ (T1.1–T1.4)', '۱۶ نفر–ماه · ۲,۴۱۵ م‌ت', '۹ جریان L1 و ۷ گراف L2'],
            ['فاز ۲ (T2.1–T2.4)', '۱۶ نفر–ماه · ۲,۴۲۰ م‌ت', 'علّیت SCM، ۳۳ الگو و آینه'],
            ['فاز ۳ (T3.1–T3.4)', '۱۲ نفر–ماه · ۱,۸۱۰ م‌ت', 'MCDM، DSI و کنسول S-C2'],
          ].map(([p, v, d]) => (
            <div key={p} className="border border-slate-300 bg-slate-50 rounded p-1">
              <div className="font-bold text-[#0B192C]">{p}</div>
              <div className="font-black text-[#1D4ED8] my-0.5 tabular-nums">{v}</div>
              <div className="text-[6.2pt] text-slate-600">{d}</div>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۶۳: فصل ۱۹ — ساختار شکست کار (WBS) بخش دوم: فازهای ۴ تا ۶ و تراز لایه‌ای */}
      <PageFrame chapterTitle="فصل ۱۹ — ساختار شکست کار (WBS): فازهای ۴ تا ۶ و تراز لایه‌ای ۶۹ ماژول" pageNum={63}>
        <ChapterHeading
          num="۱۹"
          title="ساختار شکست کار تفصیلی (WBS) — بخش دوم: فازهای ۴ تا ۶ (هفته ۲۷ تا ۴۸) و تراز کل"
          subtitle="تسک‌های دوقلوی دیجیتال، فرماندهی موزائیکی و سخت‌سازی Air-Gap به‌همراه تطبیق ۱۰۰٪ بودجه مهندسی با ۶۹ ماژول"
        />

        <table className="w-full border-collapse text-[6.4pt] leading-tight mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1 text-center w-10">شناسه</th>
              <th className="py-1 px-1 text-center w-14">فاز/بازه</th>
              <th className="py-1 px-1.5 text-right">شرح دقیق تسک و ماژول‌های مشمول</th>
              <th className="py-1 px-1 text-center w-26">نقش‌ها و نفرات</th>
              <th className="py-1 px-1 text-center w-9">ن‌م</th>
              <th className="py-1 px-1 text-center w-12">مبلغ (م‌ت)</th>
              <th className="py-1 px-1.5 text-right w-40">معیار قطعی پذیرش و خروجی ممیزی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {wbsPart2.map((t) => (
              <tr key={t.id} className={t.phaseId % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                <td className="py-[2px] px-1 text-center font-mono font-bold text-[#1D4ED8]">{t.id}</td>
                <td className="py-[2px] px-1 text-center font-semibold text-[#0B192C]">
                  <div>ف{toPersianDigits(t.phaseId)} · {t.gate}</div>
                  <div className="text-[5.8pt] text-slate-500">{t.weekRange}</div>
                </td>
                <td className="py-[2px] px-1.5">
                  <div className="font-bold text-[#0B192C]">{t.titleFa}</div>
                  <div className="font-mono text-[5.8pt] text-[#0F766E]" dir="ltr">{t.modulesCovered}</div>
                </td>
                <td className="py-[2px] px-1 text-center font-mono font-semibold text-slate-700">{t.rolesSummary}</td>
                <td className="py-[2px] px-1 text-center font-bold tabular-nums">{toPersianDigits(t.personMonths)}</td>
                <td className="py-[2px] px-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(t.costMT.toLocaleString('en-US'))}</td>
                <td className="py-[2px] px-1.5 text-slate-700">{t.exitCriteria}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 text-[#0B192C] font-bold border-t border-slate-300">
              <td colSpan={4} className="py-0.5 px-1.5 text-right">جمع کل تسک‌های بخش دوم (فاز ۴: ۲۰ ن‌م/۲,۹۹۰ + فاز ۵: ۱۶ ن‌م/۲,۳۵۵ + فاز ۶: ۸ ن‌م/۱,۱۸۵)</td>
              <td className="py-0.5 px-1 text-center tabular-nums">{toPersianDigits(part2PM)}</td>
              <td className="py-0.5 px-1 text-center tabular-nums">{toPersianDigits(part2Cost.toLocaleString('en-US'))} م‌ت</td>
              <td className="py-0.5 px-1.5">تحویل L5–L7 و تایید G6</td>
            </tr>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={4} className="py-1 px-1.5 text-right">جمع تراز کل ۲۸ تسک WBS (بخش اول ۵۲ ن‌م + بخش دوم ۴۴ ن‌م = کل پروژه)</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(part1PM + part2PM)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits((part1Cost + part2Cost).toLocaleString('en-US'))} م‌ت</td>
              <td className="py-1 px-1.5">انطباق ۱۰۰٪ با ۹۶ ن‌م / ۱۴,۳۶۰ م‌ت</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="تطبیق هزینه مهندسی به تفکیک ۸ لایه معماری و ۶۹ ماژول تخصصی" />
        <table className="w-full border-collapse text-[6.5pt] leading-tight">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1.5 text-right w-44">رده لایه معماری و فاز مرتبط</th>
              <th className="py-1 px-1 text-center w-20">تعداد ماژول</th>
              <th className="py-1 px-1 text-center w-10">نفر–ماه</th>
              <th className="py-1 px-1 text-center w-13">مبلغ (م‌ت)</th>
              <th className="py-1 px-1 text-center w-10">سهم</th>
              <th className="py-1 px-1.5 text-right">تحویل‌دادنی کلیدی منطبق با فاز</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MODULE_CATEGORY_COSTS.map((mc) => (
              <tr key={mc.category}>
                <td className="py-[2px] px-1.5 font-bold text-[#0B192C] whitespace-nowrap">{mc.category}</td>
                <td className="py-[2px] px-1 text-center font-mono whitespace-nowrap">{mc.modulesCount}</td>
                <td className="py-[2px] px-1 text-center font-bold tabular-nums">{toPersianDigits(mc.personMonths)}</td>
                <td className="py-[2px] px-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(mc.laborShareMT.toLocaleString('en-US'))}</td>
                <td className="py-[2px] px-1 text-center text-slate-700 tabular-nums">{toPersianDigits(mc.percentShare)}٪</td>
                <td className="py-[2px] px-1.5 text-slate-600">{mc.deliverable}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td className="py-1 px-1.5">جمع کل تراز مهندسی لایه‌ها</td>
              <td className="py-1 px-1 text-center tabular-nums">۶۹ ماژول + F0</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.totalPersonMonths)}</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.totalLaborMT.toLocaleString('en-US'))}</td>
              <td className="py-1 px-1 text-center tabular-nums">۱۰۰٪</td>
              <td className="py-1 px-1.5">تراز ۱۰۰٪ با جدول WBS و ماتریس ۷×۷</td>
            </tr>
          </tfoot>
        </table>
      </PageFrame>

      {/* صفحه ۶۴: فصل ۱۹ — سرفصل تجهیزاتی و سرمایه‌ای (CAPEX = ۳۸,۰۰۰ م‌ت) */}
      <PageFrame chapterTitle="فصل ۱۹ — سرمایه‌گذاری سخت‌افزاری، کلاستر GPU و امنیت مرزی (CAPEX)" pageNum={64}>
        <ChapterHeading
          num="۱۹"
          title="تفکیک بودجه سرمایه‌ای زیرساخت، سرورهای GPU و امنیت مرزی (CAPEX)"
          subtitle="جمع کل سرمایه‌گذاری سخت‌افزاری مرجع: ۳۸,۰۰۰ میلیون تومان (۱۰۰٪ اختیاری در صورت وجود زیرساخت آماده کارفرما)"
        />

        <SectionHeading title="جدول فهرست تجهیزات سرمایه‌ای، کلاسترهای پردازشی و شبکه Air-Gap" />
        <table className="w-full border-collapse text-[7.1pt] leading-tight mb-2">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1 text-center w-12">کد</th>
              <th className="p-1 text-right w-40">رده سخت‌افزار</th>
              <th className="p-1 text-right">مشخصات فنی دقیق و معماری ظرفیت</th>
              <th className="p-1 text-center w-14">تعداد</th>
              <th className="p-1 text-center w-14">سهم</th>
              <th className="p-1 text-center w-18">بهای واحد</th>
              <th className="p-1 text-center w-20">مبلغ کل (م‌ت)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {CAPEX_HARDWARE_ITEMS.map((c) => {
              const pct = Math.round((c.totalMT / fin.totalCapexMT) * 1000) / 10;
              return (
                <tr key={c.code}>
                  <td className="p-1 text-center font-mono font-bold text-[#0B192C]">{c.code}</td>
                  <td className="p-1 font-bold text-[#0B192C]">{c.category}</td>
                  <td className="p-1 text-slate-700">{c.spec}</td>
                  <td className="p-1 text-center font-semibold">{c.qty}</td>
                  <td className="p-1 text-center tabular-nums text-slate-600">{toPersianDigits(pct)}٪</td>
                  <td className="p-1 text-center font-mono tabular-nums">{toPersianDigits(c.unitPriceMT.toLocaleString('en-US'))}</td>
                  <td className="p-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(c.totalMT.toLocaleString('en-US'))}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={4} className="p-1 text-right">جمع کل سرمایه‌گذاری سخت‌افزاری و تجهیزات امنیتی (CAPEX)</td>
              <td className="p-1 text-center tabular-nums">۱۰۰٪</td>
              <td className="p-1 text-center text-slate-300">—</td>
              <td className="p-1 text-center tabular-nums">{toPersianDigits(fin.totalCapexMT.toLocaleString('en-US'))} م‌ت</td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-3 gap-2 text-[7.1pt] mb-2">
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">۱. بهینه‌سازی کلاستر GPU با HJB</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7pt]">
              اجرای مدل‌های زبانی بومی بدون اینترنت در محیط Air-Gap (لایه L3) و بازی ۴ جناحه MARL (لایه L6) نیازمند حافظه HBM3 است. با تقلیل معادلات Mean-Field HJB، نیاز سخت‌افزاری به تنها ۲ گره ۸×GPU محدود شده و ۳۰ میلیارد تومان صرفه‌جویی سخت‌افزاری ایجاد کرده است.
            </p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#0F766E] rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">۲. حق مالکیت مطلق و حذف رنت ابری</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7pt]">
              کلیه تجهیزات مستقیماً به نام کارفرما خریداری و با پلاک اموال در مرکز داده مستقر می‌گردد. هیچ‌گونه وابستگی به زیرساخت ابری خارجی، رنت اشتراکی یا قفل لایسنس سخت‌افزاری در سیستم وجود ندارد و ارزش اسقاطی سخت‌افزار متعلق به سرمایه‌گذار است.
            </p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] rounded p-2 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">۳. هم‌افزایی در سناریوی دیتاسنتر آماده</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7pt]">
              چنانچه کارفرما بخشی از سرورهای حافظه‌محور و شبکه ۱۰۰GbE را در اختیار داشته باشد (سناریوی بهینه جدول صفحه ۶۷)، بخش متناظر از CAPEX (حدود ۱۰ میلیارد تومان) حذف و اعتبار کل پروژه از ۶۰,۳۶۰ به ۴۷,۸۰۰ میلیون تومان کاهش می‌یابد.
            </p>
          </div>
        </div>

        <SectionHeading title="زمان‌بندی تدارکات و استقرار مرحله‌ای تجهیزات سرمایه‌ای (فاز ۰ تا فاز ۵)" />
        <table className="w-full border-collapse text-[7.1pt] leading-tight">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1 text-right w-26">پنجره تحویل</th>
              <th className="p-1 text-center w-20">سهم CAPEX</th>
              <th className="p-1 text-right">اقلام تحویلی در محل کارفرما و کارکرد عملیاتی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr><td className="p-1 font-bold text-[#0B192C]">فاز ۰ (هفته ۱–۴)</td><td className="p-1 text-center font-bold text-[#1D4ED8] tabular-nums">۱۲,۵۰۰ م‌ت</td><td className="p-1">تحویل ۱ گره GPU، سه سرور هسته حافظه‌محور، سوئیچ‌های ۱۰۰GbE و رک فارادی</td></tr>
            <tr><td className="p-1 font-bold text-[#0B192C]">فاز ۱ (هفته ۵–۱۲)</td><td className="p-1 text-center font-bold text-[#1D4ED8] tabular-nums">۱۴,۰۰۰ م‌ت</td><td className="p-1">گره دوم GPU، سه سرور تکمیلی کلاستر Neo4j/Kafka و ۲ سرور ذخیره‌سازی NVMe</td></tr>
            <tr><td className="p-1 font-bold text-[#0B192C]">فاز ۲ (هفته ۱۳–۲۰)</td><td className="p-1 text-center font-bold text-[#1D4ED8] tabular-nums">۶,۵۰۰ م‌ت</td><td className="p-1">تکمیل مخزن ۵۰۰TB تمام‌NVMe و نصب دو جفت دیود نوری Data Diode و ماژول HSM</td></tr>
            <tr><td className="p-1 font-bold text-[#0B192C]">فاز ۳–۵ (هفته ۲۱–۴۴)</td><td className="p-1 text-center font-bold text-[#1D4ED8] tabular-nums">۵,۰۰۰ م‌ت</td><td className="p-1">۸ ایستگاه کاری امن اپراتورها، تجهیزات اتاق جنگ فرماندهی و سخت‌افزار افزونه لبه</td></tr>
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۶۵: فصل ۱۹ — هزینه‌های بهره‌برداری سالانه (OPEX) و جریان هزینه فازی S-Curve */}
      <PageFrame chapterTitle="فصل ۱۹ — هزینه‌های بهره‌برداری سالانه (OPEX) و جریان هزینه فازی" pageNum={65}>
        <ChapterHeading
          num="۱۹"
          title="هزینه‌های بهره‌برداری سالانه (OPEX)، جریان هزینه فازی و جمع کل مالکیت ۳ ساله (TCO)"
          subtitle={`OPEX سالانه: ${toPersianDigits(fin.totalAnnualOpexMT.toLocaleString('en-US'))} م‌ت · بودجه ۴۸ هفته کلان: ${toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))} م‌ت · TCO سه‌ساله: ${toPersianDigits(fin.threeYearTcoMT.toLocaleString('en-US'))} م‌ت`}
        />

        <SectionHeading title="جدول تفکیک هزینه‌های جاری سالانه و تأمین جریان‌های داده (OPEX)" />
        <table className="w-full border-collapse text-[7.5pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-14">کد</th>
              <th className="p-1.5 text-right w-44">عنوان ردیف جاری</th>
              <th className="p-1.5 text-center w-22">دوره</th>
              <th className="p-1.5 text-center w-22">مبلغ سالانه (م‌ت)</th>
              <th className="p-1.5 text-center w-14">سهم</th>
              <th className="p-1.5 text-right">توجیه عملیاتی و تداوم کارایی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {OPEX_ANNUAL_ITEMS.map((o) => {
              const sharePct = Math.round((o.annualMT / fin.totalAnnualOpexMT) * 1000) / 10;
              return (
                <tr key={o.code}>
                  <td className="p-1.5 text-center font-mono font-bold text-[#0B192C]">{o.code}</td>
                  <td className="p-1.5 font-bold text-[#0B192C]">{o.item}</td>
                  <td className="p-1.5 text-center">{o.periodicity}</td>
                  <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(o.annualMT.toLocaleString('en-US'))}</td>
                  <td className="p-1.5 text-center text-slate-700 tabular-nums">{toPersianDigits(sharePct)}٪</td>
                  <td className="p-1.5 text-slate-700">{o.purpose}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={3} className="p-1.5 text-right">جمع کل هزینه بهره‌برداری سالانه (OPEX = ۶۶۶.۷ م‌ت/ماه)</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.totalAnnualOpexMT.toLocaleString('en-US'))} م‌ت</td>
              <td className="p-1.5 text-center tabular-nums">۱۰۰٪</td>
              <td className="p-1.5">شامل فیدهای بین‌المللی، SOC، کالیبراسیون و SLA</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="جدول جریان هزینه فازی (S-Curve Burn Schedule) منطبق با ماتریس ۷×۷ نیروی انسانی" />
        <table className="w-full border-collapse text-[7.5pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-32">فاز اجرا</th>
              <th className="p-1.5 text-center w-14">نفر–ماه</th>
              <th className="p-1.5 text-center w-20">نیروی انسانی</th>
              <th className="p-1.5 text-center w-20">تجهیزات CAPEX</th>
              <th className="p-1.5 text-center w-18">جاری OPEX</th>
              <th className="p-1.5 text-center w-20">جمع فاز</th>
              <th className="p-1.5 text-center w-24">تجمعی تا پایان</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {PHASE_FINANCIAL_BURN.map((pb) => (
              <tr key={pb.phase}>
                <td className="p-1.5 font-bold text-[#0B192C]">{pb.phase}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(pb.personMonths)}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(pb.laborMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(pb.capexMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(pb.opexMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center font-semibold text-slate-800 tabular-nums">{toPersianDigits(pb.phaseTotalMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(pb.cumulativeMT.toLocaleString('en-US'))} م‌ت</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td className="p-1.5">جمع کل ۴۸ هفته</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.totalPersonMonths)}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.totalLaborMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.totalCapexMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.totalAnnualOpexMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))} م‌ت</td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-3 gap-2.5 text-center text-[7.6pt]">
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-slate-600">بودجه ۴۸ هفته (سال ۱ کامل)</div>
            <div className="text-[12pt] font-black text-[#0B192C] mt-0.5 tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))} م‌ت</div>
          </div>
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-slate-600">هزینه نگهداری سال‌های ۲ و ۳</div>
            <div className="text-[12pt] font-black text-[#0F766E] mt-0.5 tabular-nums">{toPersianDigits((fin.totalAnnualOpexMT * 2).toLocaleString('en-US'))} م‌ت</div>
          </div>
          <div className="border border-[#1D4ED8] border-t-2 rounded p-2.5 bg-blue-50/40">
            <div className="font-bold text-[#0B192C]">هزینه کل مالکیت ۳ ساله (TCO)</div>
            <div className="text-[12pt] font-black text-[#1D4ED8] mt-0.5 tabular-nums">{toPersianDigits(fin.threeYearTcoMT.toLocaleString('en-US'))} م‌ت</div>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۶۶: فصل ۱۹ — جریان نقدینگی فصلی (Cash Flow) و جدول ۷ مرحله‌ای اقساط */}
      <PageFrame chapterTitle="فصل ۱۹ — مدل جریان نقدینگی سه‌ماهه و برنامه اقساط دروازه‌ای" pageNum={66}>
        <ChapterHeading
          num="۱۹"
          title="مدل جریان نقدینگی فصلی (Q1–Q4 و ۳ ساله) و برنامه اقساط پرداخت طرح کلان"
          subtitle="هم‌ترازی دقیق جریان ورودی اقساط کارفرما، خروجی سرمایه و ارزش عملیاتی آزادشده در پایان هر فصل"
        />

        <SectionHeading title="الف) پیش‌بینی جریان نقدینگی، تعهد سرمایه در گردش و دستاوردهای فصلی (افق ۳۶ ماهه)" />
        <table className="w-full border-collapse text-[6.8pt] leading-tight mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-32">دوره / فصل مالی</th>
              <th className="p-1.5 text-center w-22">فاز و گیت</th>
              <th className="p-1.5 text-center w-13">دستمزد</th>
              <th className="p-1.5 text-center w-13">CAPEX</th>
              <th className="p-1.5 text-center w-12">OPEX</th>
              <th className="p-1.5 text-center w-14">خروجی کل</th>
              <th className="p-1.5 text-center w-14">اقساط واریزی</th>
              <th className="p-1.5 text-center w-16">تجمعی پرداخت</th>
              <th className="p-1.5 text-right">قابلیت عملیاتی آزادشده در پایان دوره</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {CASH_FLOW_QUARTERLY.map((cf, idx) => (
              <tr key={cf.period} className={idx >= 4 ? 'bg-emerald-50/40' : ''}>
                <td className="p-1.5 font-bold text-[#0B192C]">{cf.period}</td>
                <td className="p-1.5 text-center font-semibold text-[#0F766E]">{cf.phasesCovered}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cf.laborOutMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cf.capexOutMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cf.opexOutMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center font-bold tabular-nums">{toPersianDigits(cf.totalOutflowMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(cf.trancheInflowMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-center font-black text-[#0B192C] tabular-nums">{toPersianDigits(cf.cumInflowMT.toLocaleString('en-US'))}</td>
                <td className="p-1.5 text-slate-700">{cf.capabilityUnlocked}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 text-[#0B192C] font-bold border-t border-slate-300">
              <td colSpan={2} className="p-1.5 text-right">جمع سال اول (فاز ۰ تا ۶ · ۴۸ هفته)</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfYear1Labor.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfYear1Capex.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfYear1Opex.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center text-[#1D4ED8] tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(fin.total48WeekBudgetMT.toLocaleString('en-US'))}</td>
              <td className="p-1.5">تراز کامل جریان نقدینگی سال اول</td>
            </tr>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={5} className="p-1.5 text-right">جمع کل جریان نقدینگی سه‌ساله (TCO 36 Months)</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfTotalOut3Y.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfTotalIn3Y.toLocaleString('en-US'))}</td>
              <td className="p-1.5 text-center tabular-nums">{toPersianDigits(cfTotalIn3Y.toLocaleString('en-US'))} م‌ت</td>
              <td className="p-1.5">مالکیت کامل دارایی + ۳ سال پایداری عملیاتی</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="ب) جدول ۷ مرحله‌ای اقساط پرداخت طرح کلان (اتصال ۱۰۰٪ به دروازه‌های ممیزی G0–G6)" />
        <table className="w-full border-collapse text-[7.1pt] leading-snug">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1.5 text-right w-40">عنوان قسط</th>
              <th className="py-1 px-1 text-center w-16">دروازه</th>
              <th className="py-1 px-1 text-center w-10">هفته</th>
              <th className="py-1 px-1 text-center w-10">درصد</th>
              <th className="py-1 px-1 text-center w-18">مبلغ (م‌ت)</th>
              <th className="py-1 px-1.5 text-right">شرط قطعی آزادسازی قسط</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {PAYMENT_TRANCHES.map((pt) => (
              <tr key={pt.tranche}>
                <td className="py-[3px] px-1.5 text-[#0B192C] font-bold">{pt.tranche}</td>
                <td className="py-[3px] px-1 text-center font-mono font-bold text-[#0F766E]">{pt.gate}</td>
                <td className="py-[3px] px-1 text-center tabular-nums">{toPersianDigits(pt.week)}</td>
                <td className="py-[3px] px-1 text-center font-bold tabular-nums">{toPersianDigits(pt.percent)}٪</td>
                <td className="py-[3px] px-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(pt.laborAndCapexShareMT.toLocaleString('en-US'))}</td>
                <td className="py-[3px] px-1.5 text-slate-700">{pt.condition}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[#0B192C] text-white font-extrabold">
              <td colSpan={3} className="py-1 px-1.5 text-right">جمع کل قرارداد ۴۸ هفته‌ای (Labor + CAPEX + OPEX Y1)</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.tranchePercentSum)}٪</td>
              <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(fin.trancheAmountSumMT.toLocaleString('en-US'))} م‌ت</td>
              <td className="py-1 px-1.5">پرداخت مشروط به قبولی آزمون‌های V&V</td>
            </tr>
          </tfoot>
        </table>
      </PageFrame>

      {/* صفحه ۶۷: فصل ۱۹ — اقتصاد واحد (Unit Economics)، توجیه سرمایه‌گذار (ROI) و تحلیل حساسیت */}
      <PageFrame chapterTitle="فصل ۱۹ — اقتصاد واحد، توجیه سرمایه‌گذاری (ROI) و تحلیل حساسیت" pageNum={67}>
        <ChapterHeading
          num="۱۹"
          title="توجیه سرمایه‌گذاری: اقتصاد واحد (Unit Economics)، بازگشت سرمایه و تحلیل حساسیت"
          subtitle="مستندسازی کمی بازده صیانتی سرمایه، نرخ بهره‌وری واحد و سناریوهای استرس مالی جهت تصویب هیئت سرمایه‌گذاری"
        />

        <SectionHeading title="الف) شاخص‌های اقتصاد واحد (Unit Economics) برای ارزیابی کارایی هزینه" />
        <div className="grid grid-cols-3 gap-2 mb-3 text-[7.1pt]">
          {INVESTOR_UNIT_ECONOMICS.map((ue) => (
            <div key={ue.metric} className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-2 bg-slate-50 flex flex-col justify-between">
              <div>
                <div className="font-bold text-[#0B192C] text-[7.2pt] mb-0.5">{ue.metric}</div>
                <div className="text-[10.5pt] font-black text-[#1D4ED8] tabular-nums mb-0.5">{ue.value}</div>
                <div className="font-mono text-[6.5pt] text-[#0F766E] mb-1">مبنا: {ue.formula}</div>
              </div>
              <div className="text-[6.8pt] text-slate-600 border-t border-slate-200 pt-1 leading-snug">{ue.benchmarkNote}</div>
            </div>
          ))}
        </div>

        <SectionHeading title="ب) چهار رکن توجیه اقتصادی و نرخ بازگشت صیانتی سرمایه (Value Realization)" />
        <div className="grid grid-cols-2 gap-2 mb-3 text-[7.2pt]">
          {INVESTOR_ROI_CASES.map((rc) => (
            <div key={rc.title} className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-[#0B192C]">{rc.title}</span>
                <span className="text-[#0E5E6F] text-[7pt] font-bold whitespace-nowrap shrink-0 tabular-nums">
                  {rc.quantifiedImpact}
                </span>
              </div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7pt]">{rc.mechanism}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="ج) تحلیل حساسیت مالی و سناریوهای سه‌گانه بودجه سال اول و TCO سه‌ساله" />
        <table className="w-full border-collapse text-[7.1pt] leading-snug">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1 px-1.5 text-right w-36">سناریوی مالی</th>
              <th className="py-1 px-1 text-center w-13">CAPEX</th>
              <th className="py-1 px-1 text-center w-13">دستمزد</th>
              <th className="py-1 px-1 text-center w-12">OPEX</th>
              <th className="py-1 px-1 text-center w-14">سال ۱</th>
              <th className="py-1 px-1 text-center w-14">TCO 3Y</th>
              <th className="py-1 px-1 text-center w-18">بازگشت</th>
              <th className="py-1 px-1.5 text-right">مبنا و فرض کلیدی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FINANCIAL_SENSITIVITY_SCENARIOS.map((sc) => (
              <tr key={sc.scenario}>
                <td className="py-1 px-1.5 font-bold text-[#0B192C]">{sc.scenario}</td>
                <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(sc.capexMT.toLocaleString('en-US'))}</td>
                <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(sc.laborMT.toLocaleString('en-US'))}</td>
                <td className="py-1 px-1 text-center tabular-nums">{toPersianDigits(sc.opexAnnualMT.toLocaleString('en-US'))}</td>
                <td className="py-1 px-1 text-center font-bold text-[#0B192C] tabular-nums">{toPersianDigits(sc.year1BudgetMT.toLocaleString('en-US'))}</td>
                <td className="py-1 px-1 text-center font-bold text-[#1D4ED8] tabular-nums">{toPersianDigits(sc.tco3YMT.toLocaleString('en-US'))}</td>
                <td className="py-1 px-1 text-center font-black text-[#0F766E] whitespace-nowrap">{sc.paybackLabel}</td>
                <td className="py-1 px-1.5 text-slate-700">{sc.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۶۸: فصل ۱۹ — تضامین قراردادی، حفاظت از سرمایه، Escrow و SLA جبران خسارت */}
      <PageFrame chapterTitle="فصل ۱۹ — تضامین قراردادی، صیانت از سرمایه و موافقت‌نامه SLA" pageNum={68}>
        <ChapterHeading
          num="۱۹"
          title="مکانیسم‌های صیانت از سرمایه سرمایه‌گذار، امانت‌سپاری کد (Escrow) و جرایم SLA"
          subtitle="چارچوب حقوقی–مالی برای صفر کردن ریسک پیمانکار، حذف قفل‌شدگی و تضمین تحقق کمّی اهداف پروژه"
        />

        <SectionHeading title="ماتریس ۶ بند تضمین قراردادی و حفاظت مالی از سرمایه‌گذار" />
        <table className="w-full border-collapse text-[7.3pt] leading-snug mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-40">بند حفاظتی قرارداد</th>
              <th className="p-1.5 text-right w-52">سازوکار اجرایی و حقوقی</th>
              <th className="p-1.5 text-center w-36">سقف ضمانت / جریمه</th>
              <th className="p-1.5 text-right">تأثیر مستقیم بر امنیت سرمایه</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {CONTRACTUAL_SAFEGUARDS.map((cs) => (
              <tr key={cs.clause}>
                <td className="p-1.5 font-bold text-[#0B192C]">{cs.clause}</td>
                <td className="p-1.5 text-slate-700">{cs.mechanism}</td>
                <td className="p-1.5 text-center font-bold text-[#1D4ED8]">{cs.guaranteeOrPenalty}</td>
                <td className="p-1.5 text-[#0F766E] font-semibold">{cs.investorBenefit}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid grid-cols-2 gap-3 text-[7.3pt] mb-3">
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] bg-slate-50 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">چک‌لیست پیش‌نیازهای عقد قرارداد و تحویل حقوقی</div>
            <ul className="list-disc list-inside space-y-0.5 text-slate-700 leading-snug">
              <li>تنظیم پیوست فنی دقیق شامل کاتالوگ ۶۹ ماژول و ۹۰ نیازمندی (فصول ۱۶ و ۱۷).</li>
              <li>تصویب شیوه‌نامه ممیزی دروازه‌های G0 تا G6 و امضای نماینده مالی و حقوقی.</li>
              <li>تعیین مخزن رسمی Git/Harbor درون‌سازمانی جهت امانت‌سپاری هفتگی سورس‌کد.</li>
              <li>تبادل لیست تجهیزات CAPEX و برگه مشخصات فنی دیتاسنتر میزبان در روز صفر.</li>
            </ul>
          </div>

          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">نتیجه‌گیری برای کمیته عالی سرمایه‌گذاری</div>
            <p className="prose-editorial text-slate-700 leading-relaxed text-[7.3pt]">
              پروژه کفیل (KAFIL) با ساختار دو مسیره (شروع کم‌ریسک <strong>۳ تا ۵ میلیاردی نرم‌افزار</strong> یا طرح جامع <strong>۶۰.۳۶ میلیاردی کلان</strong>)، دارای شفافیت کامل ۲۸ تسک WBS، ضمانت‌های بانکی متقابل، حق خروج دروازه‌ای G1–G3 و بازگشت صیانتی کمتر از ۳ ماه است که ریسک سرمایه‌گذاری را به حداقل ممکن در پروژه‌های هوش راهبردی کاهش می‌دهد.
            </p>
          </div>
        </div>

        <div className="border border-[#0B192C] bg-[#0B192C] text-white rounded p-2.5 grid grid-cols-4 gap-2 text-center text-[7.3pt]">
          {[
            ['۱۲,۰۰۰ م‌ت', 'بسته کامل نرم‌افزاری (۴۸ ن‌م)'],
            ['۶۰,۳۶۰ م‌ت', 'بودجه کلان Turnkey سال ۱'],
            ['۷۶,۳۶۰ م‌ت', 'هزینه کل مالکیت ۳ ساله TCO'],
            ['۱۰۰٪ IP + کد', 'انتقال قطعی بدون کارمزد تکراری'],
          ].map(([v, l]) => (
            <div key={l} className="bg-white/5 rounded p-1.5 border border-white/10">
              <div className="text-[10.5pt] font-black text-[#FDE68A] tabular-nums">{v}</div>
              <div className="text-[6.8pt] text-slate-200 mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </PageFrame>
    </>
  );
};
