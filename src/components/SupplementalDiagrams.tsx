import React from 'react';
import {
  DiagramCanvas,
  LTR_TEXT,
  PALETTE,
  RTL_TEXT,
} from './DiagramPrimitives';

/**
 * 1. خط لوله ۷ مرحله‌ای گردآوری و آماده‌سازی L1 (شکل ۲ سند مرجع)
 */
export const L1CollectionPipelineDiagram: React.FC = () => {
  const stages = [
    { en: 'Ingest', fa: 'دریافت', sub: 'Kafka / Avro', stroke: PALETTE.layers.L1.stroke, fill: PALETTE.layers.L1.fill },
    { en: 'Normalize', fa: 'نرمال‌سازی', sub: 'Flink <100ms', stroke: PALETTE.layers.L4.stroke, fill: PALETTE.layers.L4.fill },
    { en: 'Resolve', fa: 'حل هویت', sub: 'F1 > 94%', stroke: PALETTE.layers.L3.stroke, fill: PALETTE.layers.L3.fill },
    { en: 'Fuse', fa: 'همجوشی', sub: 'Neo4j Bolt', stroke: PALETTE.layers.L7.stroke, fill: PALETTE.layers.L7.fill },
    { en: 'Store', fa: 'ذخیره‌سازی', sub: 'MinIO WORM', stroke: PALETTE.layers.L2.stroke, fill: PALETTE.layers.L2.fill },
    { en: 'Index', fa: 'نمایه‌سازی', sub: 'HNSW + TDA', stroke: PALETTE.layers.L6.stroke, fill: PALETTE.layers.L6.fill },
    { en: 'Serve', fa: 'ارائه API', sub: 'gRPC / GraphQL', stroke: PALETTE.inkDarkCard, fill: PALETTE.panelSubtle },
  ];

  return (
    <DiagramCanvas height={106} showGrid ariaLabel="خط لوله گردآوری L1">
      <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
        خط لوله جریانی ۷ مرحله‌ای گردآوری L1 (Apache Kafka + Flink · توان عملیاتی ۱M msg/s · تأخیر زیر ۱۰۰ میلی‌ثانیه)
      </text>

      {stages.map((s, idx) => {
        const x = 18 + idx * 94;
        return (
          <g key={s.en}>
            <rect x={x} y="34" width="80" height="58" rx="2" fill={s.fill} stroke={s.stroke} strokeWidth="1.3" />
            <rect x={x} y="34" width="80" height="3.5" fill={s.stroke} />
            <text x={x + 40} y="51" textAnchor="middle" fill={s.stroke} fontSize="9.5" fontWeight="800" style={LTR_TEXT}>
              {s.en}
            </text>
            <text x={x + 40} y="66" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.5" fontWeight="700" style={RTL_TEXT}>
              {s.fa}
            </text>
            <line x1={x + 8} y1="73" x2={x + 72} y2="73" stroke={s.stroke} strokeWidth="0.6" strokeOpacity="0.35" />
            <text x={x + 40} y="85" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.1" fontWeight="700" style={LTR_TEXT}>
              {s.sub}
            </text>
            {idx < stages.length - 1 && (
              <g>
                <circle cx={x + 80} cy="62" r="2" fill={s.stroke} />
                <line
                  x1={x + 82}
                  y1="62"
                  x2={x + 91}
                  y2="62"
                  stroke={PALETTE.inkDark}
                  strokeWidth="1.5"
                  markerEnd="url(#sep6-arrow-navy)"
                />
              </g>
            )}
          </g>
        );
      })}
    </DiagramCanvas>
  );
};

/**
 * 2. مؤلفه‌های ده‌گانه بردار حالت–موجودیت (Entity-State Vector — شکل ۳ سند مرجع)
 */
export const EntityStateVectorDiagram: React.FC = () => {
  const fields = [
    { en: 'Identity', fa: 'هویت احتمالی', sym: 'P(id)', c: PALETTE.layers.L1.stroke, bg: PALETTE.layers.L1.fill },
    { en: 'Attributes', fa: 'توزیع صفات', sym: 'N(μ,Σ)', c: PALETTE.layers.L4.stroke, bg: PALETTE.layers.L4.fill },
    { en: 'Relationships', fa: 'یال‌های زمان‌مند', sym: 'G(V,E,t)', c: PALETTE.layers.L3.stroke, bg: PALETTE.layers.L3.fill },
    { en: 'Behavior', fa: 'الگوی رفتاری', sym: 'π(a|s)', c: PALETTE.layers.L2.stroke, bg: PALETTE.layers.L2.fill },
    { en: 'Intent', fa: 'هدف و نیت', sym: 'arg max U', c: PALETTE.layers.L7.stroke, bg: PALETTE.layers.L7.fill },
    { en: 'Exposure', fa: 'مواجهه ۳۰/۹۰/۱۸۰', sym: 'E[t₀..t₁₈₀]', c: PALETTE.layers.L6.stroke, bg: PALETTE.layers.L6.fill },
    { en: 'Uncertainty', fa: 'ماتریس عدم‌قطعیت', sym: 'Σ_cov · CI₉₅', c: PALETTE.layers.L5.stroke, bg: PALETTE.layers.L5.fill },
    { en: 'Evidence', fa: 'زنجیره شواهد خام', sym: 'Merkle SHA-3', c: PALETTE.layers.L6.stroke, bg: PALETTE.panelSubtle },
    { en: 'Timestamp', fa: 'برچسب زمانی معتبر', sym: 'τ ∈ [t₀,tₙ]', c: PALETTE.inkMuted, bg: PALETTE.panelSubtle },
  ];

  return (
    <DiagramCanvas height={224} showGrid ariaLabel="مؤلفه‌های بردار حالت-موجودیت">
      <rect x="14" y="10" width="652" height="204" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.canvasBorder} strokeWidth="1.2" />
      <rect x="14" y="10" width="652" height="24" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="652" y="25.5" textAnchor="start" fill={PALETTE.inkOnDark} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
        Entity-State Vector — بردار حالت–موجودیت احتمالی ۱۰ بعدی (L2 Memory Tensor)
      </text>
      <text x="26" y="25.5" textAnchor="start" fill={PALETTE.darkCopper} fontSize="7.8" fontWeight="700" style={LTR_TEXT}>
        S_i(t) = ⟨v₁ .. v₉, P_adv⟩
      </text>

      {fields.map((f, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 26 + col * 212;
        const y = 44 + row * 39;
        return (
          <g key={f.en}>
            <rect x={x} y={y} width="202" height="31" rx="2" fill={f.bg} stroke={f.c} strokeWidth="1.15" />
            <rect x={x} y={y} width="4" height="31" fill={f.c} />
            <rect x={x + 10} y={y + 6.5} width="66" height="18" rx="1.5" fill={PALETTE.panelBg} stroke={f.c} strokeWidth="0.7" />
            <text x={x + 43} y={y + 18.5} textAnchor="middle" fill={f.c} fontSize="7.2" fontWeight="800" style={LTR_TEXT}>
              {f.sym}
            </text>
            <text x={x + 193} y={y + 14.5} textAnchor="end" fill={f.c} fontSize="8.3" fontWeight="800" style={LTR_TEXT}>
              {f.en}
            </text>
            <text x={x + 193} y={y + 26.5} textAnchor="start" fill={PALETTE.inkDark} fontSize="8" fontWeight="700" style={RTL_TEXT}>
              {f.fa}
            </text>
          </g>
        );
      })}

      {/* 10th Tensor Component: Adversary Eye */}
      <rect x="26" y="164" width="626" height="40" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="1.5" />
      <rect x="26" y="164" width="6" height="40" fill={PALETTE.bronzeAccent} />
      <rect x="40" y="172" width="136" height="24" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkTeal} strokeWidth="0.9" />
      <text x="108" y="187.5" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8" fontWeight="800" style={LTR_TEXT}>
        P_adv(obs | G_t, θ) ∈ [0,1]
      </text>
      <text x="640" y="181" textAnchor="start" fill={PALETTE.darkCopper} fontSize="9.3" fontWeight="800" style={RTL_TEXT}>
        Adversary Eye (مؤلفه دهم — بینش مرتبه دوم از منظر حریف):
      </text>
      <text x="640" y="196.5" textAnchor="start" fill={PALETTE.inkOnDark} fontSize="8.4" style={RTL_TEXT}>
        برآورد لحظه‌ای احتمال رؤیت گره یا تراکنش توسط حسگرهای تحریمی (مبنای تصمیم‌گیری مخفی و M7-C)
      </text>
    </DiagramCanvas>
  );
};

/**
 * 3. مدل‌سازی مرتبه دوم چهار سطحی آینه دشمن (شکل ۴ سند مرجع)
 */
export const AdversaryMirrorFourLevelsDiagram: React.FC = () => (
  <DiagramCanvas height={204} showGrid ariaLabel="آینه دشمن در چهار سطح مرتبه‌ای">
    <rect x="14" y="8" width="652" height="20" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
      ساختار ۴ سطحی «آینه دشمن» و سایبرنتیک مرتبه دوم (M3-E · Recursive Epistemic Stack)
    </text>

    {[
      {
        y: 34,
        tier: 'LVL 1',
        math: 'M₁(A)',
        title: 'سطح ۱ — دشمن چگونه تصمیم می‌گیرد (چرخه تعیین OFAC · نقاط تصمیم · معیارها)',
        sub: 'استنتاج قواعد تصمیم تحریم‌گر از سوابق تاریخی و لوایح کنگره (Inverse RL)',
        bg: PALETTE.layers.L1.stroke,
        subColor: '#D2ECF0',
      },
      {
        y: 76,
        tier: 'LVL 2',
        math: 'M₂(A(S))',
        title: 'سطح ۲ — دشمن از ما چه فکر می‌کند (تصویر حریف از اقتصاد · توان · اتحادها)',
        sub: 'تخمین میزان دیده‌شدن شبکه‌ها، نقاط آسیب‌پذیر ادراکی و نقاط کور اطلاعاتی حریف',
        bg: PALETTE.layers.L6.stroke,
        subColor: '#DAE4F2',
      },
      {
        y: 118,
        tier: 'LVL 3',
        math: 'M₃(A(S(A)))',
        title: 'سطح ۳ — دشمن از مدل ما از او چه فکر می‌کند (غافلگیری متقابل · متاشناخت)',
        sub: 'سایبرنتیک مرتبه دوم (Von Foerster): جلوگیری از افتادن در تله پیش‌بینی‌پذیری',
        bg: PALETTE.layers.L7.stroke,
        subColor: '#E8DDF2',
      },
    ].map((lvl) => (
      <g key={lvl.tier}>
        <rect x="46" y={lvl.y} width="588" height="36" rx="2" fill={lvl.bg} />
        <rect x="52" y={lvl.y + 5} width="76" height="26" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkCopper} strokeWidth="0.8" />
        <text x="90" y={lvl.y + 15.5} textAnchor="middle" fill={PALETTE.darkCopper} fontSize="7.4" fontWeight="800" style={LTR_TEXT}>
          {lvl.tier}
        </text>
        <text x="90" y={lvl.y + 26.5} textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="7.5" fontWeight="700" style={LTR_TEXT}>
          {lvl.math}
        </text>
        <text x="622" y={lvl.y + 15.5} textAnchor="start" fill="#FFFFFF" fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
          {lvl.title}
        </text>
        <text x="622" y={lvl.y + 29} textAnchor="start" fill={lvl.subColor} fontSize="8" style={RTL_TEXT}>
          {lvl.sub}
        </text>
      </g>
    ))}

    {/* Upward & Recursive Feedback Conduits */}
    <path d="M 634 176 L 656 176 L 656 52 L 638 52" fill="none" stroke={PALETTE.bronzeAccent} strokeWidth="1.6" markerEnd="url(#sep6-arrow-amber)" />
    <line x1="656" y1="136" x2="638" y2="136" stroke={PALETTE.bronzeAccent} strokeWidth="1.4" markerEnd="url(#sep6-arrow-amber)" />
    <line x1="656" y1="94" x2="638" y2="94" stroke={PALETTE.bronzeAccent} strokeWidth="1.4" markerEnd="url(#sep6-arrow-amber)" />
    <path d="M 46 136 L 24 136 L 24 176 L 78 176" fill="none" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.6" strokeDasharray="3.5 2.5" markerEnd="url(#sep6-arrow-cobalt)" />

    <rect x="82" y="162" width="516" height="30" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkTeal} strokeWidth="1.2" />
    <text x="340" y="180.5" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
      سطح ۰ — Ground Reality S₀ (وضعیت واقعی میدان مستخرج از بردار حالت–موجودیت L2)
    </text>
  </DiagramCanvas>
);

/**
 * 4. جریان تولید و ارزیابی COA (شکل ۵ سند مرجع)
 */
export const CoaGeneratorFlowDiagram: React.FC = () => (
  <DiagramCanvas height={176} showGrid ariaLabel="جریان تولید گزینه اقدام COA">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      خط لوله سنتز و غربالگری گزینه اقدام (COA Generation Pipeline · L4 Decision Synthesis)
    </text>

    {[
      { y: 36, tag: 'IN-1', title: 'Situation · موقعیت میدانی', stroke: PALETTE.layers.L1.stroke, fill: PALETTE.layers.L1.fill, yLine: 53 },
      { y: 80, tag: 'IN-2', title: 'Objectives · اهداف راهبردی', stroke: PALETTE.layers.L4.stroke, fill: PALETTE.layers.L4.fill, yLine: 97 },
      { y: 124, tag: 'IN-3', title: 'Constraints · محدودیت‌ها و Z3', stroke: PALETTE.layers.L3.stroke, fill: PALETTE.layers.L3.fill, yLine: 141 },
    ].map((inp) => (
      <g key={inp.tag}>
        <rect x="18" y={inp.y} width="168" height="35" rx="2" fill={inp.fill} stroke={inp.stroke} strokeWidth="1.25" />
        <rect x="18" y={inp.y} width="4" height="35" fill={inp.stroke} />
        <text x="176" y={inp.y + 14} textAnchor="end" fill={inp.stroke} fontSize="7.4" fontWeight="800" style={LTR_TEXT}>
          {inp.tag}
        </text>
        <text x="176" y={inp.y + 27} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
          {inp.title}
        </text>
        <circle cx="186" cy={inp.yLine} r="2.2" fill={inp.stroke} />
        <line x1="188" y1={inp.yLine} x2="212" y2={inp.yLine} stroke={PALETTE.inkMuted} strokeWidth="1.5" />
      </g>
    ))}

    {/* Orthogonal Manhattan Trunk Merging Inputs */}
    <line x1="212" y1="53" x2="212" y2="141" stroke={PALETTE.inkDark} strokeWidth="1.7" />
    <line x1="212" y1="97" x2="236" y2="97" stroke={PALETTE.inkDark} strokeWidth="1.9" markerEnd="url(#sep6-arrow-navy)" />

    {/* Center COA Generator Block */}
    <rect x="240" y="48" width="198" height="98" rx="2" fill={PALETTE.layers.L7.fill} stroke={PALETTE.layers.L7.stroke} strokeWidth="1.5" />
    <rect x="240" y="48" width="198" height="22" fill={PALETTE.layers.L7.stroke} />
    <text x="339" y="62.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.6" fontWeight="800" style={LTR_TEXT}>
      COA Generator (M4-A)
    </text>
    <text x="339" y="86" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="800" style={LTR_TEXT}>
      LLM + KG Grounding + HTN
    </text>
    <text x="339" y="102" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8" style={LTR_TEXT}>
      Decompose · Retrieve · Synthesize
    </text>
    <rect x="254" y="114" width="170" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="339" y="128.5" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="7.8" fontWeight="700" style={RTL_TEXT}>
      دروازه پیش‌ممیزی صوری Z3 Doctrine
    </text>

    <circle cx="438" cy="97" r="2.5" fill={PALETTE.layers.L7.stroke} />
    <line x1="440" y1="97" x2="482" y2="97" stroke={PALETTE.layers.L2.stroke} strokeWidth="2" markerEnd="url(#sep6-arrow-crimson)" />
    <text x="461" y="89" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.2" fontWeight="700" style={LTR_TEXT}>
      n ≥ 10
    </text>

    {/* Output MCDM Ranker */}
    <rect x="486" y="44" width="176" height="106" rx="2" fill={PALETTE.layers.L2.fill} stroke={PALETTE.layers.L2.stroke} strokeWidth="1.5" />
    <rect x="486" y="44" width="176" height="22" fill={PALETTE.layers.L2.stroke} />
    <text x="574" y="58.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      ۶ فیلتر غربالگری MCDM
    </text>
    <text x="574" y="84" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="800" style={LTR_TEXT}>
      TOPSIS / PROMETHEE-II
    </text>
    <text x="574" y="102" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>
      رتبه‌بندی ۱۰+ گزینه + شاخص DSI
    </text>
    <rect x="500" y="116" width="148" height="22" rx="1.5" fill={PALETTE.panelBg} stroke={PALETTE.layers.L2.stroke} strokeWidth="0.9" />
    <text x="574" y="130.5" textAnchor="middle" fill={PALETTE.layers.L2.stroke} fontSize="8" fontWeight="800" style={RTL_TEXT}>
      بازه اطمینان هم‌نهشت ۹۵٪
    </text>
  </DiagramCanvas>
);

/**
 * 5. ماتریس سناریوسازی مولد چهارربعی L5 (شکل ۶ سند مرجع)
 */
export const ScenarioQuadrantMatrixDiagram: React.FC = () => (
  <DiagramCanvas height={200} showGrid ariaLabel="ماتریس ۴ سناریو در تقاطع عدم قطعیت بحرانی">
    <rect x="14" y="7" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="20" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      ماتریس ۴ سناریوی مولد در تقاطع محورهای عدم‌قطعیت بحرانی (فشار تحریمی × انسجام ائتلاف)
    </text>

    {/* Coordinate Axes with Precision Arrowheads */}
    <line x1="354" y1="176" x2="354" y2="33" stroke={PALETTE.inkDark} strokeWidth="1.4" markerEnd="url(#sep6-arrow-navy)" />
    <line x1="76" y1="104" x2="634" y2="104" stroke={PALETTE.inkDark} strokeWidth="1.4" markerEnd="url(#sep6-arrow-navy)" />
    <circle cx="354" cy="104" r="3" fill={PALETTE.bronzeAccent} />

    {[
      {
        x: 86,
        y: 38,
        code: 'Q-I',
        title: 'سناریو A: فشار کم · اتحاد پایدار',
        desc: 'گشایش کنترل‌شده، تحکیم کریدورهای دوجانبه و کاهش اصطکاک',
        fill: PALETTE.layers.L1.fill,
        stroke: PALETTE.layers.L1.stroke,
      },
      {
        x: 368,
        y: 38,
        code: 'Q-II',
        title: 'سناریو B: فشار زیاد · اتحاد پایدار',
        desc: 'تشدید تعیین‌های ثانویه و اتکا به سپر ائتلافی و تهاتر منطقه‌ای',
        fill: PALETTE.layers.L2.fill,
        stroke: PALETTE.layers.L2.stroke,
      },
      {
        x: 86,
        y: 112,
        code: 'Q-III',
        title: 'سناریو C: فشار کم · اتحاد شکننده',
        desc: 'افراط‌درانطباق شرکای ثالث علیرغم ثبات نسبی قواعد رسمی',
        fill: PALETTE.layers.L3.fill,
        stroke: PALETTE.layers.L3.stroke,
      },
      {
        x: 368,
        y: 112,
        code: 'Q-IV',
        title: 'سناریو D: فشار زیاد · اتحاد شکننده',
        desc: 'وضعیت بحرانی بدترین حالت · فعال‌سازی Info-Gap و پسنگر تاب‌آوری',
        fill: PALETTE.layers.L7.fill,
        stroke: PALETTE.layers.L7.stroke,
      },
    ].map((q) => (
      <g key={q.code}>
        <rect x={q.x} y={q.y} width="256" height="58" rx="2" fill={q.fill} stroke={q.stroke} strokeWidth="1.2" />
        <rect x={q.x} y={q.y} width="4" height="58" fill={q.stroke} />
        <rect x={q.x + 10} y={q.y + 8} width="32" height="16" rx="1.5" fill={q.stroke} />
        <text x={q.x + 26} y={q.y + 19} textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="800" style={LTR_TEXT}>
          {q.code}
        </text>
        <text x={q.x + 246} y={q.y + 21} textAnchor="start" fill={q.stroke} fontSize="9.3" fontWeight="800" style={RTL_TEXT}>
          {q.title}
        </text>
        <text x={q.x + 246} y={q.y + 42} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.1" style={RTL_TEXT}>
          {q.desc}
        </text>
      </g>
    ))}

    <text x="38" y="106" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.9" fontWeight="800" transform="rotate(-90 38 106)" style={RTL_TEXT}>
      محور انسجام ائتلاف ↑
    </text>
    <text x="354" y="189" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.9" fontWeight="800" style={RTL_TEXT}>
      محور شدت فشار تحریمی (کم ← زیاد)
    </text>
  </DiagramCanvas>
);

/**
 * 6. حلقه دوقلوی دیجیتال و بازخورد واقعیت L6 (شکل ۷ سند مرجع)
 */
export const DigitalTwinFeedbackDiagram: React.FC = () => (
  <DiagramCanvas height={184} showGrid ariaLabel="حلقه دوقلوی دیجیتال و بازخورد واقعیت">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      حلقه کنترل بسته دوقلوی دیجیتال اقتصاد (M6-A): تغذیه حسگر، مقایسه‌گر خطا (Σ) و کالیبراسیون مستمر
    </text>

    {/* Plant: Real Economy */}
    <rect x="24" y="38" width="148" height="68" rx="2" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="1.4" />
    <rect x="24" y="38" width="148" height="4" fill={PALETTE.layers.L1.stroke} />
    <text x="98" y="58" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="10.2" fontWeight="800" style={LTR_TEXT}>
      Real Economy
    </text>
    <text x="98" y="75" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      اقتصاد واقعی میدان
    </text>
    <text x="98" y="93" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.9" style={RTL_TEXT}>
      جریان‌های زنده L1 و L2
    </text>

    {/* Sensor Feed into Summing Node */}
    <line x1="172" y1="72" x2="210" y2="72" stroke={PALETTE.layers.L6.stroke} strokeWidth="1.8" markerEnd="url(#sep6-arrow-cyan)" />
    <text x="191" y="63" textAnchor="middle" fill={PALETTE.layers.L6.stroke} fontSize="7.8" fontWeight="700" style={LTR_TEXT}>
      y(t)
    </text>

    {/* Summing Error Comparator Junction */}
    <circle cx="226" cy="72" r="13" fill={PALETTE.inkDarkCard} stroke={PALETTE.bronzeAccent} strokeWidth="1.5" />
    <text x="226" y="76" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="11" fontWeight="800" style={LTR_TEXT}>
      Σ
    </text>
    <text x="210" y="83" textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.5" fontWeight="800">+</text>
    <text x="234" y="93" textAnchor="middle" fill={PALETTE.bronzeAccent} fontSize="9.5" fontWeight="800">−</text>

    {/* Error signal to Twin State */}
    <line x1="239" y1="72" x2="274" y2="72" stroke={PALETTE.inkDark} strokeWidth="1.8" markerEnd="url(#sep6-arrow-navy)" />
    <text x="256" y="63" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.6" fontWeight="700" style={LTR_TEXT}>
      e(t)
    </text>

    {/* Twin State Engine */}
    <rect x="278" y="38" width="158" height="68" rx="2" fill={PALETTE.layers.L4.fill} stroke={PALETTE.layers.L4.stroke} strokeWidth="1.4" />
    <rect x="278" y="38" width="158" height="4" fill={PALETTE.layers.L4.stroke} />
    <text x="357" y="58" textAnchor="middle" fill={PALETTE.layers.L4.stroke} fontSize="10.2" fontWeight="800" style={LTR_TEXT}>
      Twin State Engine
    </text>
    <text x="357" y="75" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      وضعیت همگراشده دوقلو
    </text>
    <text x="357" y="93" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.9" style={LTR_TEXT}>
      ABM · SD · GNN · Mean-Field HJB
    </text>

    <line x1="436" y1="72" x2="478" y2="72" stroke={PALETTE.layers.L6.stroke} strokeWidth="1.8" markerEnd="url(#sep6-arrow-cyan)" />
    <text x="457" y="63" textAnchor="middle" fill={PALETTE.layers.L6.stroke} fontSize="7.8" fontWeight="700" style={LTR_TEXT}>
      ŷ(t)
    </text>

    {/* Intervention Block */}
    <rect x="482" y="38" width="174" height="68" rx="2" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="1.4" />
    <rect x="482" y="38" width="174" height="4" fill={PALETTE.layers.L3.stroke} />
    <text x="569" y="58" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="10.2" fontWeight="800" style={LTR_TEXT}>
      Intervention &amp; COA
    </text>
    <text x="569" y="75" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
      آزمون مداخله (تحریم/اقدام)
    </text>
    <text x="569" y="93" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="7.9" style={RTL_TEXT}>
      پیش‌بینی اثر قبل از اجرا
    </text>

    {/* Feedback Bus to Error Comparator and Control Action u*(t) to Real Economy */}
    <path d="M 569 106 L 569 152 L 226 152 L 226 88" fill="none" stroke={PALETTE.bronzeAccent} strokeWidth="1.7" strokeDasharray="4.5 2.5" markerEnd="url(#sep6-arrow-amber)" />
    <path d="M 226 152 L 98 152 L 98 110" fill="none" stroke={PALETTE.layers.L1.stroke} strokeWidth="1.7" markerEnd="url(#sep6-arrow-cobalt)" />
    <circle cx="226" cy="152" r="2.6" fill={PALETTE.bronzeAccent} />

    <rect x="276" y="138" width="252" height="28" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkTeal} strokeWidth="0.9" />
    <text x="402" y="150.5" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
      حلقه کالیبراسیون واقعیت: e = |y − ŷ| (MAPE &lt; ۲۰٪)
    </text>
    <text x="402" y="162" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="7.1" fontWeight="700" style={LTR_TEXT}>
      u*(t) Optimal Policy → Real Economy Plant
    </text>
  </DiagramCanvas>
);

/**
 * 7. وب کشتار سه‌گانه و همجوشی آثار ترکیبی L7 (شکل ۹ سند مرجع)
 */
export const TriKillWebFusionDiagram: React.FC = () => (
  <DiagramCanvas height={198} showGrid ariaLabel="وب کشتار سه‌گانه کفیل-KAFIL">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      معماری وب کشتار سه‌گانه (Tri-Domain Kill Web): همجوشی سایبری، اقتصادی و شناختی
    </text>

    {[
      { y: 36, tag: 'CYBER', t: 'Cyber Kill Chain', sub: 'شناسایی ← نفوذ ← اختلال دفاعی', c: PALETTE.layers.L6.stroke, bg: PALETTE.layers.L6.fill, yMid: 57 },
      { y: 86, tag: 'ECON', t: 'Economic Kill Chain', sub: 'شکاف ← گلوگاه ← انسداد ریل جایگزین', c: PALETTE.layers.L4.stroke, bg: PALETTE.layers.L4.fill, yMid: 107 },
      { y: 136, tag: 'COGN', t: 'Cognitive Kill Chain', sub: 'جلب توجه ← بازآفرینی روایت ← تغییر ادراک', c: PALETTE.layers.L2.stroke, bg: PALETTE.layers.L2.fill, yMid: 157 },
    ].map((k) => (
      <g key={k.t}>
        <rect x="20" y={k.y} width="220" height="42" rx="2" fill={k.bg} stroke={k.c} strokeWidth="1.3" />
        <rect x="20" y={k.y} width="4" height="42" fill={k.c} />
        <rect x="28" y={k.y + 11} width="38" height="20" rx="1.5" fill={k.c} />
        <text x="47" y={k.y + 24} textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="800" style={LTR_TEXT}>
          {k.tag}
        </text>
        <text x="230" y={k.y + 17} textAnchor="end" fill={k.c} fontSize="9.1" fontWeight="800" style={LTR_TEXT}>
          {k.t}
        </text>
        <text x="230" y={k.y + 33} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.1" fontWeight="600" style={RTL_TEXT}>
          {k.sub}
        </text>
        <circle cx="240" cy={k.yMid} r="2.2" fill={k.c} />
        <line x1="242" y1={k.yMid} x2="278" y2={k.yMid} stroke={k.c} strokeWidth="1.6" />
      </g>
    ))}

    {/* Orthogonal Manhattan Merge Trunk */}
    <line x1="278" y1="57" x2="278" y2="157" stroke={PALETTE.inkDark} strokeWidth="1.8" />
    <circle cx="278" cy="107" r="2.8" fill={PALETTE.bronzeAccent} />
    <line x1="278" y1="107" x2="314" y2="107" stroke={PALETTE.inkDark} strokeWidth="2" markerEnd="url(#sep6-arrow-navy)" />

    <rect x="318" y="58" width="160" height="98" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.darkTeal} strokeWidth="1.4" />
    <rect x="318" y="58" width="160" height="4" fill={PALETTE.darkCopper} />
    <text x="398" y="88" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="10.4" fontWeight="800" style={LTR_TEXT}>
      SANCTUM FUSION
    </text>
    <text x="398" y="108" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9" fontWeight="700" style={RTL_TEXT}>
      همجوشی سه‌گانه در L7
    </text>
    <line x1="336" y1="120" x2="460" y2="120" stroke={PALETTE.inkDarkBorder} strokeWidth="0.9" />
    <text x="398" y="137" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>
      تطبیق هم‌زمان دکترین Z3
    </text>

    <circle cx="478" cy="107" r="2.5" fill={PALETTE.bronzeAccent} />
    <line x1="480" y1="107" x2="516" y2="107" stroke={PALETTE.bronzeAccent} strokeWidth="2" markerEnd="url(#sep6-arrow-amber)" />

    <rect x="520" y="62" width="142" height="90" rx="2" fill={PALETTE.layers.L3.fill} stroke={PALETTE.layers.L3.stroke} strokeWidth="1.5" />
    <rect x="520" y="62" width="142" height="4" fill={PALETTE.layers.L3.stroke} />
    <text x="591" y="92" textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="10.4" fontWeight="800" style={LTR_TEXT}>
      EFFECTS
    </text>
    <text x="591" y="112" textAnchor="middle" fill={PALETTE.inkDark} fontSize="9" fontWeight="800" style={RTL_TEXT}>
      اثرات هم‌افزای ترکیبی
    </text>
    <text x="591" y="132" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>
      توزیع در ۱۴ سلول (C1–C14)
    </text>
  </DiagramCanvas>
);

/**
 * 8. نردبان تشدید هفت‌سطحی (شکل ۱۰ سند مرجع)
 */
export const EscalationLadderDiagram: React.FC = () => {
  const rungs = [
    { num: '۱', label: 'هشدار', sub: 'پایش سیگنال', fill: '#EEF6F7', stroke: '#0E5E6F', ink: '#0E5E6F', h: 48 },
    { num: '۲', label: 'فردی', sub: 'هدفمند', fill: '#EDF8F3', stroke: '#136F52', ink: '#136F52', h: 64 },
    { num: '۳', label: 'بخشی', sub: 'صنعت خاص', fill: '#F3F0E9', stroke: '#6E5A28', ink: '#57461C', h: 80 },
    { num: '۴', label: 'جامع', sub: 'شبکه مالی', fill: '#FDF4EF', stroke: '#A6431A', ink: '#823110', h: 96 },
    { num: '۵', label: 'ثانویه', sub: 'کشور ثالث', fill: '#FDF1F3', stroke: '#8E243B', ink: '#741A2E', h: 112 },
    { num: '۶', label: 'جنگ اقتصادی', sub: 'انسداد کامل', fill: '#8E243B', stroke: '#5E1324', ink: '#FFFFFF', h: 128 },
    { num: '۷', label: 'فشار ترکیبی', sub: 'سایبری+مالی', fill: '#141821', stroke: '#A6431A', ink: '#F6F3EC', h: 142 },
  ];

  return (
    <DiagramCanvas height={200} showGrid ariaLabel="نردبان تشدید هفت سطحی">
      <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
        نردبان تشدید هفت‌سطحی در مدیریت بحران و دکترین اجرایی (M7-H · Escalation Control Ladder)
      </text>

      {/* Z3 Doctrine Red-Line Threshold (placed behind taller rungs so text stays clean) */}
      <line x1="18" y1="80" x2="660" y2="80" stroke={PALETTE.layers.L2.stroke} strokeWidth="1.5" strokeDasharray="5 3" />
      <rect x="24" y="59" width="212" height="17" rx="1.5" fill={PALETTE.inkDarkCard} stroke={PALETTE.layers.L2.stroke} strokeWidth="0.9" />
      <text x="130" y="70.5" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="7.8" fontWeight="800" style={RTL_TEXT}>
        آستانه قید صوری دکترین Z3 (نیاز به امضای فرمانده)
      </text>

      {rungs.map((r, i) => {
        const x = 22 + i * 92;
        const y = 176 - r.h;
        return (
          <g key={r.num}>
            <rect x={x} y={y} width="82" height={r.h} rx="2" fill={r.fill} stroke={r.stroke} strokeWidth="1.35" />
            <rect x={x} y={y} width="82" height="3.5" fill={r.stroke} />
            <text x={x + 41} y={y + 19} textAnchor="middle" fill={r.ink} fontSize="10.8" fontWeight="800" style={RTL_TEXT}>
              سطح {r.num}
            </text>
            <text x={x + 41} y={y + 34} textAnchor="middle" fill={r.ink} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
              {r.label}
            </text>
            {r.h >= 64 && (
              <text x={x + 41} y={166} textAnchor="middle" fill={r.ink} fontSize="8" opacity="0.92" style={RTL_TEXT}>
                {r.sub}
              </text>
            )}
          </g>
        );
      })}

      <text x="340" y="191.5" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.5" fontWeight="700" style={RTL_TEXT}>
        جهت افزایش شدت تشدید و آستانه‌های کنترل خط قرمز دکترین (از سطح ۱ تا سطح ۷) ←
      </text>
    </DiagramCanvas>
  );
};
