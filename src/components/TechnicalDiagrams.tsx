import React from 'react';
import {
  DiagramCanvas,
  LTR_TEXT,
  OpticalDiodeSymbol,
  PALETTE,
  RTL_TEXT,
} from './DiagramPrimitives';

/**
 * 0. بلوپرینت جامع دوبعدی معماری مهندسی سیستم کفیل (KAFIL) — استاندارد IEEE / DoDAF
 * (تمام ۶۹ ماژول، ۷ لایه + F0، ۹ جریان Multi-INT، ۱۴ سلول Mosaic C2 و لایه امنیت MLS/PQC)
 */
export const Master2DArchitectureDiagram: React.FC = () => {
  const cells = [
    'C1 مالی', 'C2 انرژی', 'C3 ناوگان', 'C4 واسطه', 'C5 تهاتر', 'C6 رمزارز', 'C7 حقوقی',
    'C8 روایت', 'C9 اهرم', 'C10 اتحاد', 'C11 فناوری', 'C12 نامتقارن', 'C13 ضدنفوذ', 'C14 بازسازی',
  ];

  const l7Modules = [
    { id: 'M9', t: 'سلول سرخ S-Red' },
    { id: 'M7-A', t: 'فرماندهی موزائیک' },
    { id: 'M7-B', t: 'دکترین Z3/OPA' },
    { id: 'M7-C', t: 'سایبرنتیک م۲' },
    { id: 'M7-D', t: 'وب کشتار ۳گانه' },
    { id: 'M7-E', t: 'رابط اتاق جنگ' },
    { id: 'M7-F', t: 'هماهنگی ۳ تیم' },
    { id: 'M7-G', t: 'ثبت عملیات' },
    { id: 'M7-H', t: 'نردبان تشدید' },
    { id: 'M7-I', t: 'بازبینی AAR' },
  ];

  const middleStrata = [
    {
      y: 168,
      h: 76,
      code: 'L6',
      title: 'شبیه‌سازی و دوقلوی دیجیتال ۵ لایه اقتصاد',
      sla: 'MAPE < ۲۰٪ · ۱۰د',
      ...PALETTE.layers.L6,
      cols: 5,
      modules: [
        { id: 'M6-A', t: 'دوقلوی ۵لایه' },
        { id: 'M6-B', t: 'موج شوک GNN' },
        { id: 'M6-C', t: 'ضدواقع SCM' },
        { id: 'M6-D', t: 'میدان–میانگین' },
        { id: 'M6-E', t: 'خودبازی MARL' },
        { id: 'M6-F', t: 'ABM صدمیلیونی' },
        { id: 'M6-G', t: 'پویایی سیستم' },
        { id: 'M6-H', t: 'شبیه‌ساز شبکه' },
        { id: 'M6-I', t: 'نظریه بازی' },
        { id: 'M6-J', t: 'کالیبراسیون بیز' },
      ],
    },
    {
      y: 250,
      h: 74,
      code: 'L5',
      title: 'طرح‌ریزی راهبردی و عدم‌قطعیت عمیق (DMDU)',
      sla: '۵۰۰ آینده < ۳د',
      ...PALETTE.layers.L5,
      cols: 4,
      modules: [
        { id: 'M3', t: 'میز S-Sim' },
        { id: 'M5-A', t: 'مولد سناریو' },
        { id: 'M5-B', t: 'موتور پسنگر' },
        { id: 'M5-C', t: 'رویداد حدی' },
        { id: 'M5-D', t: 'استحکام PRIM' },
        { id: 'M5-E', t: 'Info-Gap' },
        { id: 'M5-F', t: 'تخصیص MILP' },
        { id: 'M5-G', t: 'زمان‌بند فاز' },
      ],
    },
    {
      y: 330,
      h: 76,
      code: 'L4',
      title: 'پشتیبانی تصمیم، ۶ فیلتر MCDM و شاخص DSI',
      sla: 'سنتز < ۵د · ۹۹٪',
      ...PALETTE.layers.L4,
      cols: 5,
      modules: [
        { id: 'M5', t: 'طراح S-Counter' },
        { id: 'M7', t: 'کنسول S-C2' },
        { id: 'M4-A', t: 'مولد COA' },
        { id: 'M4-B', t: '۶ فیلتر MCDM' },
        { id: 'M4-C', t: 'محاسبه DSI' },
        { id: 'M4-D', t: 'توضیح SHAP' },
        { id: 'M4-E', t: 'ارزیابی ریسک' },
        { id: 'M4-F', t: 'ممیزی WORM' },
        { id: 'M4-G', t: 'دروازه HITL' },
      ],
    },
    {
      y: 412,
      h: 78,
      code: 'L3',
      title: 'کشف علّی، ۳۳ الگوی زنده و آینه ۴ سطحی دشمن',
      sla: 'زیر ۱۵ث · صفر توهم',
      ...PALETTE.layers.L3,
      cols: 5,
      modules: [
        { id: 'M3-A', t: 'فرضیه KG-RAG' },
        { id: 'M3-B', t: 'کشف علّی Do' },
        { id: 'M3-C', t: 'ناورداهای ICP' },
        { id: 'M3-D', t: '۳۳ الگوی زنده' },
        { id: 'M3-E', t: 'آینه ۴سطحی' },
        { id: 'M3-F', t: 'دکترین IRL' },
        { id: 'M3-G', t: 'ارزیابی تهدید' },
        { id: 'M3-H', t: 'تحلیل گلوگاه' },
        { id: 'M3-I', t: 'روند TFT' },
        { id: 'M3-J', t: 'ضدواقع DAG' },
      ],
    },
    {
      y: 496,
      h: 78,
      code: 'L2',
      title: 'همجوشی چنددامنه‌ای، ۷ گراف زمان‌مند و بردار حالت',
      sla: '< ۱۰۰ms · F1>۹۴٪',
      ...PALETTE.layers.L2,
      cols: 5,
      modules: [
        { id: 'M2', t: '۷ گراف S-Net' },
        { id: 'M4', t: 'همجوشی بیزین' },
        { id: 'M2-A', t: 'مواجهه ۳۰/۹۰/۱۸۰' },
        { id: 'M2-B', t: 'تراز تبادل' },
        { id: 'M2-C', t: 'SPFS / CIPS' },
        { id: 'M2-D', t: 'حل هویت GNN' },
        { id: 'M2-E', t: 'گراف TGAT/TGN' },
        { id: 'M2-F', t: 'فراگراف TDA' },
        { id: 'M2-G', t: 'ادغام چندوجهی' },
        { id: 'M2-H', t: 'شواهد Merkle' },
      ],
    },
  ];

  const l1Modules = [
    { id: 'M1', t: 'نگهبان S-Watch' },
    { id: 'M1-A', t: 'رادار OFAC' },
    { id: 'M1-B', t: 'فشار سیاسی' },
    { id: 'M1-C', t: 'انطباق ثالث' },
    { id: 'M1-D', t: 'ناوگان AIS/SAR' },
    { id: 'M1-E', t: 'کانال فروش' },
    { id: 'M1-F', t: 'کسب فناوری' },
    { id: 'M1-G', t: 'اهرم گلوگاهی' },
    { id: 'M1-H', t: 'رمزارز آنچین' },
    { id: 'M1-I', t: 'استاندارد FATF' },
    { id: 'M1-J', t: 'رسانه و روایت' },
    { id: 'M1-K', t: 'رصد منطقه‌ای' },
  ];

  const streams = ['FININT', 'TRADEINT', 'SIGINT', 'OSINT', 'SOCMINT', 'GEOINT', 'HUMINT', 'DESIGNINT', 'COUNTERINT'];

  return (
    <DiagramCanvas height={816} showGrid ariaLabel="بلوپرینت جامع معماری مهندسی کفیل-KAFIL">
      {/* قاب مهندسی با حاشیه ابسیدین و خط‌کش آتلیه */}
      <rect x="6" y="8" width="668" height="800" rx="2" fill="#FFFFFF" stroke={PALETTE.inkDark} strokeWidth="1.4" />
      <rect x="10" y="12" width="660" height="792" rx="1" fill="none" stroke={PALETTE.panelBorder} strokeWidth="0.7" />

      {/* پلاک مهندسی بالای بلوپرینت */}
      <rect x="52" y="3" width="576" height="20" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="0.9" />
      <text x="340" y="16.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.7" fontWeight="800" style={RTL_TEXT}>
        بلوپرینت جامع معماری کفیل (KAFIL-SAD V3.0) · ۷ لایه + ۶۹ ماژول + ۹ جریان + ۱۴ سلول C2 · Air-Gap L4 · PQC
      </text>

      {/* گذرگاه‌های عمودی بین‌لایه‌ای میان F0 و L7 */}
      <line x1="335" y1="686" x2="335" y2="162" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.3" opacity="0.2" strokeDasharray="4 3" />
      <line x1="345" y1="162" x2="345" y2="686" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.3" opacity="0.2" strokeDasharray="2 2" />

      {/* باس عمودی راست: سیناپس صعودی داده و همجوشی واقعیت */}
      <rect x="630" y="29" width="34" height="651" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.2" />
      <line x1="654" y1="668" x2="654" y2="42" stroke={PALETTE.layers.L1.stroke} strokeWidth="2.1" markerEnd="url(#sep6-arrow-cobalt)" />
      <text x="640" y="354" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="9.1" fontWeight="800" transform="rotate(-90 640 354)" style={RTL_TEXT}>
        سیناپس صعودی داده، شواهد خام و همجوشی واقعیت (F0 ← L1 ← L7)
      </text>

      {/* باس عمودی چپ: سیناپس نزولی فرمان، دکترین Z3 و استنتاج فعال */}
      <rect x="16" y="29" width="34" height="651" rx="2" fill={PALETTE.layers.L7.fill} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.2" />
      <line x1="26" y1="42" x2="26" y2="668" stroke={PALETTE.layers.L7.stroke} strokeWidth="2.1" strokeDasharray="5 3" markerEnd="url(#sep6-arrow-violet)" />
      <text x="40" y="354" textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="9.1" fontWeight="800" transform="rotate(90 40 354)" style={RTL_TEXT}>
        سیناپس نزولی فرمان، دکترین Z3/OPA و بازخورد آینه دشمن M3-E (L7 ← L1)
      </text>

      {/* لایه L7: فرماندهی موزائیکی + ۱۰ ماژول + ۱۴ سلول + HITL + وب کشتار سه‌گانه */}
      <rect x="56" y="29" width="568" height="133" rx="2" fill={PALETTE.layers.L7.fill} fillOpacity="0.65" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.4" />
      <rect x="514" y="29" width="110" height="21" rx="1.5" fill={PALETTE.layers.L7.stroke} />
      <text x="569" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="800" style={RTL_TEXT}>
        L7 · فرماندهی موزائیکی
      </text>
      <text x="504" y="43" textAnchor="start" fill={PALETTE.inkDark} fontSize="8.9" fontWeight="800" style={RTL_TEXT}>
        ۱۰ ماژول + ۱۴ سلول C2 + امضای انسانی HITL + دروازه صوری Z3 · همگام‌سازی &lt; ۶۰ ثانیه
      </text>

      {/* اتصال گره باس‌ها به لایه L7 */}
      <line x1="624" y1="92" x2="654" y2="92" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.4" />
      <circle cx="654" cy="92" r="2.8" fill={PALETTE.layers.L1.stroke} />
      <line x1="26" y1="92" x2="56" y2="92" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.4" />
      <circle cx="26" cy="92" r="2.8" fill={PALETTE.layers.L7.stroke} />

      {/* ۱۰ ماژول لایه L7 در ۲ ردیف ۵تایی */}
      {l7Modules.map((mod, idx) => {
        const row = Math.floor(idx / 5);
        const col = idx % 5;
        const bx = 508 - col * 111.5;
        const by = 54 + row * 24;
        return (
          <g key={mod.id}>
            <rect x={bx} y={by} width="107.5" height="21" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L7.accent} strokeWidth="0.9" />
            <rect x={bx + 104} y={by + 3} width="2" height="15" fill={PALETTE.layers.L7.stroke} />
            <text x={bx + 101} y={by + 13.5} textAnchor="end" fill={PALETTE.layers.L7.stroke} fontSize="8.2" fontWeight="800" style={LTR_TEXT}>
              {mod.id}
            </text>
            <text x={bx + 68} y={by + 13.5} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {mod.t}
            </text>
          </g>
        );
      })}

      {/* ۱۴ سلول عملیاتی C1..C14 */}
      {cells.map((cell, idx) => {
        const row = Math.floor(idx / 7);
        const col = idx % 7;
        const x = 541 - col * 79.5;
        const y = 104 + row * 19;
        return (
          <g key={cell}>
            <rect x={x} y={y} width="76.5" height="16.5" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L7.stroke} strokeWidth="0.85" />
            <text x={x + 38.25} y={y + 11.5} textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {cell}
            </text>
          </g>
        );
      })}

      <rect x="62" y="143" width="556" height="15" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="340" y="153.5" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
        حکم نهایی انسانی (HITL) + ۵ خط قرمز Z3 + وب کشتار سه‌گانه (سایبری / اقتصادی / شناختی) + بازخورد M7-C مرتبه دوم
      </text>

      {/* لایه‌های میانی L6 تا L2 */}
      {middleStrata.map((s) => {
        const rowCount = 2;
        const cols = s.cols;
        const gap = 4.5;
        const availW = 452;
        const boxW = (availW - (cols - 1) * gap) / cols;
        return (
          <g key={s.code}>
            <rect x="56" y={s.y} width="568" height={s.h} rx="2" fill="#FFFFFF" stroke={s.stroke} strokeWidth="1.35" />
            <rect x="56" y={s.y} width="568" height={s.h} rx="2" fill={s.fill} fillOpacity="0.52" />
            <rect x="524" y={s.y} width="100" height={s.h} rx="1.5" fill={s.stroke} />
            <text x="574" y={s.y + 30} textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900" style={LTR_TEXT}>
              {s.code}
            </text>
            <text x="574" y={s.y + 49} textAnchor="middle" fill="#F6F3EC" fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {s.sla}
            </text>
            <text x="574" y={s.y + 64} textAnchor="middle" fill="#E6E0D5" fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {s.modules.length} ماژول
            </text>

            <text x="514" y={s.y + 15.5} textAnchor="start" fill={PALETTE.inkDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
              {s.title}
            </text>

            {s.modules.map((mod, mIdx) => {
              const r = Math.floor(mIdx / cols);
              const c = mIdx % cols;
              const bx = 514 - (c + 1) * boxW - c * gap;
              const rowH = (s.h - 24 - (rowCount - 1) * 3.5) / rowCount;
              const by = s.y + 20 + r * (rowH + 3.5);
              return (
                <g key={mod.id}>
                  <rect x={bx} y={by} width={boxW} height={rowH} rx="1.5" fill="#FFFFFF" stroke={s.stroke} strokeWidth="0.85" />
                  <rect x={bx + boxW - 2.5} y={by + 2.5} width="2" height={rowH - 5} fill={s.stroke} opacity="0.8" />
                  <text x={bx + boxW / 2} y={by + 10.5} textAnchor="middle" fill={s.stroke} fontSize="8.3" fontWeight="800" style={LTR_TEXT}>
                    {mod.id}
                  </text>
                  <text x={bx + boxW / 2} y={by + 21.5} textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
                    {mod.t}
                  </text>
                </g>
              );
            })}

            <line x1="624" y1={s.y + s.h / 2} x2="654" y2={s.y + s.h / 2} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.4" />
            <circle cx="654" cy={s.y + s.h / 2} r="2.8" fill={PALETTE.layers.L1.stroke} />
            <line x1="26" y1={s.y + s.h / 2} x2="56" y2={s.y + s.h / 2} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.35" strokeDasharray="3 2" />
            <circle cx="26" cy={s.y + s.h / 2} r="2.8" fill={PALETTE.layers.L7.stroke} />
          </g>
        );
      })}

      {/* لایه L1: گردآوری ۱۲ ماژولی + نوار ۹ جریان چندمنبعی */}
      <rect x="56" y="580" width="568" height="100" rx="2" fill="#FFFFFF" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.4" />
      <rect x="56" y="580" width="568" height="100" rx="2" fill={PALETTE.layers.L1.fill} fillOpacity="0.52" />
      <rect x="524" y="580" width="100" height="100" rx="1.5" fill={PALETTE.layers.L1.stroke} />
      <text x="574" y="616" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900" style={LTR_TEXT}>
        L1
      </text>
      <text x="574" y="636" textAnchor="middle" fill="#F6F3EC" fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
        ۱M پیام/ث · VOI ۴.۲×
      </text>
      <text x="574" y="654" textAnchor="middle" fill="#DCECEF" fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
        ۱۲ ماژول + ۹ جریان
      </text>

      <line x1="624" y1="630" x2="654" y2="630" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.4" />
      <circle cx="654" cy="630" r="2.8" fill={PALETTE.layers.L1.stroke} />
      <line x1="26" y1="630" x2="56" y2="630" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.35" strokeDasharray="3 2" />
      <circle cx="26" cy="630" r="2.8" fill={PALETTE.layers.L7.stroke} />

      <text x="514" y="595.5" textAnchor="start" fill={PALETTE.inkDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
        گردآوری هوشمند چندمنبعی و حلقه استنتاج فعال حسگرها (Active Inference)
      </text>

      {l1Modules.map((mod, mIdx) => {
        const r = Math.floor(mIdx / 6);
        const c = mIdx % 6;
        const gap = 3.5;
        const boxW = (452 - 5 * gap) / 6;
        const bx = 514 - (c + 1) * boxW - c * gap;
        const by = 601 + r * 26;
        return (
          <g key={mod.id}>
            <rect x={bx} y={by} width={boxW} height="23" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L1.stroke} strokeWidth="0.85" />
            <text x={bx + boxW / 2} y={by + 10} textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.3" fontWeight="800" style={LTR_TEXT}>
              {mod.id}
            </text>
            <text x={bx + boxW / 2} y={by + 19.8} textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {mod.t}
            </text>
          </g>
        );
      })}

      {/* نوار ۹ جریان اطلاعاتی با خطوط تغذیه به F0 */}
      {streams.map((st, idx) => {
        const w = 48.2;
        const bx = 465.5 - idx * 50.4;
        return (
          <g key={st}>
            <rect x={bx} y="655" width={w} height="18" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.layers.L1.stroke} strokeWidth="0.7" />
            <text x={bx + w / 2} y="666.8" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8" fontWeight="800" style={LTR_TEXT}>
              {st}
            </text>
            <line x1={bx + w / 2} y1="673" x2={bx + w / 2} y2="686" stroke={PALETTE.bronzeAccent} strokeWidth="1" opacity="0.75" />
          </g>
        );
      })}

      {/* بزرگراه داده مشترک F0 */}
      <rect x="16" y="686" width="648" height="114" rx="2" fill="#FFFFFF" stroke={PALETTE.inkDark} strokeWidth="1.5" />
      <rect x="16" y="686" width="648" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="340" y="700.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
        لایه پایه F0 · بزرگراه داده همگانی (۶ موتور ذخیره‌سازی + دفتر مرکل + حریم امنیتی و استقرار ایزوله)
      </text>

      {[
        { t: 'Kafka Avro', s: '۱M پیام/ث', c: PALETTE.layers.L1.stroke },
        { t: 'Neo4j TKG', s: '۱۰M گره', c: PALETTE.layers.L2.stroke },
        { t: 'TimescaleDB', s: '۱۰B نقطه', c: PALETTE.layers.L5.stroke },
        { t: 'Milvus RAG', s: '۱۰۰M بردار', c: PALETTE.layers.L7.stroke },
        { t: 'Elastic DB', s: '۱B سند', c: PALETTE.layers.L3.stroke },
        { t: 'MinIO WORM', s: 'پتابایت SAR', c: PALETTE.layers.L6.stroke },
        { t: 'Merkle Ledger', s: 'زنجیره شواهد', c: PALETTE.inkDark },
      ].map((st, idx) => {
        const w = 87.5;
        const x = 569.5 - idx * 91;
        return (
          <g key={st.t}>
            <rect x={x} y="713" width={w} height="38" rx="1.5" fill={PALETTE.panelSubtle} stroke={st.c} strokeWidth="1" />
            <rect x={x} y="713" width={w} height="2.5" fill={st.c} />
            <text x={x + w / 2} y="729" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.5" fontWeight="800" style={LTR_TEXT}>
              {st.t}
            </text>
            <text x={x + w / 2} y="743" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {st.s}
            </text>
          </g>
        );
      })}

      {/* نوار حریم امنیتی سرتاسری */}
      <rect x="24" y="757" width="632" height="36" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.bronzeAccent} strokeWidth="1.1" strokeDasharray="4 2" />
      <text x="340" y="772.5" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.9" fontWeight="800" style={RTL_TEXT}>
        حریم امنیتی و حاکمیت داده: Zero-Trust mTLS · جداسازی چندسطحی MLS (۱ تا ۴) · دیود نوری سخت‌افزاری CDS
      </text>
      <text x="340" y="786.5" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.4" fontWeight="700" style={RTL_TEXT}>
        رمزنگاری پساکوانتومی PQC (ML-DSA / ML-KEM-1024) · اثبات دانش صفر ZKP · کنترل دودویی ۴نفره · استقرار کاملاً آفلاین Air-Gap L4
      </text>
    </DiagramCanvas>
  );
};

/**
 * 0B. ماتریس واسط‌ها، قراردادهای داده و بودجه تأخیر بین‌لایه‌ای (ICD Blueprint)
 */
export const InterLayerProtocolTopologyDiagram: React.FC = () => (
  <DiagramCanvas height={278} showGrid ariaLabel="توپولوژی پروتکل‌های بین‌لایه‌ای و بودجه تأخیر">
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.6" fontWeight="800" style={RTL_TEXT}>
      ماتریس واسط‌ها، قراردادهای داده (ICD Data Contracts) و بودجه تأخیر سرتاسری
    </text>

    {/* Column Headers Bar */}
    <rect x="14" y="30" width="652" height="20" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="606" y="43.5" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>مسیر تبادل</text>
    <text x="445" y="43.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>محتوای پیام و ساختار داده</text>
    <text x="214" y="43.5" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>پروتکل و استاندارد انتقال</text>
    <text x="68" y="43.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>سقف SLA</text>

    {[
      { y: 55, pair: 'L2 ← F0 ← L1', proto: 'Kafka Avro / Schema Registry', bus: 'رویداد نرمال‌سازی‌شده ۹ جریان', latency: '۱۰ تا ۱۰۰ms', c: PALETTE.layers.L1.stroke },
      { y: 91, pair: 'L3 ← L2', proto: 'Cypher Bolt + gRPC Stream', bus: '۷ گراف زمان‌مند + تنسور مواجهه', latency: 'زیر ۱۵ ثانیه', c: PALETTE.layers.L2.stroke },
      { y: 127, pair: 'L4 ← L3', proto: 'LangChain KG-RAG + FastAPI', bus: 'فرضیه‌های علّی + مدل مداخله SCM', latency: 'زیر ۶۰ ثانیه', c: PALETTE.layers.L3.stroke },
      { y: 163, pair: 'L6 ← L5 ← L4', proto: 'Ray Distributed RPC + Twin Sync', bus: 'بسته‌های COA + ۵۰۰ آینده + ضدواقع', latency: '۳ تا ۱۰ دقیقه', c: PALETTE.layers.L6.stroke },
      { y: 199, pair: 'L7 (C1–C14) ← L6', proto: 'Zero-Trust mTLS + OPA/Z3 SMT', bus: 'حکم صوری دکترین + نیت فرمانده', latency: 'زیر ۶۰ ثانیه', c: PALETTE.layers.L7.stroke },
      { y: 235, pair: 'L1 / L4 ← L7', proto: 'Active Inference & Bayes Delta', bus: 'خطای پیش‌بینی + بازپیکربندی حسگر', latency: 'حلقه پیوسته', c: PALETTE.inkDark },
    ].map((row) => (
      <g key={row.pair}>
        <rect x="14" y={row.y} width="652" height="31" rx="2" fill="#FFFFFF" stroke={row.c} strokeWidth="1.15" />
        <rect x="546" y={row.y} width="120" height="31" rx="1.5" fill={row.c} />
        <text x="606" y={row.y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
          {row.pair}
        </text>
        <text x="536" y={row.y + 19} textAnchor="start" fill={PALETTE.inkDark} fontSize="9.1" fontWeight="700" style={RTL_TEXT}>
          {row.bus}
        </text>
        <line x1="330" y1={row.y + 4} x2="330" y2={row.y + 27} stroke={PALETTE.panelBorder} strokeWidth="0.9" />
        <text x="122" y={row.y + 19} textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.7" fontWeight="700" style={LTR_TEXT}>
          {row.proto}
        </text>
        <rect x="20" y={row.y + 5} width="94" height="21" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} />
        <text x="67" y={row.y + 19} textAnchor="middle" fill={row.c} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
          {row.latency}
        </text>
      </g>
    ))}
  </DiagramCanvas>
);

/**
 * 1. دیاگرام مرجع هفت لایه شناختی–عملیاتی + بزرگراه داده مشترک F0
 */
export const SevenLayerReferenceDiagram: React.FC = () => (
  <DiagramCanvas height={428} showGrid ariaLabel="دیاگرام مرجع هفت لایه معماری کفیل-KAFIL">
    <rect x="12" y="18" width="46" height="332" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.2" />
    <line x1="45" y1="336" x2="45" y2="38" stroke={PALETTE.layers.L1.stroke} strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#sep6-arrow-cobalt)" />
    <text x="26" y="184" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="10" fontWeight="800" transform="rotate(-90 26 184)" style={RTL_TEXT}>
      جریان هوشمند داده و کشف الگو (لایه ۱ تا ۷)
    </text>

    <rect x="622" y="18" width="46" height="332" rx="2" fill={PALETTE.layers.L7.fill} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.2" />
    <line x1="635" y1="32" x2="635" y2="330" stroke={PALETTE.layers.L7.stroke} strokeWidth="2.2" markerEnd="url(#sep6-arrow-violet)" />
    <text x="654" y="184" textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="10" fontWeight="800" transform="rotate(90 654 184)" style={RTL_TEXT}>
      نیت فرماندهی، دکترین و بازپیکربندی حسگرها
    </text>

    {[
      { code: 'L7', sub: 'لبه فرماندهی', title: 'فرماندهی و کنترل موزائیکی', desc: '۱۴ سلول مستقل · دکترین اجرایی · وب کشتار شبکه‌ای · مرتبه دوم', sla: 'همگام‌سازی < ۶۰ث', color: PALETTE.layers.L7.stroke, y: 18 },
      { code: 'L6', sub: 'لبه شبیه‌سازی', title: 'دوقلوی دیجیتال اقتصاد و بازی‌های راهبردی', desc: 'عامل‌بنیان صد میلیونی · پویایی سیستم · شبکه عصبی گرافی و بازی چندعاملی', sla: 'خطای MAPE < ۲۰٪', color: PALETTE.layers.L6.stroke, y: 66 },
      { code: 'L5', sub: 'لبه طرح‌ریزی', title: 'سناریوسازی مولد و عدم‌قطعیت عمیق', desc: 'پسنگر راهبردی · رویدادهای حدی · تحلیل استحکام شکاف اطلاعات', sla: 'اجرا زیر ۳ دقیقه', color: PALETTE.layers.L5.stroke, y: 114 },
      { code: 'L4', sub: 'لبه تصمیم', title: 'پشتیبانی تصمیم و طراحی گزینه اقدام', desc: 'تولید خودکار گزینه · شش فیلتر تطبیقی · شاخص برتری تصمیم و شواهد', sla: 'رتبه‌بندی < ۵د', color: PALETTE.layers.L4.stroke, y: 162 },
      { code: 'L3', sub: 'لبه دانش', title: 'تولید دانش، کشف علّی و آینه دشمن', desc: 'استنتاج رباینده دانشی · مدل علّی · ۳۳ الگوی زنده · دید ۴ سطحی رقیب', sla: 'استنتاج < ۱۵ث', color: PALETTE.layers.L3.stroke, y: 210 },
      { code: 'L2', sub: 'لبه همجوشی', title: 'همجوشی چنددامنه‌ای و گراف دانش زمان‌مند', desc: '۷ گراف تخصصی · بردار حالت احتمالی · شبکه زمان‌مند و فراگراف', sla: 'تأخیر < ۱۰۰ms', color: PALETTE.layers.L2.stroke, y: 258 },
      { code: 'L1', sub: 'لبه گردآوری', title: 'گردآوری هوشمند چندمنبعی (۹ جریان زنده)', desc: 'مالی، تجاری، سیگنالی، باز، اجتماعی، فضایی، انسانی، تحریمی و ضدنفوذ', sla: '۱M پیام/ثانیه', color: PALETTE.layers.L1.stroke, y: 306 },
    ].map((layer, idx) => (
      <g key={layer.code}>
        <rect x="68" y={layer.y} width="544" height="42" rx="2" fill="#FFFFFF" stroke={layer.color} strokeWidth="1.4" />
        <rect x="494" y={layer.y} width="118" height="42" rx="1.5" fill={layer.color} />
        <text x="553" y={layer.y + 18} textAnchor="middle" fill="#FFFFFF" fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
          {layer.code} · {layer.sub}
        </text>
        <text x="553" y={layer.y + 34} textAnchor="middle" fill="#F6F3EC" fontSize="8.6" fontWeight="600" style={RTL_TEXT}>
          {layer.sla}
        </text>
        <text x="482" y={layer.y + 17.5} textAnchor="start" fill={PALETTE.inkDark} fontSize="10.5" fontWeight="800" style={RTL_TEXT}>
          {layer.title}
        </text>
        <text x="482" y={layer.y + 33.5} textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.9" style={RTL_TEXT}>
          {layer.desc}
        </text>
        {/* Bus Junction Pins */}
        <line x1="612" y1={layer.y + 21} x2="635" y2={layer.y + 21} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.1" />
        <circle cx="635" cy={layer.y + 21} r="2.3" fill={PALETTE.layers.L7.stroke} />
        <line x1="45" y1={layer.y + 21} x2="68" y2={layer.y + 21} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.1" />
        <circle cx="45" cy={layer.y + 21} r="2.3" fill={PALETTE.layers.L1.stroke} />
        {idx < 6 && (
          <line x1="340" y1={layer.y + 48} x2="340" y2={layer.y + 42} stroke={layer.color} strokeWidth="1.3" />
        )}
      </g>
    ))}

    <rect x="12" y="362" width="656" height="50" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="1" />
    <text x="340" y="383" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="10.6" fontWeight="800" style={RTL_TEXT}>
      لایه مشترک (F0) · بزرگراه داده همگانی (کافکا، گراف زمان‌مند، پایگاه برداری و سری زمانی)
    </text>
    <text x="340" y="400" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="8.9" style={RTL_TEXT}>
      پردازش جریان‌محور بدون بچ · بردار حالت–موجودیت احتمالی · زنجیره شواهد تغییرناپذیر · قراردادهای صریح داده Avro
    </text>
    {/* Bus coupling from F0 up into L1 & vertical buses */}
    <line x1="45" y1="362" x2="45" y2="350" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.8" />
    <line x1="635" y1="350" x2="635" y2="362" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.8" />
  </DiagramCanvas>
);

/**
 * 2. حلقه بسته استنتاج فعال (Active Inference) و کمینه‌سازی انرژی آزاد (L1)
 */
export const ActiveInferenceL1Diagram: React.FC = () => (
  <DiagramCanvas height={206} showGrid ariaLabel="چرخه استنتاج فعال حسگرهای لایه L1">
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.5" fontWeight="800" style={RTL_TEXT}>
      حلقه بسته استنتاج فعال (Active Inference): هدایت حسگرها با کمینه‌سازی انرژی آزاد مورد انتظار
    </text>

    {[
      { x: 522, title: '۱. مدل مولد L2/L3', l1: 'آنتروپی شانون H(X) و', l2: 'نقاط مبهم گراف دانش', c: PALETTE.inkDarkCard },
      { x: 356, title: '۲. ارزش اطلاعات (VOI)', l1: 'کاهش عدم‌قطعیت در برابر', l2: 'هزینه کسب هر سیگنال', c: PALETTE.layers.L1.stroke },
      { x: 190, title: '۳. بازتخصیص حسگر', l1: 'تنظیم نرخ نمونه‌گیری', l2: 'تصاویر SAR و فید مالی', c: PALETTE.layers.L5.stroke },
      { x: 24, title: '۴. اعتبارسنجی ضدجعل', l1: 'فیلتر مسموم‌سازی داده و', l2: 'ممیزی متقابل چندمنبعی', c: PALETTE.layers.L2.stroke },
    ].map((box, idx) => (
      <g key={box.title}>
        <rect x={box.x} y="32" width="136" height="74" rx="2" fill="#FFFFFF" stroke={box.c} strokeWidth="1.4" />
        <rect x={box.x} y="32" width="136" height="24" rx="1.5" fill={box.c} />
        <text x={box.x + 68} y="48" textAnchor="middle" fill="#FFFFFF" fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
          {box.title}
        </text>
        <text x={box.x + 68} y="74" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
          {box.l1}
        </text>
        <text x={box.x + 68} y="91" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.5" style={RTL_TEXT}>
          {box.l2}
        </text>
        {idx < 3 && (
          <line x1={box.x - 1} y1="69" x2={box.x - 24} y2="69" stroke={PALETTE.inkDarkBorder} strokeWidth="1.9" markerEnd="url(#sep6-arrow-navy)" />
        )}
      </g>
    ))}

    {/* Closed feedback loop path from Stage 4 back to Stage 1 */}
    <path
      d="M 92 106 L 92 126 L 590 126 L 590 109"
      fill="none"
      stroke={PALETTE.bronzeAccent}
      strokeWidth="1.7"
      strokeDasharray="4 2"
      markerEnd="url(#sep6-arrow-amber)"
    />
    <rect x="208" y="116" width="264" height="19" rx="1.5" fill="#FFFFFF" stroke={PALETTE.bronzeAccent} strokeWidth="0.9" />
    <text x="340" y="129" textAnchor="middle" fill={PALETTE.bronzeAccent} fontSize="8.2" fontWeight="800" style={LTR_TEXT}>
      Feedback ΔH(X) · F = Eq[ln q(s) − ln p(o, s)]
    </text>

    <rect x="24" y="143" width="634" height="49" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.1" />
    <text x="340" y="163" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.5" fontWeight="800" style={RTL_TEXT}>
      نتیجه مهندسی: افزایش ۴.۲ برابری نسبت سیگنال به نویز و کاهش ۶۴٪ هزینه اشتراک ماهواره‌ای SAR از طریق رصد هدفمند
    </text>
    <text x="340" y="180" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="8.7" style={RTL_TEXT}>
      به‌جای بلعیدن کور داده‌ها، سامانه به‌صورت خودکار منابع پربازده را برای بستن شکاف‌های علّی لایه سوم برمی‌گزیند
    </text>
  </DiagramCanvas>
);

/**
 * 3. خط لوله جریان‌محور ۹ جریان L1 تا همجوشی ۷ گراف L2
 */
export const StreamingFusionPipelineDiagram: React.FC = () => (
  <DiagramCanvas height={258} showGrid ariaLabel="خط لوله جریان‌محور L1 به L2">
    {/* Col 1: 9 Streams (Right) */}
    <rect x="524" y="14" width="140" height="230" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.35" />
    <text x="594" y="34" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
      ۹ جریان ورودی لایه اول
    </text>
    {[
      'FININT · مالی و بانکی',
      'TRADEINT · گمرک/اسناد',
      'SIGINT · سیگنال و سایبر',
      'OSINT · منابع باز',
      'SOCMINT · روایت جمعی',
      'GEOINT · رادار SAR/AIS',
      'HUMINT · گزارش میدانی',
      'DESIGNINT · فهرست تحریم',
      'COUNTERINT · ضدنفوذ',
    ].map((s, idx) => (
      <g key={s}>
        <rect x="531" y={42 + idx * 21.5} width="126" height="18" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L1.stroke} strokeWidth="0.7" />
        <text x="594" y={54 + idx * 21.5} textAnchor="middle" fill={PALETTE.inkDark} fontSize="7.7" fontWeight="700" style={RTL_TEXT}>
          {s}
        </text>
      </g>
    ))}

    {/* Col 2: Streaming Bus F0 */}
    <rect x="362" y="14" width="140" height="230" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1" />
    <text x="432" y="35" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
      بزرگراه جریان F0
    </text>
    {[
      { t: 'گذرگاه Apache Kafka', s: '۱ میلیون پیام بر ثانیه' },
      { t: 'ثبت‌کننده Schema Avro', s: 'اعتبارسنجی لحظه‌ای اسکیما' },
      { t: 'نمونه‌گیری فعال VOI', s: 'اولویت‌بندی ارزش اطلاعات' },
      { t: 'موتور Apache Flink CEP', s: 'پنجره‌بندی زیر ۱۰۰ms' },
    ].map((b, idx) => (
      <g key={b.t}>
        <rect x="370" y={48 + idx * 47} width="124" height="39" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkTeal} strokeOpacity="0.45" />
        <text x="432" y={65 + idx * 47} textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
          {b.t}
        </text>
        <text x="432" y={79 + idx * 47} textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>
          {b.s}
        </text>
      </g>
    ))}

    {/* Col 3: Fusion L2 */}
    <rect x="192" y="14" width="148" height="230" rx="2" fill={PALETTE.layers.L2.fill} stroke={PALETTE.layers.L2.stroke} strokeWidth="1.35" />
    <text x="266" y="35" textAnchor="middle" fill={PALETTE.layers.L2.stroke} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
      موتور همجوشی لایه دوم
    </text>
    {[
      { t: 'حل هویت احتمالی', s: 'فلیگی–سانتر + گراف عصبی' },
      { t: 'ادغام چندوجهی بیزین', s: 'متن، تصویر SAR و سری زمانی' },
      { t: 'شبکه فراگرافی و TDA', s: 'کشف کارتل و واسط پنهان' },
      { t: 'حافظه گراف زمان‌مند', s: 'مدل زمان‌پویای TGAT / TGN' },
    ].map((b, idx) => (
      <g key={b.t}>
        <rect x="200" y={48 + idx * 47} width="132" height="39" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L2.stroke} strokeWidth="0.85" />
        <text x="266" y={65 + idx * 47} textAnchor="middle" fill={PALETTE.layers.L2.stroke} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>
          {b.t}
        </text>
        <text x="266" y={79 + idx * 47} textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.2" style={RTL_TEXT}>
          {b.s}
        </text>
      </g>
    ))}

    {/* Col 4: 7 Outputs */}
    <rect x="16" y="14" width="154" height="230" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.35" />
    <text x="93" y="35" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="9.7" fontWeight="800" style={RTL_TEXT}>
      خروجی: ۶+۱ گراف و بردار
    </text>
    {[
      'گراف دانش زمان‌مند هسته',
      'گراف بانکی و ریل مالی',
      'گراف تجاری و بارنامه',
      'گراف ناوگان دریایی SAR/AIS',
      'گراف گلوگاه فناوری',
      'گراف ژئوپلیتیک و اهرم',
      'بردار حالت–موجودیت ۱۰ بعدی',
    ].map((g, idx) => (
      <g key={g}>
        <rect x="23" y={46 + idx * 27} width="140" height="22" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L4.stroke} strokeWidth="0.75" />
        <text x="93" y={60 + idx * 27} textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
          {g}
        </text>
      </g>
    ))}

    {/* Multi-tap connectors between columns */}
    {[68, 128, 188].map((cy) => (
      <g key={cy}>
        <line x1="524" y1={cy} x2="504" y2={cy} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.6" markerEnd="url(#sep6-arrow-cobalt)" />
        <line x1="362" y1={cy} x2="342" y2={cy} stroke={PALETTE.inkDark} strokeWidth="1.6" markerEnd="url(#sep6-arrow-navy)" />
        <line x1="192" y1={cy} x2="172" y2={cy} stroke={PALETTE.layers.L2.stroke} strokeWidth="1.6" markerEnd="url(#sep6-arrow-crimson)" />
      </g>
    ))}
  </DiagramCanvas>
);

/**
 * 4. موتور کشف علّی (SCM + Do-Calculus) و آینه ۴ سطحی دشمن (لایه L3)
 */
export const CausalMirrorDiagram: React.FC = () => (
  <DiagramCanvas height={258} showGrid ariaLabel="ساختار کشف علّی و آینه دشمن لایه L3">
    <rect x="350" y="14" width="314" height="230" rx="2" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="1.35" />
    <text x="507" y="34" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="10.2" fontWeight="800" style={RTL_TEXT}>
      موتور تولید دانش: استنتاج رباینده و کشف علّی (SCM)
    </text>

    <rect x="556" y="48" width="96" height="44" rx="2" fill="#FFFFFF" stroke={PALETTE.layers.L3.accent} />
    <text x="604" y="67" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9.1" fontWeight="700" style={RTL_TEXT}>مشاهده ناهنجاری</text>
    <text x="604" y="82" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>گراف زمان‌مند L2</text>

    <rect x="454" y="48" width="86" height="44" rx="2" fill="#FFFFFF" stroke={PALETTE.layers.L3.accent} />
    <text x="497" y="67" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9.1" fontWeight="700" style={RTL_TEXT}>تولید فرضیه</text>
    <text x="497" y="82" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.3" style={LTR_TEXT}>LLM + KG-RAG</text>

    <rect x="362" y="48" width="76" height="44" rx="2" fill={PALETTE.layers.L3.stroke} />
    <text x="400" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="9.1" fontWeight="700" style={RTL_TEXT}>حساب علّی</text>
    <text x="400" y="82" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.3" style={LTR_TEXT}>PC / FCI / Do</text>

    <line x1="556" y1="70" x2="543" y2="70" stroke={PALETTE.layers.L3.stroke} strokeWidth="1.9" markerEnd="url(#sep6-arrow-amber)" />
    <line x1="454" y1="70" x2="441" y2="70" stroke={PALETTE.layers.L3.stroke} strokeWidth="1.9" markerEnd="url(#sep6-arrow-amber)" />

    {/* Structural Causal Model DAG & 33 Pattern Library */}
    <rect x="362" y="102" width="290" height="132" rx="2" fill="#FFFFFF" stroke={PALETTE.panelBorder} />
    <text x="507" y="120" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9.3" fontWeight="800" style={RTL_TEXT}>
      نمودار گراف علّی P(Y | do(X)) و کتابخانه ۳۳ الگوی زنده مقابله
    </text>

    {/* Mini SCM DAG schematic */}
    <rect x="372" y="127" width="270" height="40" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} strokeWidth="0.8" />
    <circle cx="404" cy="147" r="11" fill="#FFFFFF" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.3" />
    <text x="404" y="150.5" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.2" fontWeight="800" style={LTR_TEXT}>Z</text>
    <circle cx="476" cy="147" r="11" fill="#FFFFFF" stroke={PALETTE.layers.L3.stroke} strokeWidth="1.5" />
    <text x="476" y="150.5" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="8" fontWeight="800" style={LTR_TEXT}>do(X)</text>
    <circle cx="552" cy="147" r="11" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.5" />
    <text x="552" y="150.5" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="8.2" fontWeight="800" style={LTR_TEXT}>Y</text>
    {/* Cut confounder Z -> X */}
    <line x1="416" y1="147" x2="462" y2="147" stroke={PALETTE.inkLight} strokeWidth="1.2" strokeDasharray="2 2" />
    <line x1="436" y1="140" x2="442" y2="154" stroke={PALETTE.layers.L2.stroke} strokeWidth="1.6" />
    {/* Causal edge X -> Y */}
    <line x1="488" y1="147" x2="538" y2="147" stroke={PALETTE.layers.L3.stroke} strokeWidth="1.8" markerEnd="url(#sep6-arrow-amber)" />
    <text x="606" y="150.5" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8" fontWeight="800" style={LTR_TEXT}>ICP Invariance</text>

    {[
      { x: 556, t: 'مالی و تسویه (۹)' },
      { x: 463, t: 'تجاری و واسطه (۸)' },
      { x: 370, t: 'ناوگان و انرژی (۸)' },
    ].map((c) => (
      <g key={c.t}>
        <rect x={c.x} y="174" width="84" height="25" rx="1.5" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="0.9" />
        <text x={c.x + 42} y="190" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>{c.t}</text>
      </g>
    ))}
    <text x="507" y="218" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.4" style={RTL_TEXT}>
      + ۸ الگوی فناوری، رمزارز، حقوقی و روایت با پایش برخط نرخ موفقیت
    </text>

    {/* Left panel: Second-Order Adversary Mirror */}
    <rect x="16" y="14" width="322" height="230" rx="2" fill={PALETTE.inkDarkCard} />
    <text x="177" y="36" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="10.2" fontWeight="800" style={RTL_TEXT}>
      آینه دشمن (مدل‌سازی سایبرنتیک مرتبه دوم)
    </text>
    {[
      { y: 49, lvl: 'تراز ۰ · واقعیت میدان', desc: 'آرایش واقعی شبکه مالی، تجاری و لجستیکی ما', c: PALETTE.darkTeal },
      { y: 95, lvl: 'تراز ۱ · مدل ما از رقیب', desc: 'استخراج دکترین، حسگرها و اولویت هدف‌گیری رقیب', c: PALETTE.darkMint },
      { y: 141, lvl: 'تراز ۲ · مدل رقیب از ما', desc: 'بازسازی آنچه الگوریتم‌های رقیب از تحرک ما می‌بینند', c: PALETTE.darkCopper },
      { y: 187, lvl: 'تراز ۳ · مدل ما از مدل رقیب', desc: 'مدیریت ردپا، فریب حساب‌شده و پیش‌بینی واکنش متقابل', c: PALETTE.darkViolet },
    ].map((row, idx) => (
      <g key={row.lvl}>
        <rect x="34" y={row.y} width="292" height="39" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={row.c} strokeWidth="1.05" />
        <text x="316" y={row.y + 16} textAnchor="start" fill={row.c} fontSize="9.1" fontWeight="800" style={RTL_TEXT}>{row.lvl}</text>
        <text x="316" y={row.y + 31} textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.3" style={RTL_TEXT}>{row.desc}</text>
        {idx < 3 && (
          <line x1="25" y1={row.y + 20} x2="25" y2={row.y + 64} stroke={PALETTE.darkCopper} strokeWidth="1.3" markerEnd="url(#sep6-arrow-light)" />
        )}
      </g>
    ))}
  </DiagramCanvas>
);

/**
 * 5. دیاگرام حلقه بسته دوقلوی دیجیتال ۵ لایه و Mean-Field / MARL (لایه L6)
 */
export const DecisionTwinClosedLoopDiagram: React.FC = () => (
  <DiagramCanvas height={264} showGrid ariaLabel="حلقه بسته دوقلوی دیجیتال و شبیه‌سازی پیش از وقوع">
    <rect x="466" y="16" width="198" height="152" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.4" />
    <text x="565" y="38" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      L4 · طراحی گزینه اقدام (COA)
    </text>
    <text x="565" y="60" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>سنتز بسته‌های ترکیبی اقتصادی–حقوقی</text>
    <text x="565" y="78" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>امتیازدهی با شش فیلتر تطبیقی تصمیم</text>
    <text x="565" y="96" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>سنجش شاخص برتری تصمیم (DSI)</text>
    <text x="565" y="114" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>تولید زنجیره شواهد هم‌نهشت ۹۵٪</text>
    <rect x="480" y="129" width="170" height="27" rx="1.5" fill={PALETTE.layers.L4.stroke} />
    <text x="565" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      [۱] سنتز کاندید زیر ۵ دقیقه
    </text>

    <rect x="241" y="16" width="198" height="152" rx="2" fill={PALETTE.layers.L5.fill} stroke={PALETTE.layers.L5.stroke} strokeWidth="1.4" />
    <text x="340" y="38" textAnchor="middle" fill={PALETTE.layers.L5.stroke} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      L5 · آزمون عدم‌قطعیت عمیق
    </text>
    <text x="340" y="60" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>تولید ۵۰۰+ آینده متلاطم و شوک حدی</text>
    <text x="340" y="78" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>پسنگر معکوس از وضعیت مطلوب</text>
    <text x="340" y="96" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>بهینه‌سازی Info-Gap & Min-Max Regret</text>
    <text x="340" y="114" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>کشف مرزهای شکست طرح (PRIM)</text>
    <rect x="255" y="129" width="170" height="27" rx="1.5" fill={PALETTE.layers.L5.stroke} />
    <text x="340" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      [۲] غربال استحکام در برابر شوک
    </text>

    <rect x="16" y="16" width="198" height="152" rx="2" fill={PALETTE.layers.L6.fill} stroke={PALETTE.layers.L6.stroke} strokeWidth="1.4" />
    <text x="115" y="38" textAnchor="middle" fill={PALETTE.layers.L6.stroke} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      L6 · دوقلوی دیجیتال پنج‌لایه
    </text>
    <text x="115" y="60" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>مدل عامل‌بنیان تا ۱۰۰ میلیون عامل</text>
    <text x="115" y="78" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>پویایی سیستم کلان و گراف شوک GNN</text>
    <text x="115" y="96" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>معادلات میدان–میانگین HJB PDE</text>
    <text x="115" y="114" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" style={RTL_TEXT}>بازی خودآموز ۴ جناحه MARL</text>
    <rect x="30" y="129" width="170" height="27" rx="1.5" fill={PALETTE.layers.L6.stroke} />
    <text x="115" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      [۳] آزمون اثر پیش‌ازوقوع و ضدواقع
    </text>

    <line x1="466" y1="92" x2="443" y2="92" stroke={PALETTE.layers.L5.stroke} strokeWidth="2.1" markerEnd="url(#sep6-arrow-teal)" />
    <line x1="241" y1="92" x2="218" y2="92" stroke={PALETTE.layers.L6.stroke} strokeWidth="2.1" markerEnd="url(#sep6-arrow-cyan)" />

    <rect x="16" y="188" width="648" height="58" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="1" />
    <text x="340" y="211" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      [۴] حلقه بسته کالیبراسیون واقعیت (ΔMAPE = |y − ŷ|) و یادگیری تطبیقی وزن‌های ۶ فیلتر
    </text>
    <text x="340" y="230" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="8.9" style={RTL_TEXT}>
      اختلاف بین اثر شبیه‌سازی‌شده در دوقلوی ششم و مشاهدات میدانی L1/L2، وزن فیلترهای تصمیم و پارامتر عامل‌ها را پیوسته کالیبره می‌کند
    </text>
    <line x1="115" y1="168" x2="115" y2="186" stroke={PALETTE.layers.L6.stroke} strokeWidth="2.1" markerEnd="url(#sep6-arrow-cyan)" />
    <line x1="565" y1="188" x2="565" y2="171" stroke={PALETTE.darkCopper} strokeWidth="2.1" markerEnd="url(#sep6-arrow-light)" />
  </DiagramCanvas>
);

/**
 * 6. دیاگرام معماری ۱۴ سلول Mosaic C2 و شبکه وب کشتار سه‌گانه (لایه L7)
 */
export const MosaicC2KillWebDiagram: React.FC = () => (
  <DiagramCanvas height={348} showGrid ariaLabel="معماری فرماندهی موزائیکی ۱۴ سلولی و وب کشتار سه‌گانه">
    <rect x="108" y="12" width="464" height="32" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="1" />
    <text x="340" y="32" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="10.3" fontWeight="800" style={RTL_TEXT}>
      نیت واحد فرماندهی و دروازه اثبات صوری دکترین (محدودیت ۵ خط قرمز Z3 SMT)
    </text>

    <rect x="20" y="52" width="640" height="25" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkTeal} strokeWidth="0.9" />
    <text x="340" y="68.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9" fontWeight="700" style={RTL_TEXT}>
      بزرگراه داده مشترک F0 · بردار حالت–موجودیت · آینه ۴ سطحی دشمن · تله‌متری لحظه‌ای وب کشتار
    </text>

    {/* Vertical bus drops into cell matrix */}
    <line x1="340" y1="44" x2="340" y2="52" stroke={PALETTE.bronzeAccent} strokeWidth="1.8" />
    <line x1="150" y1="77" x2="150" y2="88" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.4" />
    <line x1="340" y1="77" x2="340" y2="88" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.4" />
    <line x1="530" y1="77" x2="530" y2="88" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.4" />

    {[
      { id: 'C1', label: 'مالی–بانکی' },
      { id: 'C2', label: 'انرژی' },
      { id: 'C3', label: 'حمل‌ونقل' },
      { id: 'C4', label: 'واسطه‌ها' },
      { id: 'C5', label: 'تبادل کالا' },
      { id: 'C6', label: 'دارایی دیجیتال' },
      { id: 'C7', label: 'حقوقی' },
      { id: 'C8', label: 'روایت و رسانه' },
      { id: 'C9', label: 'اهرم دیپلماتیک' },
      { id: 'C10', label: 'اتحاد منطقه‌ای' },
      { id: 'C11', label: 'فناوری' },
      { id: 'C12', label: 'پاسخ نامتقارن' },
      { id: 'C13', label: 'ضدجاسوسی' },
      { id: 'C14', label: 'طرح‌ریزی بازسازی' },
    ].map((cell, idx) => {
      const row = Math.floor(idx / 5);
      const col = idx % 5;
      const xOffset = row === 2 ? 85 : 20;
      const x = xOffset + col * 129.5;
      const y = 89 + row * 54;
      return (
        <g key={cell.id}>
          <rect x={x} y={y} width="121" height="44" rx="2" fill="#FFFFFF" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.3" />
          <rect x={x} y={y} width="34" height="44" rx="1.5" fill={PALETTE.layers.L7.stroke} />
          <text x={x + 17} y={y + 26} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" style={LTR_TEXT}>
            {cell.id}
          </text>
          <text x={x + 78} y={y + 26} textAnchor="middle" fill={PALETTE.inkDark} fontSize="9.2" fontWeight="700" style={RTL_TEXT}>
            {cell.label}
          </text>
        </g>
      );
    })}

    {/* Bottom Tri-Kill Web OODA Loop */}
    <rect x="20" y="258" width="640" height="78" rx="2" fill={PALETTE.layers.L7.fill} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.2" />
    <text x="340" y="276" textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="10" fontWeight="800" style={RTL_TEXT}>
      شبکه عملیات پیوسته (وب کشتار سه‌گانه بدون گلوگاه سلسله‌مراتبی · خودترمیم &lt; ۵s)
    </text>
    {[
      { x: 542, t: 'حسگرها (L1–L2)', nextX: 520 },
      { x: 414, t: 'همجوشی (L2)', nextX: 392 },
      { x: 286, t: 'تصمیم (L3–L6)', nextX: 264 },
      { x: 158, t: 'اقدام (۱۴ سلول)', nextX: 136 },
      { x: 30, t: 'ارزیابی اثر (L3)', nextX: null },
    ].map((node) => (
      <g key={node.t}>
        <rect x={node.x} y="286" width="106" height="23" rx="1.5" fill="#FFFFFF" stroke={PALETTE.layers.L7.accent} strokeWidth="1" />
        <text x={node.x + 53} y="301" textAnchor="middle" fill={PALETTE.layers.L7.stroke} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
          {node.t}
        </text>
        {node.nextX !== null && (
          <line x1={node.x - 1} y1="297.5" x2={node.nextX + 2} y2="297.5" stroke={PALETTE.layers.L7.stroke} strokeWidth="1.8" markerEnd="url(#sep6-arrow-violet)" />
        )}
      </g>
    ))}
    {/* Closed feedback return from Assess -> Observe */}
    <path d="M 83 309 L 83 326 L 595 326 L 595 312" fill="none" stroke={PALETTE.bronzeAccent} strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#sep6-arrow-amber)" />
    <rect x="262" y="317" width="156" height="15" rx="1.5" fill="#FFFFFF" />
    <text x="340" y="328" textAnchor="middle" fill={PALETTE.bronzeAccent} fontSize="7.9" fontWeight="800" style={RTL_TEXT}>
      بازخورد پیوسته BDA و کالیبراسیون
    </text>
  </DiagramCanvas>
);

/**
 * 7. معماری امنیت ۵ لایه Zero Trust (SP 800-207) و جداسازی دامنه MLS + دیود نوری
 */
export const ZeroTrustMlsDiagram: React.FC = () => (
  <DiagramCanvas height={268} showGrid ariaLabel="معماری امنیت Zero Trust و حفاظت چندسطحی MLS">
    <rect x="358" y="14" width="306" height="240" rx="2" fill={PALETTE.inkDarkCard} />
    <text x="511" y="36" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="10.2" fontWeight="800" style={RTL_TEXT}>
      معماری پنج‌لایه اعتماد صفر (NIST SP 800-207)
    </text>
    {[
      { title: 'موتور سیاست دسترسی (PDP)', sub: 'ارزیابی پیوسته مبتنی بر ویژگی، نقش و امتیاز ریسک', c: PALETTE.darkTeal },
      { title: 'تامین‌کننده هویت (IdP)', sub: 'احراز هویت سخت‌افزاری، توکن فیزیکی و بیومتریک', c: PALETTE.darkViolet },
      { title: 'نقاط اعمال سیاست (PEP)', sub: 'شبکه سرویس با رمزنگاری متقابل mTLS و دروازه API', c: PALETTE.darkMint },
      { title: 'خردجداسازی شبکه', sub: 'سیاست مجزای ترافیک میان تمام ۶۹ میکروسرویس', c: PALETTE.darkCopper },
      { title: 'پایش و شکار تهدید پیوسته', sub: 'تجمیع رخداد، پاسخ خودکار و تحلیل رفتار کاربری', c: PALETTE.darkCrimson },
    ].map((item, idx) => (
      <g key={item.title}>
        <rect x="370" y={49 + idx * 39} width="282" height="33" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={item.c} strokeWidth="1" />
        <rect x="649" y={49 + idx * 39} width="3" height="33" fill={item.c} />
        <text x="642" y={63 + idx * 39} textAnchor="start" fill={PALETTE.inkOnDark} fontSize="8.9" fontWeight="700" style={RTL_TEXT}>
          {item.title}
        </text>
        <text x="642" y={76.5 + idx * 39} textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>
          {item.sub}
        </text>
      </g>
    ))}

    <rect x="16" y="14" width="330" height="240" rx="2" fill="#FFFFFF" stroke={PALETTE.panelBorder} strokeWidth="1.2" />
    <text x="181" y="36" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.2" fontWeight="800" style={RTL_TEXT}>
      حفاظت چندسطحی (MLS) و دیود نوری یک‌طرفه (CDS)
    </text>
    {[
      { lvl: 'سطح ۱ · عمومی (Open)', desc: 'داده‌های منبع‌باز و بولتن‌ها · دسترسی عام مجاز', bg: PALETTE.layers.L1.fill, bd: PALETTE.layers.L1.stroke, tx: PALETTE.layers.L1.stroke },
      { lvl: 'سطح ۲ · حفاظت‌شده', desc: 'گزارش‌های همجوشی · نگهبان بازرسی محتوا CDS', bg: PALETTE.layers.L4.fill, bd: PALETTE.layers.L4.stroke, tx: PALETTE.layers.L4.stroke },
      { lvl: 'سطح ۳ · حساس (Sensitive)', desc: 'تراکنش مالی حساس · دیود یک‌طرفه سخت‌افزاری TX→|RX', bg: PALETTE.layers.L3.fill, bd: PALETTE.layers.L3.stroke, tx: PALETTE.layers.L3.stroke },
      { lvl: 'سطح ۴ · بحرانی (Air-Gap L4)', desc: 'منابع انسانی و فرماندهی · ایزولاسیون TEMPEST', bg: PALETTE.layers.L2.fill, bd: PALETTE.layers.L2.stroke, tx: PALETTE.layers.L2.stroke },
    ].map((row, idx) => (
      <g key={row.lvl}>
        <rect x="28" y={51 + idx * 48} width="306" height="40" rx="1.5" fill={row.bg} stroke={row.bd} strokeWidth="1.2" />
        <text x="322" y={68 + idx * 48} textAnchor="start" fill={row.tx} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
          {row.lvl}
        </text>
        <text x="322" y={83 + idx * 48} textAnchor="start" fill={PALETTE.inkDarkSubtle} fontSize="8.4" style={RTL_TEXT}>
          {row.desc}
        </text>
        {idx >= 1 && (
          <g>
            <line x1="64" y1={51 + idx * 48} x2="64" y2={43 + idx * 48} stroke={row.bd} strokeWidth="1.5" />
            <OpticalDiodeSymbol x={52} y={71 + idx * 48} color={row.bd} />
          </g>
        )}
      </g>
    ))}
  </DiagramCanvas>
);

/**
 * 8. خط لوله ۸ مرحله‌ای حاکمیت داده و ذخیره‌سازی چندموتوره F0
 */
export const DataGovernanceStackDiagram: React.FC = () => (
  <DiagramCanvas height={252} showGrid ariaLabel="خط لوله داده و ذخیره‌سازی چندموتوره">
    <text x="340" y="23" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.5" fontWeight="800" style={RTL_TEXT}>
      خط لوله ۸ مرحله‌ای حاکمیت داده (کنترل کیفیت خودکار و منشأیابی Merkle)
    </text>

    {[
      '۱. دریافت',
      '۲. پالایش',
      '۳. نرمال‌سازی',
      '۴. حل هویت',
      '۵. غنی‌سازی',
      '۶. ذخیره‌سازی',
      '۷. نمایه‌سازی',
      '۸. ارائه',
    ].map((step, i) => {
      const x = 588 - i * 80.5;
      return (
        <g key={step}>
          <rect x={x} y="36" width="72" height="33" rx="1.5" fill={i % 2 === 0 ? PALETTE.layers.L1.stroke : PALETTE.inkDarkCard} />
          <text x={x + 36} y="56" textAnchor="middle" fill="#FFFFFF" fontSize="8.9" fontWeight="700" style={RTL_TEXT}>
            {step}
          </text>
          {i < 7 && (
            <line x1={x} y1="52.5" x2={x - 6} y2="52.5" stroke={PALETTE.inkMuted} strokeWidth="1.5" markerEnd="url(#sep6-arrow-slate)" />
          )}
        </g>
      );
    })}

    {/* Vertical Bus Connecting Pipeline to Polyglot Persistence */}
    <line x1="186" y1="69" x2="186" y2="85" stroke={PALETTE.bronzeAccent} strokeWidth="1.5" />
    <line x1="115" y1="85" x2="560" y2="85" stroke={PALETTE.bronzeAccent} strokeWidth="1.2" />

    <rect x="200" y="76" width="280" height="20" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} />
    <text x="340" y="89.5" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9.2" fontWeight="800" style={RTL_TEXT}>
      معماری ذخیره‌سازی چندموتوره (Polyglot Persistence F0)
    </text>

    {[
      { name: 'گراف زمان‌مند Neo4j', cap: '۱۰ میلیون گره و ۱۰۰ میلیون یال', desc: 'مسیر علّی', c: PALETTE.layers.L1.stroke },
      { name: 'سری زمانی TimescaleDB', cap: '۱۰ میلیارد نقطه داده', desc: 'تله‌متری و شاخص', c: PALETTE.layers.L5.stroke },
      { name: 'جستجو Elasticsearch', cap: '۱ میلیارد سند متنی', desc: 'نمایه‌سازی دوزبانه', c: PALETTE.layers.L3.stroke },
      { name: 'پایگاه برداری Milvus', cap: '۱۰۰ میلیون بردار معنایی', desc: 'استنتاج KG-RAG', c: PALETTE.layers.L7.stroke },
      { name: 'مخزن شیء MinIO S3', cap: 'مقیاس پتابایت WORM', desc: 'تصاویر SAR و سند', c: PALETTE.layers.L2.stroke },
      { name: 'گذرگاه Apache Kafka', cap: '۱ میلیون پیام در ثانیه', desc: 'بزرگراه رویداد', c: PALETTE.inkDarkCard },
    ].map((db, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 456 - col * 219;
      const y = 112 + row * 61;
      return (
        <g key={db.name}>
          <rect x={x} y={y} width="208" height="53" rx="2" fill="#FFFFFF" stroke={db.c} strokeWidth="1.3" />
          <rect x={x + 200} y={y + 6} width="3.5" height="41" rx="1" fill={db.c} />
          <text x={x + 191} y={y + 22} textAnchor="start" fill={PALETTE.inkDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
            {db.name}
          </text>
          <text x={x + 191} y={y + 39} textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.5" style={RTL_TEXT}>
            {db.cap} · {db.desc}
          </text>
        </g>
      );
    })}
  </DiagramCanvas>
);

/**
 * 9. پشته میکروسرویس ۷ طبقه و سلسله‌مراتب مدل‌های هوش مصنوعی + ۴ حالت استقرار
 */
export const MicroserviceAndAiStackDiagram: React.FC = () => (
  <DiagramCanvas height={260} showGrid ariaLabel="پشته میکروسرویس و سلسله‌مراتب هوش مصنوعی">
    <rect x="352" y="14" width="312" height="232" rx="2" fill="#FFFFFF" stroke={PALETTE.panelBorder} strokeWidth="1.2" />
    <text x="508" y="36" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      معماری هفت‌طبقه میکروسرویس
    </text>
    {[
      { t: 'طبقه ۷ · ارائه و گراف', s: 'React + D3 + Cytoscape', c: PALETTE.layers.L7.stroke },
      { t: 'طبقه ۶ · دروازه و دسترسی', s: 'FastAPI + GraphQL + RBAC', c: PALETTE.layers.L6.stroke },
      { t: 'طبقه ۵ · سرویس کانتینری', s: 'Docker + Kubernetes', c: PALETTE.layers.L5.stroke },
      { t: 'طبقه ۴ · هوش مصنوعی موازی', s: 'PyTorch + Ray + LangChain', c: PALETTE.layers.L4.stroke },
      { t: 'طبقه ۳ · پردازش جریان', s: 'Kafka + Flink + Spark', c: PALETTE.layers.L3.stroke },
      { t: 'طبقه ۲ · ذخیره‌سازی', s: 'Neo4j + Timescale + Milvus', c: PALETTE.layers.L2.stroke },
      { t: 'طبقه ۱ · حسگر و دریافت', s: 'Playwright + APIs + AIS/SAR', c: PALETTE.layers.L1.stroke },
    ].map((row, idx) => (
      <g key={row.t}>
        <rect x="362" y={48 + idx * 27} width="292" height="23" rx="1.5" fill={PALETTE.panelSubtle} stroke={row.c} strokeWidth="1" />
        <rect x="651" y={48 + idx * 27} width="3" height="23" fill={row.c} />
        <text x="646" y={63 + idx * 27} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>
          {row.t}
        </text>
        <text x="370" y={63 + idx * 27} textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.4" style={LTR_TEXT}>
          {row.s}
        </text>
      </g>
    ))}

    <rect x="16" y="14" width="322" height="232" rx="2" fill={PALETTE.inkDarkCard} />
    <text x="177" y="36" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      پنج رده هوش مصنوعی و چهار الگوی استقرار
    </text>
    {[
      { l: 'مدل پایه', d: 'مدل زبانی بزرگ با لنگر گراف دانش', w: 294 },
      { l: 'گراف عصبی', d: 'پیش‌بینی پیوند و حل هویت پنهان', w: 280 },
      { l: 'کشف علّی', d: 'حساب مداخله‌ای Do-Calculus', w: 266 },
      { l: 'تقویتی و زمانی', d: 'خودبازی ۴ نفره MARL و سری زمانی', w: 252 },
      { l: 'فدرال و انبوه', d: 'درخت تصمیم بدون خروج داده', w: 238 },
    ].map((ai, i) => (
      <g key={ai.l}>
        <rect x={177 - ai.w / 2} y={48 + i * 25.5} width={ai.w} height="21" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkTeal} strokeOpacity="0.5" />
        <text x="177" y={62 + i * 25.5} textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.7" fontWeight="700" style={RTL_TEXT}>
          {ai.l}: {ai.d}
        </text>
      </g>
    ))}

    {[
      { x: 253, t: 'استقرار کامل', s: 'مرکز فرماندهی' },
      { x: 177, t: 'استقرار پیشرو', s: 'مراکز منطقه‌ای' },
      { x: 101, t: 'استقرار لبه', s: 'سلول عملیاتی' },
      { x: 25, t: 'ایزوله کامل', s: 'آفلاین سطح ۴' },
    ].map((dep) => (
      <g key={dep.t}>
        <rect x={dep.x} y="184" width="70" height="48" rx="1.5" fill="#142C36" stroke={PALETTE.darkTeal} strokeWidth="1" />
        <text x={dep.x + 35} y="205" textAnchor="middle" fill="#FDFCF8" fontSize="8.7" fontWeight="800" style={RTL_TEXT}>
          {dep.t}
        </text>
        <text x={dep.x + 35} y="222" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8.3" style={RTL_TEXT}>
          {dep.s}
        </text>
      </g>
    ))}
  </DiagramCanvas>
);

/**
 * 10. موتور اجرای دکترین به‌عنوان کد (Doctrine-as-Code Runtime Engine)
 */
export const DoctrineFlowDiagram: React.FC = () => (
  <DiagramCanvas height={194} showGrid ariaLabel="جریان موتور اجرای دکترین">
    <text x="340" y="23" textAnchor="middle" fill={PALETTE.inkDark} fontSize="10.4" fontWeight="800" style={RTL_TEXT}>
      معماری موتور دکترین به‌عنوان کد (Doctrine-as-Code): ترجمه، حل تعارض و اثبات صوری زیر ۵۰ms
    </text>

    {[
      { x: 540, title: '۱. زمینه عملیات', sub1: 'بسته COA و وضعیت', sub2: 'از لایه ۱ تا ۶', c: PALETTE.layers.L1.stroke },
      { x: 408, title: '۲. تطبیق قواعد', sub1: 'فراخوانی سیاست‌های', sub2: 'OPA / Rego فعال', c: PALETTE.layers.L5.stroke },
      { x: 276, title: '۳. حل تعارض', sub1: 'ترجیح اصل حقوقی و', sub2: 'ائتلافی بر تاکتیک', c: PALETTE.layers.L3.stroke },
      { x: 144, title: '۴. خطوط قرمز', sub1: 'تناسب، غیرنظامیان،', sub2: 'امضای انسانی، Plan B', c: PALETTE.layers.L2.stroke },
      { x: 16, title: '۵. حکم ممیزی', sub1: 'تأیید دیجیتال فرمان یا', sub2: 'توقف قطعی با شواهد', c: PALETTE.inkDarkCard },
    ].map((n, i) => (
      <g key={n.title}>
        <rect x={n.x} y="36" width="124" height="84" rx="2" fill="#FFFFFF" stroke={n.c} strokeWidth="1.4" />
        <rect x={n.x} y="36" width="124" height="25" rx="1.5" fill={n.c} />
        <text x={n.x + 62} y="52.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
          {n.title}
        </text>
        <text x={n.x + 62} y="80" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
          {n.sub1}
        </text>
        <text x={n.x + 62} y="97" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.5" style={RTL_TEXT}>
          {n.sub2}
        </text>
        {i < 4 && (
          <line x1={n.x} y1="78" x2={n.x - 6} y2="78" stroke={PALETTE.inkDarkBorder} strokeWidth="1.8" markerEnd="url(#sep6-arrow-navy)" />
        )}
      </g>
    ))}

    <line x1="78" y1="120" x2="78" y2="134" stroke={PALETTE.bronzeAccent} strokeWidth="1.6" markerEnd="url(#sep6-arrow-amber)" />
    <rect x="16" y="135" width="648" height="45" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="0.9" />
    <text x="340" y="154" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      هسته اثبات صوری SMT / Z3 + TLA+ (پیش از استقرار هر نسخه قاعده) · امضای ML-DSA · ثبت تغییرناپذیر در دفتر F0
    </text>
    <text x="340" y="170" textAnchor="middle" fill={PALETTE.inkOnDarkMuted} fontSize="8.5" style={RTL_TEXT}>
      تمامی قواعد متضاد پیش از ورود به محیط عملیاتی با برهان ریاضی کشف و رده‌بندی می‌شوند تا بن‌بست تصمیمی در بحران صفر شود
    </text>
  </DiagramCanvas>
);
