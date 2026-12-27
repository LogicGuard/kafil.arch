import React from 'react';
import { toPersianDigits } from '../../engine/architecture';
import {
  DATACENTER_READINESS_CHECKLIST,
  DEPLOYMENT_PROFILES,
  HOT_PATH_LATENCY_BUDGET,
  INFRA_RACK_TOPOLOGY,
} from '../../engine/infraAppendixData';
import {
  AirGapCiCdPipelineDiagram,
  HighAvailabilityDrTopologyDiagram,
  InfraClusterTopologyDiagram,
  LatencyAndGpuOptimizationDiagram,
} from '../InfraAppendixDiagrams';
import {
  APPENDIX_C_START_PAGE,
  ChapterHeading,
  PageFrame,
  SectionHeading,
} from './MonographPrimitives';

export const PagesInfraAppendix: React.FC = () => {
  const totalRackU = INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.unitsU, 0);
  const totalPowerKw = INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.powerKw, 0);
  const totalCapexMT = INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.capexMT, 0);
  const totalLatencyMs = HOT_PATH_LATENCY_BUDGET.reduce((s, l) => s + l.latencyMs, 0);
  const totalSlaLimitMs = HOT_PATH_LATENCY_BUDGET.reduce((s, l) => s + l.slaLimitMs, 0);

  return (
    <>
      {/* صفحه ۷۹: پیوست ج (بخش ۱) — توپولوژی فیزیکی کلاستر GPU، شبکه ۱۰۰GbE Clos و جدول تخصیص رک */}
      <PageFrame
        chapterTitle="پیوست ج — پیوست فنی و نمودارهای تکمیلی معماری زیرساخت (۱ از ۳)"
        pageNum={APPENDIX_C_START_PAGE}
      >
        <ChapterHeading
          num="ج–۱"
          title="پیوست ج: معماری فیزیکی کلاستر GPU، شبکه ۱۰۰GbE و تفکیک دامنه‌های Air-Gap"
          subtitle="نگاشت مهندسی ۵ رک عملیاتی CPX-01 تا CPX-05، توزیع توان ۳۵ کیلوواتی و مرزهای دیود نوری منطبق بر بودجه ۳۸,۰۰۰ م‌ت CAPEX"
        />

        <p className="prose-editorial text-[8pt] leading-[1.6] text-slate-700 mb-1.5">
          در تکمیل مشخصات فصل ۱۳ و سرفصل‌های مالی فصل ۱۹، معماری فیزیکی زیرساخت <strong>کفیل (KAFIL)</strong> بر پایه ایزولاسیون سه‌ناحیه‌ای طراحی شده است: ناحیه مرز ورودی مجهز به دو جفت دیود نوری سخت‌افزاری یک‌طرفه (<span className="font-mono font-bold text-[#0B192C]" dir="ltr">CPX-04</span>)، ناحیه پردازش سنگین و گراف حافظه‌محور بر بستر فابریک <span className="font-mono font-bold text-[#0B192C]" dir="ltr">100GbE Spine-Leaf Clos</span> و ذخیره تمام‌NVMe (<span className="font-mono font-bold text-[#0B192C]" dir="ltr">CPX-01..03</span>)، و ناحیه قفس فارادی <span className="font-mono font-bold text-[#0B192C]" dir="ltr">TEMPEST</span> متصل به کنسول فرماندهی ۱۴ سلولی اتاق جنگ (<span className="font-mono font-bold text-[#0B192C]" dir="ltr">CPX-05</span>).
        </p>

        <SectionHeading title="شکل ۲۹: بلوپرینت توپولوژی فیزیکی دیتاسنتر، کلاستر GPU و ۳ ناحیه امنیتی" />
        <div className="mb-0.5">
          <InfraClusterTopologyDiagram />
        </div>
        <div className="text-[7.1pt] text-slate-500 font-semibold text-center mb-1.5">
          شکل ۲۹ — جریان داده از ۹ ورودی Multi-INT از طریق دیود نوری بدون مسیر برگشت به هسته پردازش ۱۰۰GbE و مخزن WORM تغییرناپذیر
        </div>

        <SectionHeading title="ماتریس تخصیص رک، فضای یونیت (U)، توان مصرفی و انطباق با بودجه سرمایه‌ای CAPEX" />
        <table className="w-full border-collapse text-[6.8pt] leading-snug mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white">
              <th className="p-1 text-center w-14">کد رک</th>
              <th className="p-1 text-right">دامنه فیزیکی و کارکرد لایه</th>
              <th className="p-1 text-center w-11">فضا (U)</th>
              <th className="p-1 text-right">مشخصات گره‌های پردازشی / ذخیره‌سازی</th>
              <th className="p-1 text-right">بستر شبکه و ایزولاسیون</th>
              <th className="p-1 text-center w-13">توان</th>
              <th className="p-1 text-center w-16">CAPEX (م‌ت)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 border border-slate-300">
            {INFRA_RACK_TOPOLOGY.map((row) => (
              <tr key={row.code} className="bg-white even:bg-slate-50/70">
                <td className="p-1 text-center font-mono font-bold text-[#1D4ED8]" dir="ltr">{row.code}</td>
                <td className="p-1 font-bold text-[#0B192C]">{row.rackZone}</td>
                <td className="p-1 text-center font-bold tabular-nums">{toPersianDigits(row.unitsU)}U</td>
                <td className="p-1 text-slate-700">{row.nodesSpec}</td>
                <td className="p-1 text-slate-600">{row.interconnect}</td>
                <td className="p-1 text-center font-mono tabular-nums" dir="ltr">{row.powerKw.toFixed(1)}kW</td>
                <td className="p-1 text-center font-bold text-[#0B192C] tabular-nums">{toPersianDigits(row.capexMT.toLocaleString())}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 border-t-2 border-[#0B192C] font-extrabold text-[#0B192C]">
              <td className="p-1 text-center">جمع کل</td>
              <td className="p-1">۵ رک عملیاتی یکپارچه دیتاسنتر مرکزی (سایت A)</td>
              <td className="p-1 text-center tabular-nums">{toPersianDigits(totalRackU)}U</td>
              <td className="p-1">۱۶×GPU H100/A100 · ۱.۵TB RAM · ۵۰۰TB+ تمام‌NVMe</td>
              <td className="p-1">Clos 100GbE + TX→RX Air-Gap</td>
              <td className="p-1 text-center font-mono tabular-nums" dir="ltr">{totalPowerKw.toFixed(1)}kW</td>
              <td className="p-1 text-center text-[#1D4ED8] tabular-nums">{toPersianDigits(totalCapexMT.toLocaleString())}</td>
            </tr>
          </tfoot>
        </table>

        <div className="grid grid-cols-3 gap-2 text-[7pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] rounded p-1.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">انطباق مستقیم با سرفصل CAPEX فصل ۱۹</div>
            <p className="text-slate-600 leading-snug">جمع دقیق ردیف‌های CPX-01 تا CPX-05 برابر با <strong>۳۸,۰۰۰ میلیون تومان</strong> و کاملاً منطبق بر بودجه مصوب سخت‌افزار است.</p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#0F766E] rounded p-1.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">تراکم بهینه فضایی و برقی رک‌ها</div>
            <p className="text-slate-600 leading-snug">چیدمان کل تجهیزات در <strong>۶۰ یونیت</strong> (۲ رک ۴۲U با ۴۰٪ فضای توسعه) و مصرف پیوسته <strong>۳۵.۰ کیلووات</strong> طراحی شده است.</p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#B45309] rounded p-1.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">جداسازی ترافیک شرق–غرب و دیود نوری</div>
            <p className="text-slate-600 leading-snug">تمام تبادل داده‌های بیرونی از مسیر TX→RX عبور کرده و ترافیک RoCEv2 GPU از شبکه مدیریت منفک است.</p>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۸۰: پیوست ج (بخش ۲) — استقرار آفلاین Air-Gap DevSecOps، توپولوژی دو سایته HA/DR و ۴ الگوی استقرار */}
      <PageFrame
        chapterTitle="پیوست ج — زنجیره استقرار آفلاین Air-Gap و تداوم کسب‌وکار دو سایته (۲ از ۳)"
        pageNum={APPENDIX_C_START_PAGE + 1}
      >
        <ChapterHeading
          num="ج–۲"
          title="پیوست ج (ادامه): چرخه استقرار آفلاین Signed Harbor و توپولوژی بقا HA/DR"
          subtitle="استاندارد استقرار ۰٪ وابستگی به اینترنت عمومی، بازیابی فاجعه دو سایته DWDM و ماتریس انطباق ۴ الگوی استقرار عملیاتی"
        />

        <SectionHeading title="شکل ۳۰: خط لوله استقرار ۱۰۰٪ آفلاین (Offline CI/CD → HSM ML-DSA → Signed Harbor)" />
        <div className="mb-1">
          <AirGapCiCdPipelineDiagram />
        </div>
        <div className="text-[7.3pt] text-slate-500 font-semibold text-center mb-2">
          شکل ۳۰ — زنجیره پنج‌مرحله‌ای تحویل بسته‌های امضاشده ۶۹ ماژول و اوزان مدل بدون هیچ اتصال اینترنتی
        </div>

        <SectionHeading title="شکل ۳۱: معماری دو سایت Active–Active DWDM و خودترمیم‌شوندگی ۱۴ سلول Mosaic C2" />
        <div className="mb-1">
          <HighAvailabilityDrTopologyDiagram />
        </div>
        <div className="text-[7.3pt] text-slate-500 font-semibold text-center mb-2">
          شکل ۳۱ — همگام‌سازی رمزنگاری‌شده PQC با RPO کمتر از ۵ ثانیه و بازتخصیص خودکار سلول‌های فرماندهی
        </div>

        <SectionHeading title="جدول مقایسه فنی ۴ الگوی استقرار عملیاتی کفیل (Full / Forward / Edge / Air-Gap L4)" />
        <table className="w-full border-collapse text-[7.3pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white">
              <th className="p-1.5 text-right w-40">الگوی استقرار</th>
              <th className="p-1.5 text-right">محیط هدف عملیاتی</th>
              <th className="p-1.5 text-right">ردپای سخت‌افزاری</th>
              <th className="p-1.5 text-right">مکانیزم ایزولاسیون شبکه</th>
              <th className="p-1.5 text-center w-28">تضمین SLA / بقا</th>
              <th className="p-1.5 text-center w-26">محدوده بودجه</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 border border-slate-300">
            {DEPLOYMENT_PROFILES.map((prof) => (
              <tr key={prof.mode} className="bg-white even:bg-slate-50/70">
                <td className="p-1.5 font-extrabold text-[#1D4ED8]">{prof.mode}</td>
                <td className="p-1.5 font-semibold text-[#0B192C]">{prof.targetUseCase}</td>
                <td className="p-1.5 text-slate-700">{prof.computeFootprint}</td>
                <td className="p-1.5 text-slate-600">{prof.networkIsolation}</td>
                <td className="p-1.5 text-center font-bold text-[#0F766E]">{prof.rpoRtoSla}</td>
                <td className="p-1.5 text-center font-bold text-[#0B192C] tabular-nums">{prof.budgetScope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۸۱: پیوست ج (بخش ۳) — بودجه تأخیر مسیر داغ، بهینه‌سازی HJB GPU و چک‌لیست آمادگی دیتاسنتر */}
      <PageFrame
        chapterTitle="پیوست ج — بودجه تأخیر مسیر داغ، بهینه‌سازی GPU و آمادگی دیتاسنتر (۳ از ۳)"
        pageNum={APPENDIX_C_START_PAGE + 2}
      >
        <ChapterHeading
          num="ج–۳"
          title="پیوست ج (خاتمه): مهندسی کارایی بلادرنگ (۳۴۰ms) و الزامات آماده‌سازی مرکز داده"
          subtitle="کالبدشکافی بودجه تأخیر ۵ مرحله‌ای جریان زنده تا کنسول فرماندهی، تقلیل هزینه GPU با معادلات HJB و استانداردهای تحویل سایت"
        />

        <SectionHeading title="شکل ۳۲: بودجه تأخیر مسیر داغ L1→L7 (۳۴۰ میلی‌ثانیه) و تقلیل سخت‌افزار با Mean-Field HJB PDE" />
        <div className="mb-0.5">
          <LatencyAndGpuOptimizationDiagram />
        </div>
        <div className="text-[7.1pt] text-slate-500 font-semibold text-center mb-1.5">
          شکل ۳۲ — حاشیه ایمنی ۱۴ برابری نسبت به SLA ۵ ثانیه‌ای به‌همراه صرفه‌جویی ۳۰,۰۰۰ م‌ت در سخت‌افزار شبیه‌سازی ۱۰۰ میلیون عاملی
        </div>

        <SectionHeading title="جدول تفکیک بودجه تأخیر جریانی در مسیر داغ (End-to-End Hot-Path Latency Budget)" />
        <table className="w-full border-collapse text-[6.8pt] leading-snug mb-1.5">
          <thead>
            <tr className="bg-[#0B192C] text-white">
              <th className="p-1 text-right w-34">گام جریان زنده</th>
              <th className="p-1 text-right w-36">موتور و کامپوننت درگیر</th>
              <th className="p-1 text-center w-18">تأخیر هدف</th>
              <th className="p-1 text-center w-20">سقف مجاز SLA</th>
              <th className="p-1 text-right">مکانیزم مهندسی دستیابی به تأخیر پایین</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 border border-slate-300">
            {HOT_PATH_LATENCY_BUDGET.map((item) => (
              <tr key={item.stage} className="bg-white even:bg-slate-50/70">
                <td className="p-1 font-bold text-[#0B192C]">{item.stage}</td>
                <td className="p-1 font-mono text-[#1D4ED8] font-semibold" dir="ltr">{item.component}</td>
                <td className="p-1 text-center font-bold text-[#047857] tabular-nums">{toPersianDigits(item.latencyMs)} ms</td>
                <td className="p-1 text-center text-slate-600 tabular-nums">{toPersianDigits(item.slaLimitMs)} ms</td>
                <td className="p-1 text-slate-700">{item.mechanism}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 border-t-2 border-[#0B192C] font-extrabold text-[#0B192C]">
              <td className="p-1">جمع کل مسیر داغ L1→L7</td>
              <td className="p-1 font-mono text-[#0B192C]" dir="ltr">Zero-Copy → C2 Push</td>
              <td className="p-1 text-center text-[#047857] tabular-nums">{toPersianDigits(totalLatencyMs)} ms</td>
              <td className="p-1 text-center text-[#B45309] tabular-nums">{toPersianDigits(totalSlaLimitMs)} ms (SLA: ۵s)</td>
              <td className="p-1">ذخیره اطمینان ۶۶٪ زیر سقف بودجه ۱۰۰۰ms داخلی و ۱۴× سریع‌تر از هدف ۵ ثانیه</td>
            </tr>
          </tfoot>
        </table>

        <SectionHeading title="چک‌لیست مهندسی آمادگی سایت و تحویل فیزیکی دیتاسنتر کارفرما (پیش‌نیاز G1/G2)" />
        <table className="w-full border-collapse text-[6.8pt] leading-snug">
          <thead>
            <tr className="bg-[#0B192C] text-white">
              <th className="p-1 text-right w-34">حوزه مهندسی سایت</th>
              <th className="p-1 text-right">الزام فنی تحویل توسط کارفرما / پیمانکار سایت</th>
              <th className="p-1 text-right w-46">معیار کمی پذیرش (Target)</th>
              <th className="p-1 text-center w-34">استاندارد ممیزی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 border border-slate-300">
            {DATACENTER_READINESS_CHECKLIST.map((chk) => (
              <tr key={chk.domain} className="bg-white even:bg-slate-50/70">
                <td className="p-1 font-bold text-[#0B192C]">{chk.domain}</td>
                <td className="p-1 text-slate-700">{chk.requirement}</td>
                <td className="p-1 font-semibold text-[#1D4ED8]">{chk.targetMetric}</td>
                <td className="p-1 text-center font-mono font-bold text-slate-700" dir="ltr">{chk.verificationStandard}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>
    </>
  );
};
