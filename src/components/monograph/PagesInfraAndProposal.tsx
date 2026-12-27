import React from 'react';
import {
  DAILY_CYCLE_STEPS,
  MLS_LEVELS,
  toPersianDigits,
} from '../../engine/architecture';
import {
  FULL_INFO_REQUIREMENTS,
  FULL_OP_REQUIREMENTS,
} from '../../engine/proposalData';
import {
  DataGovernanceStackDiagram,
  DoctrineFlowDiagram,
  MicroserviceAndAiStackDiagram,
  ZeroTrustMlsDiagram,
} from '../TechnicalDiagrams';
import {
  OperationalClockAndSlaChart,
  RequirementsDistributionChart,
} from '../AnalyticalCharts';
import { EscalationLadderDiagram } from '../SupplementalDiagrams';
import { ChapterHeading, PageFrame, SectionHeading } from './MonographPrimitives';

export const PagesInfraAndProposal: React.FC = () => {
  return (
    <>
      {/* صفحه ۳۵: فصل ۱۲ — معماری داده و یکپارچه‌سازی بخش اول */}
      <PageFrame chapterTitle="فصل ۱۲ — معماری داده و یکپارچه‌سازی: هسته داده و بردار حالت" pageNum={35}>
        <ChapterHeading
          num="۱۲"
          title="معماری داده و یکپارچه‌سازی: ۷ موجودیت هسته، بردار حالت ۱۰ مؤلفه‌ای و خط لوله حاکمیت"
          subtitle="داده به‌مثابه توزیع احتمالی با تاریخچه کامل، شواهد ممیزی‌پذیر و قراردادهای بدون انحراف Avro/Protobuf"
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <DataGovernanceStackDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۰ — خط لوله ۸ مرحله‌ای حاکمیت داده (راست) در کنار توپولوژی ۶ موتور ذخیره‌سازی تخصصی روی بزرگراه F0 (چپ)
          </div>
        </div>

        <SectionHeading title="مدل داده هسته: ۷ موجودیت بنیادین و ساختار ۱۰ فیلدی بردار حالت–موجودیت" />
        <div className="grid grid-cols-12 gap-2.5 text-[7.6pt] mb-2">
          <div className="col-span-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-24">موجودیت هسته</th>
                  <th className="p-1.5 text-right">فیلدها و نقش در گراف زمان‌مند</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['Entity (موجودیت)', 'شرکت، فرد، بانک، کشتی، دولت، نهاد و ابرموجودیت'],
                  ['Event (رویداد)', 'تراکنش مالی، بارنامه گمرکی، لیست‌گذاری، نقل‌وانتقال'],
                  ['Hypothesis (فرضیه)', 'توضیح رباینده علّی رتبه‌بندی‌شده با شواهد خام L3'],
                  ['COA (گزینه اقدام)', 'بسته راهبردی ترکیبی برای تغییر وضعیت L4/L7'],
                  ['Scenario (سناریو)', 'روایت کیفی–کمی آینده متلاطم و مرز شکست PRIM'],
                  ['DoctrineRule (قاعده)', 'قید صوری حقوقی، خط قرمز و نردبان تشدید Z3'],
                  ['Evidence (شاهد)', 'مدرک خام، تصویر SAR، تاریخچه و شاخص قابلیت اعتماد'],
                ].map(([e, d]) => (
                  <tr key={e}>
                    <td className="p-1 font-bold text-[#0B192C]">{e}</td>
                    <td className="p-1 text-slate-700">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-28">فیلد EntityStateVector</th>
                  <th className="p-1.5 text-right w-24 font-mono">نوع داده</th>
                  <th className="p-1.5 text-right">شرح مهندسی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['entity_id & type', 'UUID / Enum', 'شناسه ابرموجودیت و رده استاندارد'],
                  ['attributes_dist', 'ProbabilityDist', 'توزیع احتمال صفات و مالکیت'],
                  ['edges_temporal', 'TemporalEdges[]', 'یال‌های زمان‌دار [valid_from, to]'],
                  ['exposure_tensor', 'Exposure(30/90/180)', 'مواجهه آبشاری ۳۰/۹۰/۱۸۰ روزه'],
                  ['adversary_eye_prob', 'AdversaryViewScore', 'احتمال مشاهده‌شدن توسط حسگر رقیب'],
                  ['uncertainty & mls', 'Covariance + MLS', 'کوواریانس خطا + برچسب سطح ۱ تا ۴'],
                  ['evidence_merkle', 'EvidenceChain[]', 'هش SHA-3 زنجیره شواهد MinIO'],
                ].map(([f, t, d]) => (
                  <tr key={f}>
                    <td className="p-1 font-mono font-bold text-[#9F1239] text-[7.5pt]" dir="ltr">{f}</td>
                    <td className="p-1 font-mono text-slate-600 text-[7.5pt]" dir="ltr">{t}</td>
                    <td className="p-1 text-slate-700">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2.5 text-[7.6pt]">
          <div className="col-span-7 bg-[#0B192C] text-sky-100 rounded p-2.5 font-mono leading-[1.45]" dir="ltr">
            {`{"entity_id": "ENT-MAR-9482", "state_distribution": {"dark_sts": 0.84, "ofac_risk_30d": 0.67}, "adversary_eye_p": 0.41, "mls": "MLS_L3_SENSITIVE", "merkle": "0x9f4a..c81e"}`}
          </div>
          <div className="col-span-5 border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-0.5">قراردادهای بدون انحراف (Great Expectations + OpenLineage)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              اعتبارسنجی طرح‌واره پیش از Kafka (قرنطینه DLQ پیام‌های معیوب) و ثبت کامل تبار داده از گزارش L7 تا فایل خام S3.
            </p>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۳۶: فصل ۱۲ — معماری ۶ موتور ذخیره، حاکمیت و الگوهای یکپارچه‌سازی */}
      <PageFrame chapterTitle="فصل ۱۲ — ۶ موتور ذخیره‌سازی، حاکمیت و ۵ الگوی یکپارچه‌سازی" pageNum={36}>
        <ChapterHeading num="۱۲" title="معماری ۶ موتور ذخیره‌سازی (Polyglot)، حاکمیت داده و الگوهای یکپارچه‌سازی" />

        <SectionHeading title="ماتریس مهندسی ظرفیت و نگهداری ۶ موتور ذخیره‌سازی مکمل (همگام‌سازی CDC)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-28">موتور داده</th>
              <th className="p-1.5 text-right w-28">مدل داده</th>
              <th className="p-1.5 text-center w-24">مقیاس هدف</th>
              <th className="p-1.5 text-center w-24">نگهداری</th>
              <th className="p-1.5 text-right">نقش تخصصی و بهینه‌سازی کارایی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['Neo4j Enterprise', 'گراف زمان‌مند چندلایه', '۱۰⁷ گره / ۱۰⁸ یال', '۷ سال (Hot+Warm)', 'پارتیشن‌بندی زمانی، PageRank در حافظه و پیمایش ۶-Hop زیر ۱ ثانیه'],
              ['TimescaleDB', 'سری زمانی + رابطه‌ای', '۱۰¹⁰ نقطه تله‌متری', '۱ سال داغ / ۵ سال سرد', 'Hypertables فشرده‌سازی ۹۰٪، شاخص BRIN برای جریان مالی و تله‌متری AIS'],
              ['Milvus Vector DB', 'بردار معنایی RAG', '۱۰⁸ بردار ۱۰۲۴بعدی', '۳ سال چرخشی', 'شاخص HNSW + فیلتر فراداده برای بازیابی فوری شواهد KG-RAG'],
              ['Elasticsearch', 'سند تمام‌متن چندزبانه', '۱۰⁹ سند/خبر/گزارش', '۲ سال (ILM Tiered)', 'آنالایزر بومی فارسی/عربی/انگلیسی برای رصد OSINT و لوایح قانونی'],
              ['MinIO Distributed', 'شی‌ء و فایل خام S3', '۵۰۰+ TB / PB Scale', 'تغییرناپذیر WORM', 'ذخیره تصاویر راداری SAR، اسناد بارنامه، چک‌پوینت‌های MARL و دفتر کل'],
              ['Redis Enterprise', 'حافظه کلید–مقدار بلادرنگ', '۱M ops/sec', 'TTL دقیقه‌ای/ساعتی', 'کش کردن وضعیت فعلی بردار حالت–موجودیت و ضربان سلامت ۱۴ سلول'],
            ].map(([db, type, scale, ret, opt]) => (
              <tr key={db}>
                <td className="p-1.5 font-mono font-bold text-[#0B192C]" dir="ltr">{db}</td>
                <td className="p-1.5 font-semibold text-[#1D4ED8]">{type}</td>
                <td className="p-1.5 text-center font-bold tabular-nums">{scale}</td>
                <td className="p-1.5 text-center">{ret}</td>
                <td className="p-1.5 text-slate-700">{opt}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="چهار ستون حاکمیت داده (Data Governance) و پنج الگوی یکپارچه‌سازی (API & Event Mesh)" />
        <div className="grid grid-cols-2 gap-3 text-[7.6pt] mb-3">
          <table className="w-full border-collapse border border-slate-300">
            <thead>
              <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                <th className="p-1.5 text-right w-26">مکانیسم حاکمیت</th>
                <th className="p-1.5 text-right w-24">ابزار مرجع</th>
                <th className="p-1.5 text-right">وظیفه عملیاتی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="p-1.5 font-bold text-[#0B192C]">کاتالوگ و کشف</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">DataHub</td><td className="p-1.5">مدیریت فراداده، مالکیت داده و تبار OpenLineage</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">قراردادهای داده</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">Schema Registry</td><td className="p-1.5">تضمین سازگاری پس‌رو و پیش‌رو بین ۳۸+ میکروسرویس</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">سیاست نگهداری</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">ILM / WORM</td><td className="p-1.5">تایم‌تایپ خودکار Hot ← Warm ← بایگانی ۷ ساله حقوقی</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">نسخه‌بندی مدل</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">DVC + Git</td><td className="p-1.5">بازتولید کامل آموزش مدل‌ها، داده‌ها و نتایج ممیزی</td></tr>
            </tbody>
          </table>

          <table className="w-full border-collapse border border-slate-300">
            <thead>
              <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                <th className="p-1.5 text-right w-28">الگوی یکپارچه‌سازی</th>
                <th className="p-1.5 text-right w-24">پروتکل / ابزار</th>
                <th className="p-1.5 text-right">دامنه کاربرد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="p-1.5 font-bold text-[#0B192C]">۱. Event Streaming</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">Kafka + Flink</td><td className="p-1.5">انتقال جریانی بدون‌بچ L1 تا L7 زیر ۱۰۰ms</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">۲. Request/Response</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">FastAPI + GraphQL</td><td className="p-1.5">فراخوانی سرویس‌های تصمیم و تحلیلگری mTLS</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">۳. Shared Data Store</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">Neo4j + Timescale</td><td className="p-1.5">دسترسی هم‌زمان لایه‌ها به بردار حالت مشترک</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">۴. Vector Search</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">Milvus HNSW</td><td className="p-1.5">بازیابی معنایی مدارک و پرونده‌ها در KG-RAG</td></tr>
              <tr><td className="p-1.5 font-bold text-[#0B192C]">۵. Real-Time Push</td><td className="p-1.5 font-mono text-[7.5pt]" dir="ltr">WebSocket</td><td className="p-1.5">نمایش لحظه‌ای هشدار و تغییر وضعیت در اتاق جنگ</td></tr>
            </tbody>
          </table>
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>اصل بنیادین داده در کفیل (KAFIL):</strong> «داده یک ردیف جدول ایستا نیست؛ <strong>داده = توزیع احتمالی + تاریخچه زمان‌مند + زنجیره شواهد + دیدگاه دشمن + برچسب امنیتی MLS</strong> است که با RPO زیر ۵ ثانیه و RTO زیر ۲ دقیقه در دو سایت فعال–فعال تکرار می‌شود.»
        </div>
      </PageFrame>

      {/* صفحه ۳۷: فصل ۱۳ — معماری فنی ۱۴ طبقه و پشته ۷ رده هوش مصنوعی */}
      <PageFrame chapterTitle="فصل ۱۳ — معماری فنی ۱۴ طبقه و پشته ۷ رده هوش مصنوعی" pageNum={37}>
        <ChapterHeading
          num="۱۳"
          title="معماری فنی ۱۴ طبقه نرم‌افزار و پشته ۷ رده مدل‌های هوش مصنوعی"
          subtitle="استقرار کاملاً بومی روی Kubernetes بدون وابستگی ابری خارجی + قابلیت جایگزینی بدون قفل فروشنده"
        />

        <div className="w-full mb-1.5 border border-slate-300 rounded p-1 bg-white">
          <div className="max-w-[540px] mx-auto">
            <MicroserviceAndAiStackDiagram />
          </div>
          <div className="text-center text-[7.3pt] text-slate-600 mt-0.5">
            شکل ۲۱ — معماری ۷ طبقه میکروسرویس و پشته هوش مصنوعی به‌همراه ۴ الگوی استقرار (کامل، پیشرو، لبه و Air-Gap)
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 text-[7pt] leading-tight">
          <div className="col-span-7">
            <SectionHeading title="پشته فناوری ۱۴ لایه نرم‌افزاری با گزینه جایگزین" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1 text-right w-18">لایه فناوری</th>
                  <th className="py-1 px-1 text-right w-24">گزینه اصلی</th>
                  <th className="py-1 px-1 text-right w-20">جایگزین</th>
                  <th className="py-1 px-1 text-right">نقش مهندسی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['Graph DB', 'Neo4j Enterprise', 'ArangoDB', '۷ گراف زمان‌مند (۱۰⁷ گره)'],
                  ['Time-Series DB', 'TimescaleDB', 'InfluxDB', 'سری مالی و AIS (۱۰¹⁰ نقطه)'],
                  ['Search Index', 'Elasticsearch', 'OpenSearch', 'جستجوی چندزبانه ۱۰⁹ سند'],
                  ['Vector DB', 'Milvus', 'Pinecone', 'حافظه معنایی KG-RAG'],
                  ['Object Store', 'MinIO S3', 'Ceph', 'ذخیره SAR و فایل WORM'],
                  ['Streaming Bus', 'Kafka + Flink', 'Redpanda', 'بزرگراه ۱M پیام/ثانیه F0'],
                  ['Batch / DAG', 'Spark + Airflow', 'Polars+Prefect', 'بازآموزش و سناریوی کلان'],
                  ['AI / ML Core', 'PyTorch + Ray', 'Jax + TF', 'GNN، HJB PDE، MARL، ABM'],
                  ['API & Gateway', 'FastAPI + GraphQL', 'Envoy + Kong', 'دروازه ممیزی mTLS سرویس‌ها'],
                  ['Frontend / C2', 'React + Cytoscape', 'Plotly + WebGL', 'کنسول تصمیم و گراف زنده'],
                  ['Auth & Secrets', 'Keycloak + Vault', 'HSM FIPS 140', 'هویت ABAC و کلید سخت‌افزاری'],
                  ['Data Quality', 'Great Expect.', 'OpenLineage', 'اعتبارسنجی اسکیما و تبار'],
                  ['Observability', 'Prometheus+Graf.', 'ELK / OTel', 'پایش سلامت کلاستر و SLA'],
                  ['Deploy / Gap', 'K8s + Harbor', 'K3s / Podman', 'استقرار ۴ حالته بومی ایزوله'],
                ].map(([l, p, a, r]) => (
                  <tr key={l}>
                    <td className="py-[2px] px-1 font-bold text-[#0B192C]">{l}</td>
                    <td className="py-[2px] px-1 font-mono font-semibold text-[#1D4ED8] text-[6.7pt]" dir="ltr">{p}</td>
                    <td className="py-[2px] px-1 font-mono text-slate-600 text-[6.7pt]" dir="ltr">{a}</td>
                    <td className="py-[2px] px-1 text-slate-700">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-5">
            <SectionHeading title="پشته ۷ رده مدل‌های هوش مصنوعی کفیل (KAFIL)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="py-1 px-1 text-right w-22">رده مدل</th>
                  <th className="py-1 px-1 text-right">الگوریتم و کاربرد لایه‌ای</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['L7: Foundation LLM', 'مدل زبانی لنگرانداخته روی گراف (KG-RAG) برای فرضیه L3 و COA در L4'],
                  ['L6: Graph Neural Net', 'TGAT / TGN / Hypergraph Simplicial برای همجوشی L2 و انتشار شوک L6'],
                  ['L5: Causal / SCM', 'کشف گراف علیتی PC/FCI و استنتاج مداخله‌ای Do-Calculus بدون مخدوش‌گر'],
                  ['L4: Time-Series', 'Informer / Temporal Fusion Transformer و کالیبراسیون سری‌های کلان'],
                  ['L3: Active / IRL', 'استنتاج فعال ارزش اطلاعات L1 + یادگیری تقویتی معکوس دکترین دشمن'],
                  ['L2: MARL & Game', 'خودبازی ۴ جناحه QMIX / MADDPG / PPO و حل تعادل نش–اشتاکلبرگ'],
                  ['L1: Federated & Privacy', 'آموزش فدرال حفظ حریم، تقطیر دانش و مدل‌سازی سبک لبه'],
                ].map(([t, d]) => (
                  <tr key={t}>
                    <td className="py-[3.5px] px-1 font-bold text-[#0F766E]">{t}</td>
                    <td className="py-[3.5px] px-1 text-slate-700 leading-snug">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۳۸: فصل ۱۳ — مهندسی ظرفیت سخت‌افزار و ۴ حالت استقرار */}
      <PageFrame chapterTitle="فصل ۱۳ — مهندسی ظرفیت سخت‌افزار و ۴ الگوی استقرار بومی" pageNum={38}>
        <ChapterHeading num="۱۳" title="مهندسی ظرفیت سخت‌افزار (Compute/GPU/Network) و ۴ توپولوژی استقرار" />

        <SectionHeading title="ماتریس ابعادبندی سخت‌افزار مورد نیاز کلاستر مرجع (نسخه کامل عملیاتی)" />
        <table className="w-full border-collapse text-[7.5pt] mb-3.5">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-38">خوشه محاسباتی</th>
              <th className="p-1.5 text-center w-22">تعداد گره</th>
              <th className="p-1.5 text-right w-52">مشخصات فنی سخت‌افزار هر گره</th>
              <th className="p-1.5 text-right">ماژول‌های میزبان و بار کاری</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['خوشه GPU هوش مصنوعی و شبیه‌سازی', '۲ گره کلان', '۸× GPU 80GB HBM3، پردازنده دوگانه ۶۴ هسته، ۱TB RAM ECC', 'استنتاج KG-RAG (L3)، شبکه شوک GNN، حل‌گر HJB و آموزش ۴ نفره MARL (L6)'],
              ['خوشه جریان و گراف زمان‌مند', '۶ گره حافظه‌محور', '۴۸ هسته CPU، ۲۵۶GB RAM ECC، دیسک تمام‌NVMe، لینک ۱۰۰GbE', 'کارگزاران Kafka، موتور Flink، کلاستر Neo4j (۱۰⁷ گره)، TimescaleDB و Milvus'],
              ['خوشه ذخیره‌سازی توزیع‌شده', '۴ گره ذخیره‌ساز', '۱۲۵TB خام (مجموع ۵۰۰TB)، کنترلر RAID نرم‌افزاری، شبکه دوگانه', 'ذخیره‌سازی S3 تصاویر SAR ماهواره‌ای، اسناد RAW و بایگانی تغییرناپذیر ممیزی'],
              ['تجهیزات امنیت مرزی و مرکز فرماندهی', '۱ بسته یکپارچه', '۲ جفت Data Diode نوری + ۲ HSM + فایروال صنعتی + ۸ ایستگاه ایمن', 'کنسول تصمیم M7، دروازه تفکیک MLS و مدیریت چرخه کلیدهای رمزنگاری'],
            ].map(([c, q, s, w]) => (
              <tr key={c}>
                <td className="p-1.5 font-bold text-[#0B192C]">{c}</td>
                <td className="p-1.5 text-center font-bold text-[#1D4ED8]">{q}</td>
                <td className="p-1.5 text-slate-700">{s}</td>
                <td className="p-1.5 text-slate-600">{w}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="چهار الگوی استقرار بومی متناسب با نیازهای عملیاتی (OR-40)" />
        <div className="grid grid-cols-2 gap-3 text-[7.6pt] mb-3">
          {[
            ['۱. استقرار کامل مرکزی (Full Strategic Deployment)', 'کل پشته ۱۲ سروره در دیتاسنتر اصلی با ظرفیت کامل ۱ میلیون پیام/ثانیه، اجرای پیوسته دوقلوی دیجیتال و پشتیبانی ۱۴ سلول.'],
            ['۲. استقرار پیشرو (Forward Tactical Node)', 'نسخه فشرده‌شده با ۳ گره محاسباتی برای مقرهای عملیاتی منطقه‌ای با تمرکز بر L1/L2، کنسول تصمیم و همگام‌سازی دلتا با مرکز.'],
            ['۳. استقرار لبه سبک (Edge Lightweight Unit)', 'پادهای تک‌گرهی قابل حمل بر پایه Podman/K3s برای عملیات میدانی، پایش دریایی یا اتاق‌های بحران سیار در پهنای باند محدود.'],
            ['۴. استقرار کاملاً ایزوله (Air-Gap Level 4 Enclave)', 'نصب آفلاین صددرصدی از مخازن داخلی Signed Registry بدون هیچ‌گونه اتصال اینترنتی؛ تبادل داده صرفاً از طریق دیود نوری یک‌طرفه.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-1">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2.5 text-[7.5pt] text-slate-800 prose-editorial">
          <strong>شفافیت مرزی بودجه سخت‌افزاری vs بسته‌های نرم‌افزاری:</strong> قیمت بسته‌های نرم‌افزاری (۳ تا ۱۲ میلیارد تومان) منحصراً شامل مهندسی، توسعه و استقرار کد منبع سامانه کفیل (KAFIL) روی زیرساخت کارفرماست و در صورت تقاضای تأمین سخت‌افزار کلان (BOM جدول بالا)، سرفصل CAPEX کلان در فصل ۱۹ به‌صورت شفاف و مجزا ارائه شده است.
        </div>
      </PageFrame>

      {/* صفحه ۳۹: فصل ۱۴ — امنیت اعتماد صفر، ۴ سطح MLS، ۶ لایه کنترل و اخلاق */}
      <PageFrame chapterTitle="فصل ۱۴ — معماری امنیت اعتماد صفر، حفاظت MLS و انطباق اخلاقی" pageNum={39}>
        <ChapterHeading
          num="۱۴"
          title="امنیت اعتماد صفر (Zero Trust)، تفکیک ۴ سطح MLS، کنترل‌های ۶ لایه و انطباق اخلاقی"
          subtitle="منطبق با استاندارد NIST SP 800-207 · صفر اعتماد ضمنی بین ۶۹ ماژول و ۳۸+ میکروسرویس"
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <ZeroTrustMlsDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۲ — زنجیره دفاع ۵ لایه اعتماد صفر (چپ) و تفکیک فیزیکی/منطقی ۴ سطح امنیتی MLS با دیود یک‌طرفه و Air-Gap (راست)
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2.5 text-[7.6pt] mb-2">
          <div className="col-span-6">
            <SectionHeading title="ماتریس ۴ سطح امنیتی چندسطحی (MLS)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-22">سطح امنیتی</th>
                  <th className="p-1.5 text-right">مصادیق داده</th>
                  <th className="p-1.5 text-right w-28">تبادل مرزی (CDS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MLS_LEVELS.map((m) => (
                  <tr key={m.level}>
                    <td className="p-1 font-bold text-[#9F1239]">{m.level}</td>
                    <td className="p-1 text-slate-700">{m.data}</td>
                    <td className="p-1 font-semibold text-[#1D4ED8]">{m.cds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col-span-6">
            <SectionHeading title="معماری امنیتی ۶ لایه کنترلی (Defense in Depth)" />
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right w-22">لایه دفاعی</th>
                  <th className="p-1.5 text-right">کنترل‌ها و ابزارهای مرجع</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ['۱. فیزیکی', 'ایزولاسیون Air-Gap، قفس فارادی، دسترسی بیومتریک'],
                  ['۲. شبکه', 'Zero Trust، جداسازی ترافیک mTLS و دیود نوری Data Diode'],
                  ['۳. هویت', 'گواهی کوتاه‌عمر SPIFFE، MFA سخت‌افزاری، ABAC + Keycloak'],
                  ['۴. داده', 'رمزنگاری AES-256 + HSM، برچسب MLS و زنجیره WORM'],
                  ['۵. کاربرد', 'سخت‌سازی کانتینر، امضای تصویر، OPA Guardrails'],
                  ['۶. نظارت', 'پایش رفتاری UEBA، SIEM یکپارچه و ممیزی ۲۴×۷'],
                ].map(([l, c]) => (
                  <tr key={l}>
                    <td className="p-1 font-bold text-[#0B192C]">{l}</td>
                    <td className="p-1 text-slate-700">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#9F1239] bg-slate-50 rounded p-2 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>چارچوب انطباق، حقوق و اخلاق عملیاتی:</strong> (۱) تطبیق با معاهدات و حقوق بین‌الملل (C7)، (۲) حفاظت مطلق از غیرنظامیان و دسترسی دارویی–غذایی، (۳) اصل تناسب و نردبان تشدید کنترل‌شده، (۴) الزام «انسان در حلقه» و امضای رمزنگاری‌شده پیش از اجرا، (۵) ممیزی تغییرناپذیر ۷ ساله هر فرمان.
        </div>
      </PageFrame>

      {/* صفحه ۴۰: فصل ۱۴ — رمزنگاری پسا‌کوانتومی، ZKP و کنترل‌های OPSEC شش‌گانه */}
      <PageFrame chapterTitle="فصل ۱۴ — رمزنگاری پسا‌کوانتومی، دانایی صفر (ZKP) و ضدنفوذ C13" pageNum={40}>
        <ChapterHeading num="۱۴" title="کنترل‌های عملیاتی OPSEC شش‌گانه، رمزنگاری پسا‌کوانتومی و اثبات دانایی صفر" />

        <SectionHeading title="فناوری‌های لبه مرز در امنیت و حاکمیت اطلاعاتی کفیل (KAFIL)" />
        <div className="grid grid-cols-2 gap-3 mb-3.5 text-[7.6pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">۱. رمزنگاری هیبریدی پسا‌کوانتومی (PQC)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              برای مصونیت در برابر راهبرد «هم‌اکنون برداشت کن، بعداً رمزگشایی کن» (HNDL)، تمامی تونل‌های کلیدی و اسناد حساس علاوه بر AES-256-GCM با الگوریتم‌های استانداردشده <strong>ML-KEM (Kyber-1024)</strong> برای تبادل کلید و <strong>ML-DSA (Dilithium-5)</strong> برای امضای احکام فرماندهی رمزنگاری می‌شوند.
            </p>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#0B192C] rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">۲. اثبات انطباق با دانایی صفر (ZKP Compliance)</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              در عملیات‌های حساس بین‌دستگاهی یا ممیزی ناظران خارجی، سامانه با استفاده از پروتکل‌های zk-SNARKs ثابت می‌کند که یک تراکنش یا محموله ۱۰۰٪ منطبق بر دکترین و خطوط قرمز بوده است، <strong>بدون آنکه هویت شرکت‌های پوششی یا جزئیات مسیر افشا شود</strong>.
            </p>
          </div>
        </div>

        <SectionHeading title="شش دامنه حفاظت عملیاتی (OPSEC) و شبکه فریب سلول C13" />
        <table className="w-full border-collapse text-[7.5pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-2 text-right w-38">دامنه OPSEC</th>
              <th className="p-2 text-right">کنترل فنی و عملیاتی پیاده‌سازی‌شده</th>
              <th className="p-2 text-center w-28">معیار ممیزی</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['۱. هویت سخت‌افزاری و شبکه', 'احراز هویت دوطرفه SPIFFE/SPIRE + mTLS روی تمام ۳۸+ میکروسرویس با انقضای ساعتی گواهی', '۰ اتصال بدون mTLS'],
              ['۲. تزریق دیود نوری یک‌طرفه', 'انتقال تله‌متری از شبکه‌های باز (سطح ۱–۲) به هسته طبقه‌بندی‌شده (سطح ۳–۴) با دیود فیزیکی بدون خط برگشت', 'تضمین فیزیکی لایه ۱'],
              ['۳. شبکه‌های طعمه و فریب (Honeypot)', 'ایجاد گره‌ها، داده‌های نشانه‌دار (Canary Tokens) و شرکت‌های طعمه مصنوعی در محیط C13 برای تله‌گذاری نفوذ', 'کشف نفوذ زیر ۱۵ دقیقه'],
              ['۴. تحلیل رفتار ناهنجار (UEBA + SIEM)', 'پایش پیوسته الگوی پرس‌وجوی تحلیلگران روی گراف Neo4j برای کشف استخراج غیرمجاز یا تهدید داخلی', 'امتیاز ریسک بلادرنگ'],
              ['۵. مدیریت کلیدهای سخت‌افزاری (HSM)', 'تولید و نگهداری ریشه اعتماد در ماژول HSM با استاندارد FIPS 140-3 سطح ۳ و چرخش خودکار کلیدها', 'ایزولاسیون کامل کلید'],
              ['۶. پاکسازی فراداده خروجی‌ها', 'حذف خودکار نشانگرهای زمانی، مسیر ماشین و هویت تحلیلگر از هر سند یا گزارش پیش از خروج از مرز C2', '۱۰۰٪ پاکسازی CDR'],
            ].map(([d, c, m]) => (
              <tr key={d}>
                <td className="p-2 font-bold text-[#0B192C]">{d}</td>
                <td className="p-2 text-slate-700">{c}</td>
                <td className="p-2 text-center font-semibold text-[#9F1239]">{m}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۱: فصل ۱۵ — عملیات و دکترین بخش اول: Doctrine-as-Code و Z3 */}
      <PageFrame chapterTitle="فصل ۱۵ — دکترین به‌عنوان کد اجرایی (Doctrine-as-Code)" pageNum={41}>
        <ChapterHeading
          num="۱۵"
          title="چارچوب دکترین اجرایی (Doctrine-as-Code) و راستی‌آزمایی صوری Z3/TLA+"
          subtitle="ترجمه مستقیم سیاست‌های راهبردی و حقوقی به قواعد قابل اجرا، نسخه‌پذیر و اثبات‌پذیر زیر ۵۰ میلی‌ثانیه"
        />

        <div className="w-full mb-2.5 border border-slate-300 rounded p-1 bg-white">
          <DoctrineFlowDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۳ — خط لوله تبدیل دکترین حقوقی–راهبردی به کد، اثبات سازگاری صوری و اجرای دروازه خطوط قرمز پیش از L7
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[7.5pt] mb-3">
          <div className="border border-slate-300 rounded p-2.5 bg-[#0B192C] text-sky-100">
            <div className="font-bold text-[#FDE68A] mb-1">نمونه قاعده اجرایی تشدید کنترل‌شده (DSL)</div>
            <pre className="font-mono text-[7.6pt] leading-[1.5] whitespace-pre-wrap" dir="ltr">
{`rule "CONTROLLED_ESCALATION_GATE":
  when coa.escalation_risk > 0.70
   and coa.reversibility < 0.55
   and not commander.override_signed
  then VERDICT = HOLD_DOCTRINE_VIOLATION
  require_plan_b = true`}
            </pre>
          </div>
          <div className="border border-slate-300 rounded p-2.5 bg-slate-50">
            <div className="font-bold text-[#0B192C] mb-1">راستی‌آزمایی صوری قواعد با اثبات‌گر قضیه Z3 و TLA+</div>
            <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">
              هنگامی که ده‌ها قاعده حقوقی، مالی و ائتلافی هم‌زمان تعریف می‌شوند، خطر بروز تعارض منطقی یا بن‌بست در لحظه بحران وجود دارد. پیش از استقرار هر نسخه جدید دکترین، موتور <code>M7-B</code> با حل‌گرهای <strong>SMT/Z3 و Open Policy Agent (OPA)</strong> تمام حالات ممکن ورودی را بررسی می‌کند تا عدم وجود تناقض میان قواعد با برهان ریاضی تضمین شود.
            </p>
          </div>
        </div>

        <SectionHeading title="سلسله‌مراتب ۴ تراز تقدم قواعد و ردگیری حل تعارض پیش از اجرای L7" />
        <div className="grid grid-cols-2 gap-3 text-[7.6pt]">
          <div className="border border-slate-300 border-t-2 border-t-[#9F1239] bg-slate-50 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">ترتیب اولویت قطعی سلسله‌مراتب قواعد (Conflict Hierarchy)</div>
            <ol className="list-decimal list-inside space-y-0.5 text-slate-700 leading-snug">
              <li><strong>سطح ۱ (خطوط قرمز بشردوستانه و ایمنی Air-Gap):</strong> لغو مطلق بدون امکان Override.</li>
              <li><strong>سطح ۲ (تعهدات بین‌المللی و قوانین مسدودسازی C7):</strong> جلوگیری از جرایم ثانویه ائتلاف.</li>
              <li><strong>سطح ۳ (سقف ریسک تشدید F3 و برگشت‌پذیری):</strong> مستلزم ثبت Plan B و امضای فرمانده.</li>
              <li><strong>سطح ۴ (بهینه‌سازی تاکتیکی سلول‌های C1–C14):</strong> تابع تراز مالی، زمان و هزینه اصطکاک.</li>
            </ol>
          </div>
          <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded p-2.5">
            <div className="font-bold text-[#0B192C] mb-1">ردگیری گام‌به‌گام حل‌گر Z3 هنگام دریافت بسته COA</div>
            <p className="prose-editorial text-slate-700 leading-snug mb-1 text-[7.6pt]">
              هنگام ارسال <code>COA-04</code> از لایه L4، موتور <code>M7-B</code> بردار صفات بسته (F3=۰.۷۴، برگشت‌پذیری=۰.۴۶) را با درخت قواعد OPA ترکیب کرده و به‌صورت لحظه‌ای در Z3 ارضاپذیری را بررسی می‌کند. به‌دلیل نقض قید سطح ۳، گذار به <code>fabric.c2.*</code> مسدود می‌شود.
            </p>
            <div className="font-mono text-[7.6pt] text-[#1D4ED8] font-bold" dir="ltr">
              Z3 SAT Check Time: &lt; 18ms · Verdict Proof Signed (Dilithium-5)
            </div>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۴۲: فصل ۱۵ — ۴ گونه قاعده دکترین، ۵ خط قرمز سخت و ۵ ابزار حقوقی C7 */}
      <PageFrame chapterTitle="فصل ۱۵ — ۴ گونه قاعده دکترین، ۵ خط قرمز سخت و جعبه ابزار C7" pageNum={42}>
        <ChapterHeading num="۱۵" title="چهار گونه قاعده اجرایی، ۵ خط قرمز سخت و ۵ ابزار حقوقی ضدتحریم (سلول C7)" />

        <SectionHeading title="چهار گونه قاعده در موتور Doctrine-as-Code (M7-B)" />
        <div className="grid grid-cols-4 gap-2 mb-3 text-[7.6pt]">
          {[
            ['۱. Constraint (قید سخت)', 'محدودیت‌های مطلق غیرقابل نقض (مانند حفاظت غیرنظامیان) — انسداد قطعی خودکار'],
            ['۲. Heuristic (قانون تجربی)', 'قواعد راهنمای عملیاتی و ترجیحات تاریخی ۳۰/۹۰/۱۸۰ روزه برای رتبه‌بندی COA'],
            ['۳. Policy (سیاست)', 'مقررات مصوب شورای عالی (مانند سقف ریسک ائتلاف) که در شرایط خاص قابل Override فرمانده است'],
            ['۴. Principle (اصل کلان)', 'ارزش‌ها و جهت‌گیری‌های بنیادین نظام دکترین برای تفسیر موارد مبهم و حل تعارض'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded p-2 bg-slate-50">
              <div className="font-bold text-[#0B192C] mb-0.5">{t}</div>
              <p className="prose-editorial text-slate-700 leading-snug text-[7.6pt]">{d}</p>
            </div>
          ))}
        </div>

        <SectionHeading title="ماتریس ۵ خط قرمز سخت و غیرقابل تخطی در دروازه دکترین (OR-34)" />
        <table className="w-full border-collapse text-[7.6pt] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-right w-40">عنوان خط قرمز</th>
              <th className="p-1.5 text-right">تضمین حقوقی و قید سخت ماشینی</th>
              <th className="p-1.5 text-center w-30">پاسخ در لحظه نقض</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['۱. حفاظت از غیرنظامیان و دارو', 'هرگونه اختلال در شریان‌های غذایی، دارویی و بشردوستانه کاملاً ممنوع است', 'انسداد قطعی (Hard Hold)'],
              ['۲. اصل تناسب و نردبان تشدید', 'امتیاز ریسک تشدید (F3) نباید بدون مجوز فرمانده عالی از آستانه مجاز فاز عبور کند', 'ارجاع به فرمانده عالی'],
              ['۳. الزام امضای انسان در حلقه', 'هیچ دستور اجرایی در سلول‌های L7 بدون کلید رمزنگاری‌شده فرمانده معتبر نمی‌شود', 'لغو خودکار اجرا'],
              ['۴. برگشت‌پذیری بحرانی (Plan B)', 'بسته‌های پرریسک (شاخص F3 بالای ۶۰) باید هم‌زمان دارای طرح چرخش و بازگشت تأییدشده باشند', 'تعلیق تا ثبت Plan B'],
              ['۵. انطباق محیطی Air-Gap', 'تضمین عدم عبور داده‌های طبقه‌بندی سطح ۳ و ۴ به سمت شبکه‌های سطح ۱ و ۲', 'قطع فوری کانال مرزی'],
            ].map(([r, c, a]) => (
              <tr key={r}>
                <td className="p-1.5 font-bold text-[#9F1239]">{r}</td>
                <td className="p-1.5 text-slate-700">{c}</td>
                <td className="p-1.5 text-center font-bold text-[#0B192C]">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <SectionHeading title="جعبه ابزار ۵ گانه حقوقی و مقرراتی سلول C7 (OR-27)" />
        <div className="grid grid-cols-1 gap-1.5 text-[7.6pt]">
          {[
            ['۱. طرح دعوای متقابل در دیوان بین‌المللی دادگستری (ICJ)', 'استناد به نقض معاهدات مودت، اصل عدم مداخله و آثار فراسرزمینی یک‌جانبه برای صدور قرارهای موقت بین‌المللی.'],
            ['۲. مهندسی و به‌روزرسانی قوانین مسدودسازی (Blocking Statutes)', 'ایجاد سپر حقوقی برای شرکت‌ها و بانک‌های همکار ثالث در برابر جرایم ثانویه و امکان مطالبه جبران خسارت متقابل.'],
            ['۳. داوری سرمایه‌گذاری (ISDS) و مراجع حل اختلاف WTO', 'اقامه دعوای حقوق تجاری علیه محدودیت‌های تبعیض‌آمیز ترانزیتی و نقض تعهدات چندجانبه آزادی تجارت و ناوبری دریایی.'],
            ['۴. استرداد دارایی‌های مسدودشده و دفاع مصونیت دولتی', 'پیگیری دعاوی دفاعی در دادگاه‌های ثالث بر مبنای مصونیت حاکمیتی دارایی‌های بانک مرکزی و ذخایر ارزی ملی.'],
            ['۵. تولید بسته‌های مستند انطباق شفاف برای کارگزاران دوست', 'ارائه پکیج‌های ممیزی‌شده حقوقی (به‌همراه اثبات ZKP در صورت نیاز) برای شکستن افراط‌درانطباق (Over-Compliance) بانک‌های همسو.'],
          ].map(([t, d]) => (
            <div key={t} className="border border-slate-300 rounded px-2.5 py-1.5 bg-slate-50">
              <span className="font-bold text-[#0B192C]">{t}: </span>
              <span className="text-slate-700">{d}</span>
            </div>
          ))}
        </div>
      </PageFrame>

      {/* صفحه ۴۳: فصل ۱۵ — ریتم عملیات روزانه/هفتگی/ماهانه، مدل ۳ ترازه و SLA 3 سطحی */}
      <PageFrame chapterTitle="فصل ۱۵ — ریتم عملیات روزانه، هفتگی/ماهانه، مدل ۳ ترازه و SLA" pageNum={43}>
        <ChapterHeading
          num="۱۵"
          title="ریتم عملیات روزانه/هفتگی/ماهانه، مدل تصمیم سه‌ترازه و پشتیبانی ۳ سطحی"
          subtitle="هماهنگی ضرب‌آهنگ انسانی با خط لوله بلادرنگ · آپتایم سالانه ۹۹.۹٪"
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <OperationalClockAndSlaChart />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۴ — چرخه عملیاتی ۰۶:۰۰ تا ۲۰:۰۰ (راست) و داشبورد شاخص‌های تضمین‌شده سطح خدمت SLA (چپ)
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 text-[7.6pt]">
          <div className="col-span-6">
            <SectionHeading title="چرخه روزانه ۰۶:۰۰ تا ۲۰:۰۰ + هفتگی و ماهانه" />
            <table className="w-full border-collapse mb-2">
              <tbody className="divide-y divide-slate-200">
                {DAILY_CYCLE_STEPS.map((st) => (
                  <tr key={st.time}>
                    <td className="py-1 px-1 font-mono font-bold text-[#1D4ED8] w-11">{st.time}</td>
                    <td className="py-1 px-1 font-bold text-[#0B192C] w-32">{st.title}</td>
                    <td className="py-1 px-1 text-slate-700">{st.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="grid grid-cols-2 gap-2 text-[7.6pt]">
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <strong>چرخه هفتگی:</strong> بازبینی وزن MCDM، به‌روزرسانی کتابخانه ۳۳ الگو و تطبیق دوقلو.
              </div>
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <strong>چرخه ماهانه:</strong> رزمایش سلول سرخ (M9)، بازبینی DMDU/پسنگر و آزمون بازیابی C14.
              </div>
            </div>
          </div>

          <div className="col-span-6">
            <SectionHeading title="مدل تصمیم سه‌ترازه و سطوح ۳گانه پشتیبانی SLA" />
            <div className="space-y-1.5 mb-2">
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <div className="font-bold text-[#0B192C]">تراز ۱ — تاکتیکی و آنی (ثانیه تا ساعت)</div>
                <div className="text-slate-700">اختیار سلول‌های C1–C14 در سقف دکترین برای تغییر مسیر آنی ناوگان و ریل تسویه.</div>
              </div>
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <div className="font-bold text-[#0B192C]">تراز ۲ — عملیاتی روزانه (روزانه تا هفتگی)</div>
                <div className="text-slate-700">تصویب بسته‌های COA چندسلولی در کنسول S-C2 پس از شبیه‌سازی L6 و دروازه دکترین.</div>
              </div>
              <div className="border border-slate-300 rounded p-2 bg-slate-50">
                <div className="font-bold text-[#0B192C]">تراز ۳ — راهبردی کلان (ماهانه تا ۳ ساله)</div>
                <div className="text-slate-700">تنظیم وزن‌های MCDM، پسنگر DMDU و سیاست‌های پیمانی با تصویب شورای عالی.</div>
              </div>
            </div>
            <table className="w-full border-collapse text-[7.6pt] border border-slate-300">
              <thead>
                <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
                  <th className="p-1.5 text-right">سطح پشتیبانی</th>
                  <th className="p-1.5 text-center w-18">پاسخ SLA</th>
                  <th className="p-1.5 text-right">دامنه پوشش ۲۴×۷</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 font-bold">L1 — پشتیبانی پایه</td><td className="p-1 text-center font-mono">زیر ۴ ساعت</td><td className="p-1">رفع اختلال کاربری، دسترسی نقش و راهنمایی داشبورد</td></tr>
                <tr><td className="p-1 font-bold">L2 — پیشرفته / مدل</td><td className="p-1 text-center font-mono">زیر ۱ ساعت</td><td className="p-1">رفع خطای همجوشی، کالیبراسیون دوقلو و تنظیم API</td></tr>
                <tr><td className="p-1 font-bold text-[#9F1239]">L3 — بحرانی / هسته</td><td className="p-1 text-center font-mono font-bold text-[#9F1239]">زیر ۱۵ دقیقه</td><td className="p-1">پاسخ فوری حادثه امنیتی، قطعی سلول و پایداری ۹۹.۹٪</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </PageFrame>

      {/* صفحه ۴۴: فصل ۱۵ — نردبان تشدید هفت‌سطحی عملیات بحران (شکل ۲۵) */}
      <PageFrame chapterTitle="فصل ۱۵ — نردبان تشدید هفت‌سطحی در مدیریت بحران و دکترین" pageNum={44}>
        <ChapterHeading
          num="۱۵"
          title="نردبان تشدید هفت‌سطحی (Escalation Ladder) و پروتکل واکنش متناسب"
          subtitle="کنترل دقیق شدت تقابل در ماژول M7-H با دروازه‌های دکترین، آستانه برگشت‌پذیری و مجوز فرمانده عالی"
        />

        <div className="w-full mb-2.5 border border-slate-300 rounded p-1 bg-white">
          <EscalationLadderDiagram />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۵ — نردبان تشدید هفت‌سطحی از سطح ۱ (هشدار) تا سطح ۷ (فشار ترکیبی سایبری–مالی–شناختی) در L7
          </div>
        </div>

        <SectionHeading title="ماتریس عملیاتی سطوح ۷ گانه تشدید، آستانه ورود و الزامات فرماندهی" />
        <table className="w-full border-collapse text-[7.6pt]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="p-1.5 text-center w-18">سطح</th>
              <th className="p-1.5 text-right w-28">وضعیت و شدت</th>
              <th className="p-1.5 text-right">ماشه‌های تشخیص در L1/L3 و نوع کنش متناسب</th>
              <th className="p-1.5 text-right w-40">حدود اختیار و قید دکترین</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              ['سطح ۱', 'هشدار زودهنگام', 'افزایش امتیاز تعیین OFAC/EU یا موج خبری SOCMINT؛ تقویت حسگرهای VOI در L1', 'اختیار تحلیلگر + پایش خودکار L1'],
              ['سطح ۲', 'محدودیت فردی', 'تغییر رفتار کارگزاران ثالث یا لیست‌گذاری شرکت پوششی؛ جایگزینی فوری واسطه در C4', 'سلول C4 و C1 بدون تغییر راهبرد'],
              ['سطح ۳', 'فشار بخشی', 'تهدید زنجیره انرژی/تنگه یا اقلام دومنظوره؛ هم‌افزایی سلول‌های C2، C3 و C11', 'ابلاغ فرمانده عملیاتی + Plan B'],
              ['سطح ۴', 'محاصره شبکه مالی', 'محدودیت شبکه‌های بانکی و رمزارزی؛ جابه‌جایی بار به SPFS/CIPS، تهاتر C5 و دارایی دیجیتال C6', 'امضای فرمانده + آزمون دوقلو L6'],
              ['سطح ۵', 'تحریم ثانویه ثالث', 'افزایش افراط‌درانطباق شرکای ثالث بالای آستانه؛ فعال‌سازی ابزار حقوقی ICJ/Blocking در C7 و C10', 'تأیید شورا + پوشش ZKP انطباق'],
              ['سطح ۶', 'جنگ اقتصادی جامع', 'فشار حداکثری هم‌زمان بر فروش، لجستیک و ارز؛ اجرای هماهنگ بسته C1 تا C11 و اهرم C9', 'مجوز فرمانده عالی + وضعیت اضطرار'],
              ['سطح ۷', 'فشار ترکیبی تمام‌عیار', 'حملات هم‌زمان سایبری، اقتصادی و شناختی؛ فعال‌سازی وب کشتار سه‌گانه + پاسخ نامتقارن C12 + بازسازی C14', 'قفل دوکلیدی فرمانده عالی + HITL مطلق'],
            ].map(([lvl, st, trig, auth]) => (
              <tr key={lvl}>
                <td className="p-1.5 text-center font-bold text-[#9F1239]">{lvl}</td>
                <td className="p-1.5 font-bold text-[#0B192C]">{st}</td>
                <td className="p-1.5 text-slate-700">{trig}</td>
                <td className="p-1.5 font-semibold text-[#1D4ED8]">{auth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۵: فصل ۱۶ — نمودار توزیع ۹۰ نیازمندی + نیازمندی‌های اطلاعاتی بخش اول (IR-01 تا IR-12) */}
      <PageFrame chapterTitle="فصل ۱۶ — کاتالوگ ۹۰ نیازمندی: توزیع کلان و بخش اول (IR-01 تا IR-12)" pageNum={45}>
        <ChapterHeading
          num="۱۶"
          title="توزیع ۹۰ نیازمندی و کاتالوگ اطلاعاتی بخش اول (IR-01 تا IR-12)"
          subtitle="نگاشت کمی ۵۰ نیازمندی اطلاعاتی (IR) و ۴۰ نیازمندی عملیاتی (OR) با سنجه‌های ممیزی‌پذیر در پرینت A4"
        />

        <div className="w-full mb-2 border border-slate-300 rounded p-1 bg-white">
          <RequirementsDistributionChart />
          <div className="text-center text-[7.6pt] text-slate-600 mt-0.5">
            شکل ۲۶ — توزیع کمی ۵۰ نیازمندی اطلاعاتی (IR) و ۴۰ نیازمندی عملیاتی (OR) در هشت گروه معماری
          </div>
        </div>

        <div className="border border-slate-300 border-t-2 border-t-[#1D4ED8] bg-slate-50 rounded px-3 py-1.5 mb-2 text-[7.6pt] text-slate-800">
          <strong>چارچوب ردیابی نیازمندی‌ها (Requirements Traceability):</strong> هر ردیف <code>IR</code> و <code>OR</code> مستقیماً به ماژول عامل (<code>M1–M9</code>)، سنجه پذیرش آزمون (<code>V&amp;V</code>) و دروازه تحویل (<code>G0–G6</code>) متصل است.
        </div>

        <table className="w-full border-collapse text-[7.6pt] leading-[1.38]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">شناسه</th>
              <th className="py-1.5 px-1.5 text-right w-22">دسته</th>
              <th className="py-1.5 px-1.5 text-center w-12">لایه</th>
              <th className="py-1.5 px-1.5 text-right">شرح دقیق نیازمندی اطلاعاتی</th>
              <th className="py-1.5 px-1.5 text-right w-38">سنجه ممیزی و معیار پذیرش</th>
              <th className="py-1.5 px-1.5 text-center w-12">اولویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_INFO_REQUIREMENTS.slice(0, 12).map((r) => (
              <tr key={r.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{r.id}</td>
                <td className="py-1 px-1.5 font-semibold text-[#0B192C]">{r.category}</td>
                <td className="py-1 px-1.5 text-center font-mono text-slate-600" dir="ltr">{r.layer}</td>
                <td className="py-1 px-1.5 text-slate-900">{r.titleFa}</td>
                <td className="py-1 px-1.5 text-[#0F766E] font-medium">{r.metric}</td>
                <td className="py-1 px-1.5 text-center font-bold">{r.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۶: فصل ۱۶ — نیازمندی‌های اطلاعاتی بخش دوم (IR-13 تا IR-31) */}
      <PageFrame chapterTitle="فصل ۱۶ — کاتالوگ جامع ۹۰ نیازمندی: بخش دوم (IR-13 تا IR-31)" pageNum={46}>
        <ChapterHeading
          num="۱۶"
          title="کاتالوگ جامع نیازمندی‌های اطلاعاتی — بخش دوم (IR-13 تا IR-31)"
          subtitle="پوشش جریان‌داده تجاری و گمرکی، ناوگان انرژی، تسویه فرامرزی و گراف دانش زمان‌مند"
        />

        <table className="w-full border-collapse text-[7.6pt] leading-[1.42]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">شناسه</th>
              <th className="py-1.5 px-1.5 text-right w-22">دسته</th>
              <th className="py-1.5 px-1.5 text-center w-12">لایه</th>
              <th className="py-1.5 px-1.5 text-right">شرح دقیق نیازمندی اطلاعاتی و کارکرد مأموریتی</th>
              <th className="py-1.5 px-1.5 text-right w-40">سنجه ممیزی و معیار پذیرش</th>
              <th className="py-1.5 px-1.5 text-center w-12">اولویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_INFO_REQUIREMENTS.slice(12, 31).map((r) => (
              <tr key={r.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{r.id}</td>
                <td className="py-1 px-1.5 font-semibold text-[#0B192C]">{r.category}</td>
                <td className="py-1 px-1.5 text-center font-mono text-slate-600" dir="ltr">{r.layer}</td>
                <td className="py-1 px-1.5 text-slate-900">{r.titleFa}</td>
                <td className="py-1 px-1.5 text-[#0F766E] font-medium">{r.metric}</td>
                <td className="py-1 px-1.5 text-center font-bold">{r.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۷: فصل ۱۶ — نیازمندی‌های اطلاعاتی بخش پایانی (IR-32 تا IR-50) */}
      <PageFrame chapterTitle="فصل ۱۶ — کاتالوگ نیازمندی‌های اطلاعاتی بخش پایانی (IR-32 تا IR-50)" pageNum={47}>
        <ChapterHeading
          num="۱۶"
          title="کاتالوگ جامع نیازمندی‌های اطلاعاتی — بخش پایانی (IR-32 تا IR-50)"
          subtitle="ماتریس مواجهه ۳۰/۹۰/۱۸۰ روزه، گلوگاه‌های فناوری، استنتاج علّی L3 و آینه ۴ سطحی دشمن"
        />

        <table className="w-full border-collapse text-[7.6pt] leading-[1.42]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">شناسه</th>
              <th className="py-1.5 px-1.5 text-right w-22">دسته</th>
              <th className="py-1.5 px-1.5 text-center w-12">لایه</th>
              <th className="py-1.5 px-1.5 text-right">شرح دقیق نیازمندی اطلاعاتی و کارکرد مأموریتی</th>
              <th className="py-1.5 px-1.5 text-right w-40">سنجه ممیزی و معیار پذیرش</th>
              <th className="py-1.5 px-1.5 text-center w-12">اولویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_INFO_REQUIREMENTS.slice(31, 50).map((r) => (
              <tr key={r.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#1D4ED8]" dir="ltr">{r.id}</td>
                <td className="py-1 px-1.5 font-semibold text-[#0B192C]">{r.category}</td>
                <td className="py-1 px-1.5 text-center font-mono text-slate-600" dir="ltr">{r.layer}</td>
                <td className="py-1 px-1.5 text-slate-900">{r.titleFa}</td>
                <td className="py-1 px-1.5 text-[#0F766E] font-medium">{r.metric}</td>
                <td className="py-1 px-1.5 text-center font-bold">{r.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۸: فصل ۱۶ — نیازمندی‌های عملیاتی بخش اول (OR-01 تا OR-20) */}
      <PageFrame chapterTitle="فصل ۱۶ — کاتالوگ نیازمندی‌های عملیاتی بخش اول (OR-01 تا OR-20)" pageNum={48}>
        <ChapterHeading
          num="۱۶"
          title="کاتالوگ نیازمندی‌های عملیاتی–فرماندهی — بخش اول (OR-01 تا OR-20)"
          subtitle="آغاز ۴۰ نیازمندی عملیاتی: سنتز بسته‌های COA، فیلترهای MCDM، سناریوسازی L5 و شبیه‌سازی L6"
        />

        <table className="w-full border-collapse text-[7.5pt] leading-[1.4]">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">شناسه</th>
              <th className="py-1.5 px-1.5 text-right w-22">دسته</th>
              <th className="py-1.5 px-1.5 text-center w-14">لایه/سلول</th>
              <th className="py-1.5 px-1.5 text-right">شرح دقیق نیازمندی عملیاتی</th>
              <th className="py-1.5 px-1.5 text-right w-40">سنجه ممیزی</th>
              <th className="py-1.5 px-1.5 text-center w-12">اولویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_OP_REQUIREMENTS.slice(0, 20).map((r) => (
              <tr key={r.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#B45309]" dir="ltr">{r.id}</td>
                <td className="py-1 px-1.5 font-semibold text-[#0B192C]">{r.category}</td>
                <td className="py-1 px-1.5 text-center font-mono text-slate-600" dir="ltr">{r.layer}</td>
                <td className="py-1 px-1.5 text-slate-900">{r.titleFa}</td>
                <td className="py-1 px-1.5 text-[#0F766E] font-medium">{r.metric}</td>
                <td className="py-1 px-1.5 text-center font-bold">{r.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageFrame>

      {/* صفحه ۴۹: فصل ۱۶ — نیازمندی‌های عملیاتی بخش پایانی (OR-21 تا OR-40) */}
      <PageFrame chapterTitle="فصل ۱۶ — کاتالوگ نیازمندی‌های عملیاتی بخش پایانی (OR-21 تا OR-40)" pageNum={49}>
        <ChapterHeading
          num="۱۶"
          title="کاتالوگ نیازمندی‌های عملیاتی — بخش پایانی (OR-21 تا OR-40)"
          subtitle="پوشش فرماندهی ۱۴ سلولی C1–C14، دکترین اجرایی، امنیت Air-Gap و استقرار تاب‌آور"
        />

        <table className="w-full border-collapse text-[7.5pt] leading-[1.38] mb-3">
          <thead>
            <tr className="bg-[#0B192C] text-white border-b border-[#0B192C]">
              <th className="py-1.5 px-1.5 text-right w-13">شناسه</th>
              <th className="py-1.5 px-1.5 text-right w-22">دسته</th>
              <th className="py-1.5 px-1.5 text-center w-14">لایه/سلول</th>
              <th className="py-1.5 px-1.5 text-right">شرح دقیق نیازمندی عملیاتی</th>
              <th className="py-1.5 px-1.5 text-right w-40">سنجه ممیزی</th>
              <th className="py-1.5 px-1.5 text-center w-12">اولویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FULL_OP_REQUIREMENTS.slice(20).map((r) => (
              <tr key={r.id}>
                <td className="py-1 px-1.5 font-mono font-bold text-[#B45309]" dir="ltr">{r.id}</td>
                <td className="py-1 px-1.5 font-semibold text-[#0B192C]">{r.category}</td>
                <td className="py-1 px-1.5 text-center font-mono text-slate-600" dir="ltr">{r.layer}</td>
                <td className="py-1 px-1.5 text-slate-900">{r.titleFa}</td>
                <td className="py-1 px-1.5 text-[#0F766E] font-medium">{r.metric}</td>
                <td className="py-1 px-1.5 text-center font-bold">{r.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border border-slate-300 border-t-2 border-t-[#0F766E] bg-slate-50 rounded p-2.5 text-[7.6pt] text-slate-800 prose-editorial">
          <strong>تضمین پوشش صددرصدی ماتریس نیازمندی‌ها:</strong> تمامی ۹۰ ردیف (۵۰ نیازمندی اطلاعاتی و ۴۰ نیازمندی عملیاتی) دارای شناسه آزمون متناظر در پیوست راستی‌آزمایی V&amp;V (فصل ۲۲) هستند و هیچ قابلیتی بدون شاخص عددی تحویل نمی‌گردد.
        </div>
      </PageFrame>
    </>
  );
};
