import React from 'react';
import {
  COMPETITOR_BENCHMARK,
  MCDM_FILTERS,
  REQUIREMENT_CATEGORIES,
  ROADMAP_PHASES,
  SLA_METRICS,
  toPersianDigits,
} from '../engine/architecture';
import {
  PHASE_FINANCIAL_BURN,
  computeFinancialSummary,
} from '../engine/proposalData';
import {
  DiagramCanvas,
  LTR_TEXT,
  PALETTE,
  RTL_TEXT,
} from './DiagramPrimitives';

const formatSlaTargetClean = (raw: string): string => {
  if (raw.includes('99.9')) return 'بیش از ۹۹.۹٪';
  if (raw.includes('100ms')) return 'زیر ۱۰۰ میلی‌ثانیه';
  if (raw.includes('90s')) return 'زیر ۹۰ ثانیه';
  if (raw.includes('1s')) return 'زیر ۱ ثانیه';
  if (raw.includes('5m')) return 'زیر ۵ دقیقه';
  if (raw.includes('20%')) return 'MAPE زیر ۲۰٪';
  return raw;
};

const formatCommaPersian = (n: number): string =>
  toPersianDigits(n.toLocaleString('en-US'));

/**
 * 1. نمودار راداری مقایسه قابلیت‌های کفیل-KAFIL با سامانه‌های تراز اول بین‌المللی (۷ لایه)
 */
export const CompetitiveGapRadarDiagram: React.FC = () => {
  const cx = 152;
  const cy = 142;
  const maxR = 70;
  const axes = [
    { label: 'گردآوری L1', key: 'l1' as const },
    { label: 'همجوشی L2', key: 'l2' as const },
    { label: 'دانش علّی L3', key: 'l3' as const },
    { label: 'تصمیم L4', key: 'l4' as const },
    { label: 'سناریو L5', key: 'l5' as const },
    { label: 'دوقلوی L6', key: 'l6' as const },
    { label: 'فرماندهی L7', key: 'l7' as const },
  ];

  const pt = (axisIdx: number, val: number) => {
    const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / axes.length;
    const r = (val / 100) * maxR;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };

  const polyPoints = (item: (typeof COMPETITOR_BENCHMARK)[number]) =>
    axes.map((ax, i) => pt(i, item[ax.key]).map((v) => v.toFixed(1)).join(',')).join(' ');

  const kafil = COMPETITOR_BENCHMARK[0];
  const palantir = COMPETITOR_BENCHMARK[1];
  const anduril = COMPETITOR_BENCHMARK[5];

  return (
    <DiagramCanvas height={278} showGrid ariaLabel="نمودار راداری شکاف پارادایمی در مقایسه با رقبا">
      <rect x="14" y="12" width="278" height="254" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
      <rect x="14" y="12" width="278" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="153" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
        پروفیل راداری پوشش هفت لایه
      </text>

      {[25, 50, 75, 100].map((ring) => (
        <g key={ring}>
          <polygon
            points={axes.map((_, i) => pt(i, ring).map((v) => v.toFixed(1)).join(',')).join(' ')}
            fill="none"
            stroke={ring === 100 ? PALETTE.canvasBorder : PALETTE.panelBorder}
            strokeWidth={ring === 100 ? '1.1' : '0.85'}
            strokeDasharray={ring === 100 ? undefined : '2.5 2.5'}
          />
          <text
            x={cx + 3}
            y={cy - (ring / 100) * maxR + 8}
            textAnchor="start"
            fill={PALETTE.inkLight}
            fontSize="6.7"
            fontWeight="700"
            style={LTR_TEXT}
          >
            {ring}
          </text>
        </g>
      ))}

      {axes.map((ax, i) => {
        const [x2, y2] = pt(i, 100);
        const [lx, ly] = pt(i, 128);
        return (
          <g key={ax.key}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={PALETTE.canvasBorder} strokeWidth="0.9" />
            <text x={lx} y={ly + 3} textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>
              {ax.label}
            </text>
          </g>
        );
      })}

      <polygon points={polyPoints(palantir)} fill={PALETTE.bronzeAccent} fillOpacity="0.16" stroke={PALETTE.bronzeAccent} strokeWidth="1.6" strokeDasharray="4 2" />
      <polygon points={polyPoints(anduril)} fill={PALETTE.inkMuted} fillOpacity="0.15" stroke={PALETTE.inkMuted} strokeWidth="1.4" strokeDasharray="2.5 2" />
      <polygon points={polyPoints(kafil)} fill={PALETTE.layers.L1.stroke} fillOpacity="0.22" stroke={PALETTE.layers.L1.stroke} strokeWidth="2.3" />

      <g>
        <rect x="273" y="248" width="9" height="7" rx="1.5" fill={PALETTE.layers.L1.stroke} />
        <text x="268" y="255" textAnchor="start" fill={PALETTE.inkDark} fontSize="8.3" fontWeight="800" style={RTL_TEXT}>کفیل (KAFIL)</text>

        <rect x="196" y="248" width="9" height="7" rx="1.5" fill={PALETTE.bronzeAccent} />
        <text x="191" y="255" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>پالانتیر (داده)</text>

        <rect x="108" y="248" width="9" height="7" rx="1.5" fill={PALETTE.inkMuted} />
        <text x="103" y="255" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>آندوریل (نظامی)</text>
      </g>

      {/* Matrix Heatmap Plate */}
      <rect x="302" y="12" width="364" height="254" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
      <rect x="302" y="12" width="364" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="484" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
        ماتریس حرارتی پوشش ۷ لایه در سامانه‌های مرجع جهان
      </text>

      {['L7', 'L6', 'L5', 'L4', 'L3', 'L2', 'L1'].map((code, idx) => (
        <text key={code} x={327 + idx * 31} y="53" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.8" fontWeight="800" style={LTR_TEXT}>
          {code}
        </text>
      ))}
      <text x="654" y="53" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.8" fontWeight="800" style={RTL_TEXT}>سامانه</text>
      <line x1="310" y1="59" x2="656" y2="59" stroke={PALETTE.panelBorder} strokeWidth="0.9" />

      {COMPETITOR_BENCHMARK.map((comp, rIdx) => {
        const y = 66 + rIdx * 31;
        const vals = [comp.l7, comp.l6, comp.l5, comp.l4, comp.l3, comp.l2, comp.l1];
        const isKafil = rIdx === 0;
        return (
          <g key={comp.system}>
            {isKafil && (
              <rect
                x="308"
                y={y - 3}
                width="352"
                height="26"
                rx="1.5"
                fill={PALETTE.layers.L1.fill}
                stroke={PALETTE.layers.L1.stroke}
                strokeWidth="0.9"
              />
            )}
            <text
              x="654"
              y={y + 13.5}
              textAnchor="start"
              fill={isKafil ? PALETTE.layers.L1.stroke : PALETTE.inkDark}
              fontSize="8.7"
              fontWeight={isKafil ? '800' : '600'}
              style={RTL_TEXT}
            >
              {comp.system.split(' ')[0]}
            </text>
            {vals.map((v, cIdx) => {
              const fill = v >= 85 ? PALETTE.layers.L1.stroke : v >= 45 ? '#3E8A98' : v >= 20 ? PALETTE.panelBorder : PALETTE.panelSubtle;
              const tx = v >= 45 ? '#FFFFFF' : PALETTE.inkDark;
              return (
                <g key={cIdx}>
                  <rect x={313 + cIdx * 31} y={y} width="27" height="20" rx="1.5" fill={fill} />
                  <text x={326.5 + cIdx * 31} y={y + 13.5} textAnchor="middle" fill={tx} fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
                    {toPersianDigits(v)}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </DiagramCanvas>
  );
};

/**
 * 2. نمودار توزیع وزن‌های ۶ فیلتر MCDM و فرمول‌بندی گرافیکی شاخص برتری تصمیم (DSI)
 */
export const DecisionMCDMChartDiagram: React.FC = () => (
  <DiagramCanvas height={220} showGrid ariaLabel="نمودار وزن‌دهی ۶ فیلتر MCDM و شاخص DSI">
    <rect x="304" y="12" width="362" height="196" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
    <rect x="304" y="12" width="362" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="485" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
      توزیع وزن تطبیقی شش فیلتر غربالگری تصمیم (MCDM)
    </text>

    {[0, 0.15, 0.30].map((tick) => {
      const tx = 468 - Math.round(tick * 440);
      return (
        <g key={tick}>
          <line x1={tx} y1="42" x2={tx} y2="188" stroke={PALETTE.canvasGrid} strokeWidth="0.9" strokeDasharray="2 2" />
          <text x={tx} y="200" textAnchor="middle" fill={PALETTE.inkLight} fontSize="8.3" style={RTL_TEXT}>
            {toPersianDigits(Math.round(tick * 100))}٪
          </text>
        </g>
      );
    })}

    {MCDM_FILTERS.map((f, idx) => {
      const y = 48 + idx * 23.5;
      const barW = Math.round(f.defaultWeight * 440);
      return (
        <g key={f.id}>
          <text x="656" y={y + 13} textAnchor="start" fill={PALETTE.inkDark} fontSize="9" fontWeight="700" style={RTL_TEXT}>
            {f.id} · {f.nameFa}
          </text>
          <rect x="336" y={y + 2.5} width="132" height="14" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} strokeWidth="0.5" />
          <rect
            x={336 + (132 - barW)}
            y={y + 2.5}
            width={barW}
            height="14"
            rx="1.5"
            fill={f.direction === 'minimize' ? PALETTE.layers.L3.stroke : PALETTE.layers.L4.stroke}
          />
          <text x="319" y={y + 13} textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
            {toPersianDigits(Math.round(f.defaultWeight * 100))}٪
          </text>
        </g>
      );
    })}

    <rect x="14" y="12" width="278" height="196" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <rect x="14" y="12" width="278" height="4" fill={PALETTE.darkCopper} />
    <text x="153" y="34" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="10" fontWeight="800" style={RTL_TEXT}>
      فرمول‌بندی مهندسی شاخص برتری تصمیم (DSI)
    </text>

    <rect x="26" y="48" width="254" height="58" rx="2" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkMint} strokeWidth="1.2" />
    <rect x="26" y="48" width="4" height="58" fill={PALETTE.darkMint} />
    <text x="153" y="68" textAnchor="middle" fill={PALETTE.darkMint} fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
      صورت کسر (تشدیدکننده‌های برتری چرخه)
    </text>
    <text x="153" y="88" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.3" fontWeight="700" style={RTL_TEXT}>
      سرعت چرخه (v) × دقت پیش‌بینی (A) × نرخ تطبیق (C)
    </text>

    <line x1="34" y1="118" x2="272" y2="118" stroke={PALETTE.darkCopper} strokeWidth="2.2" />

    <rect x="26" y="130" width="254" height="58" rx="2" fill={PALETTE.inkDarkSubtle} stroke={PALETTE.darkCopper} strokeWidth="1.2" />
    <rect x="26" y="130" width="4" height="58" fill={PALETTE.darkCopper} />
    <text x="153" y="150" textAnchor="middle" fill={PALETTE.darkCopper} fontSize="9.1" fontWeight="800" style={RTL_TEXT}>
      مخرج کسر (میراکننده‌های تصمیم)
    </text>
    <text x="153" y="170" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.3" fontWeight="700" style={RTL_TEXT}>
      اصطکاک سازمانی (F) × پراکندگی عدم‌قطعیت (σ)
    </text>
  </DiagramCanvas>
);

/**
 * 3. نمودار مخروط سناریوها و منحنی استحکام DMDU / Info-Gap (لایه L5)
 */
export const DmduRobustnessConeDiagram: React.FC = () => (
  <DiagramCanvas height={232} showGrid ariaLabel="مخروط سناریوسازی و منحنی استحکام عدم‌قطعیت عمیق">
    <rect x="14" y="12" width="322" height="208" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
    <rect x="14" y="12" width="322" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="175" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
      مخروط سناریوسازی مولد و پسنگر (لایه L5)
    </text>

    <g>
      <line x1="316" y1="49" x2="302" y2="49" stroke={PALETTE.layers.L4.stroke} strokeWidth="2.4" />
      <text x="298" y="52.5" textAnchor="start" fill={PALETTE.layers.L4.stroke} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>پسنگر مطلوب</text>

      <line x1="224" y1="49" x2="210" y2="49" stroke={PALETTE.layers.L1.stroke} strokeWidth="2.2" strokeDasharray="3 2" />
      <text x="206" y="52.5" textAnchor="start" fill={PALETTE.layers.L1.stroke} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>تداوم فشار</text>

      <line x1="130" y1="49" x2="116" y2="49" stroke={PALETTE.layers.L2.stroke} strokeWidth="2.4" />
      <text x="112" y="52.5" textAnchor="start" fill={PALETTE.layers.L2.stroke} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>شوک حدی</text>
    </g>

    {[82, 110, 138, 166].map((gy) => (
      <line key={gy} x1="48" y1={gy} x2="314" y2={gy} stroke={PALETTE.canvasGrid} strokeWidth="0.7" strokeDasharray="2 2" />
    ))}
    <line x1="48" y1="180" x2="316" y2="180" stroke={PALETTE.canvasBorder} strokeWidth="1.2" />
    <line x1="48" y1="68" x2="48" y2="180" stroke={PALETTE.canvasBorder} strokeWidth="1.2" />

    <polygon points="52,126 306,72 306,174" fill={PALETTE.layers.L1.stroke} fillOpacity="0.1" />
    <path d="M 52 126 Q 170 100 306 76" fill="none" stroke={PALETTE.layers.L4.stroke} strokeWidth="2.3" />
    <path d="M 52 126 Q 175 123 306 118" fill="none" stroke={PALETTE.layers.L1.stroke} strokeWidth="2.1" strokeDasharray="5 3" />
    <path d="M 52 126 Q 175 148 306 164" fill="none" stroke={PALETTE.layers.L2.stroke} strokeWidth="2.3" />

    <circle cx="52" cy="126" r="4" fill={PALETTE.inkDark} />
    <circle cx="306" cy="76" r="3.4" fill={PALETTE.layers.L4.stroke} />
    <circle cx="306" cy="118" r="3.4" fill={PALETTE.layers.L1.stroke} />
    <circle cx="306" cy="164" r="3.4" fill={PALETTE.layers.L2.stroke} />

    <text x="43" y="129" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>اکنون</text>
    <text x="43" y="79" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>اوج</text>
    <text x="43" y="170" textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>کف</text>
    <text x="182" y="203" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
      افق زمانی پیش‌بینی (۳ ماهه تا ۳ ساله)
    </text>

    {/* Right Info-Gap Robustness Plate */}
    <rect x="348" y="12" width="318" height="208" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <rect x="348" y="12" width="318" height="4" fill={PALETTE.darkTeal} />
    <text x="507" y="34" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
      منحنی تاب‌آوری شکاف اطلاعات (Info-Gap α̂)
    </text>

    <g>
      <line x1="648" y1="50" x2="634" y2="50" stroke={PALETTE.darkTeal} strokeWidth="2.4" />
      <text x="630" y="53" textAnchor="start" fill={PALETTE.darkTeal} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>طرح مقاوم کفیل</text>

      <line x1="538" y1="50" x2="524" y2="50" stroke={PALETTE.darkCrimson} strokeWidth="2.2" strokeDasharray="3 2" />
      <text x="520" y="53" textAnchor="start" fill={PALETTE.darkCrimson} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>طرح شکننده</text>

      <line x1="444" y1="50" x2="430" y2="50" stroke={PALETTE.darkCopper} strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="426" y="53" textAnchor="start" fill={PALETTE.darkCopper} fontSize="8.3" fontWeight="700" style={RTL_TEXT}>خط کف r_c</text>
    </g>

    <line x1="386" y1="180" x2="646" y2="180" stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <line x1="386" y1="70" x2="386" y2="180" stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />

    <line x1="386" y1="150" x2="646" y2="150" stroke={PALETTE.darkCopper} strokeWidth="1.4" strokeDasharray="4 2" />
    <text x="642" y="144" textAnchor="start" fill={PALETTE.darkCopper} fontSize="8.1" fontWeight="700" style={RTL_TEXT}>
      کف عملکرد قابل قبول (r_c = ۰.۶۵)
    </text>

    <path d="M 390 82 Q 494 89 636 132" fill="none" stroke={PALETTE.darkTeal} strokeWidth="2.5" />
    <path d="M 390 76 Q 454 84 502 174" fill="none" stroke={PALETTE.darkCrimson} strokeWidth="2.2" strokeDasharray="4 3" />

    {/* Vertical Drop Lines for alpha-hat delta */}
    <line x1="487" y1="150" x2="487" y2="180" stroke={PALETTE.darkCrimson} strokeWidth="1.1" strokeDasharray="2 2" />
    <line x1="626" y1="129" x2="626" y2="180" stroke={PALETTE.darkTeal} strokeWidth="1.1" strokeDasharray="2 2" />
    <line x1="489" y1="175" x2="624" y2="175" stroke={PALETTE.darkMint} strokeWidth="1.4" />
    <text x="556" y="171.5" textAnchor="middle" fill={PALETTE.darkMint} fontSize="7.4" fontWeight="800" style={LTR_TEXT}>
      +Δα̂ (تاب‌آوری)
    </text>

    <circle cx="487" cy="150" r="3.6" fill={PALETTE.darkCrimson} />
    <text x="487" y="137" textAnchor="middle" fill={PALETTE.darkCrimson} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>α̂_fragile</text>

    <circle cx="626" cy="129" r="3.8" fill={PALETTE.darkTeal} />
    <text x="580" y="94" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>بیشینه α̂ (کفیل)</text>

    <text x="381" y="86" textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>۱۰۰٪</text>
    <text x="381" y="153" textAnchor="start" fill={PALETTE.darkCopper} fontSize="8.2" style={RTL_TEXT}>۶۵٪</text>
    <text x="514" y="203" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.6" fontWeight="600" style={RTL_TEXT}>
      افق عدم‌قطعیت عمیق (آلفا α ↑)
    </text>
  </DiagramCanvas>
);

/**
 * 4. نمودار ساعت عملیات ۲۴ ساعته و اهداف SLA مهندسی (فصل ۱۷)
 */
export const OperationalClockAndSlaChart: React.FC = () => (
  <DiagramCanvas height={224} showGrid ariaLabel="ساعت چرخه عملیاتی روزانه و نمودار سطح خدمت">
    <rect x="330" y="12" width="336" height="200" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
    <rect x="330" y="12" width="336" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="498" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
      اهداف توافق‌نامه سطح خدمت مهندسی (SLA)
    </text>
    {SLA_METRICS.map((m, idx) => {
      const y = 46 + idx * 25.5;
      const w = Math.round((m.score / 100) * 86);
      const cleanTarget = formatSlaTargetClean(m.target);
      return (
        <g key={m.label}>
          <text x="656" y={y + 13} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
            {m.label}
          </text>
          <rect x="434" y={y + 1} width="84" height="17" rx="1.5" fill={PALETTE.layers.L1.fill} stroke={PALETTE.layers.L1.stroke} strokeWidth="0.7" />
          <text x="476" y={y + 12.5} textAnchor="middle" fill={PALETTE.layers.L1.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
            {cleanTarget}
          </text>
          <rect x="342" y={y + 3.5} width="84" height="12" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} strokeWidth="0.4" />
          <rect x={342 + (84 - w)} y={y + 3.5} width={w} height="12" rx="1.5" fill={PALETTE.layers.L1.stroke} />
        </g>
      );
    })}

    <rect x="14" y="12" width="304" height="200" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <rect x="14" y="12" width="304" height="4" fill={PALETTE.darkTeal} />
    <text x="166" y="33" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.8" fontWeight="800" style={RTL_TEXT}>
      ریتم چرخه عملیاتی روزانه (۰۶:۰۰ تا ۲۰:۰۰)
    </text>
    {[
      { t: '۰۶:۰۰', l: 'رصد شبانه و تعیین‌ها', c: PALETTE.darkTeal },
      { t: '۰۸:۰۰', l: 'هم‌افزایی ۱۴ سلول', c: PALETTE.darkMint },
      { t: '۱۰:۰۰', l: 'طراحی و سنجش گزینه', c: PALETTE.darkCopper },
      { t: '۱۲:۰۰', l: 'تصویب فرماندهی و دکترین', c: PALETTE.darkViolet },
      { t: '۱۴:۰۰', l: 'ابلاغ نیت و اجرا', c: PALETTE.darkCrimson },
      { t: '۱۶:۰۰', l: 'پایش اثر میدانی', c: PALETTE.darkTeal },
      { t: '۱۸:۰۰', l: 'کالیبراسیون دوقلو', c: PALETTE.darkMint },
      { t: '۲۰:۰۰', l: 'ثبت گزارش شواهد روزانه', c: PALETTE.darkCopper },
    ].map((s, idx) => {
      const col = idx < 4 ? 0 : 1;
      const row = idx % 4;
      const x = col === 0 ? 172 : 24;
      const y = 48 + row * 38;
      return (
        <g key={s.t}>
          <rect x={x} y={y} width="138" height="30" rx="2" fill={PALETTE.inkDarkSubtle} stroke={s.c} strokeWidth="0.95" />
          <rect x={x + 134} y={y} width="4" height="30" fill={s.c} />
          <text x={x + 129} y={y + 19} textAnchor="start" fill={s.c} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>
            {s.t}
          </text>
          <text x={x + 95} y={y + 19} textAnchor="start" fill={PALETTE.inkOnDark} fontSize="8.2" fontWeight="600" style={RTL_TEXT}>
            {s.l}
          </text>
        </g>
      );
    })}
  </DiagramCanvas>
);

/**
 * 5. نمودار توزیع ۹۰ نیازمندی اطلاعاتی-عملیاتی (IR-1..50 و OR-1..40)
 */
export const RequirementsDistributionChart: React.FC = () => (
  <DiagramCanvas height={206} showGrid ariaLabel="نمودار توزیع ۹۰ نیازمندی اطلاعاتی و عملیاتی">
    <rect x="14" y="8" width="652" height="19" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="340" y="21" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.4" fontWeight="800" style={RTL_TEXT}>
      توزیع ۹۰ نیازمندی مهندسی سامانه (۵۰ نیازمندی اطلاعاتی IR و ۴۰ نیازمندی عملیاتی OR)
    </text>

    <rect x="444" y="34" width="9" height="8" rx="1.5" fill={PALETTE.layers.L1.stroke} />
    <text x="438" y="42" textAnchor="start" fill={PALETTE.layers.L1.stroke} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>نیازمندی اطلاعاتی (IR: ۵۰)</text>
    <rect x="276" y="34" width="9" height="8" rx="1.5" fill={PALETTE.layers.L3.stroke} />
    <text x="270" y="42" textAnchor="start" fill={PALETTE.layers.L3.stroke} fontSize="8.6" fontWeight="800" style={RTL_TEXT}>نیازمندی عملیاتی (OR: ۴۰)</text>

    {REQUIREMENT_CATEGORIES.map((cat, idx) => {
      const y = 52 + idx * 17.8;
      const w = cat.count * 18;
      const fill = cat.group === 'IR' ? PALETTE.layers.L1.stroke : PALETTE.layers.L3.stroke;
      return (
        <g key={cat.codeRange}>
          <text x="662" y={y + 11.5} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.6" fontWeight="700" style={RTL_TEXT}>
            {cat.codeRange} · {cat.titleFa}
          </text>
          <rect x="132" y={y + 2} width="260" height="11.5" rx="1.5" fill={PALETTE.panelSubtle} stroke={PALETTE.panelBorder} strokeWidth="0.4" />
          <rect x={132 + (260 - w)} y={y + 2} width={w} height="11.5" rx="1.5" fill={fill} />
          <text x="124" y={y + 11.5} textAnchor="start" fill={fill} fontSize="8.5" fontWeight="800" style={RTL_TEXT}>
            {toPersianDigits(cat.count)} مورد ({cat.primaryLayer})
          </text>
        </g>
      );
    })}
  </DiagramCanvas>
);

/**
 * 6. نمودار گانت ۴۸ هفته‌ای، منحنی بودجه ۹۶ نفر-ماه و دروازه‌های G0 تا G6
 */
export const RoadmapGanttAndBudgetDiagram: React.FC = () => {
  const totalWidth = 404;
  const chartLeft = 24;
  const totalWeeks = 48;

  return (
    <DiagramCanvas height={248} showGrid ariaLabel="نمودار گانت فازبندی ۴۸ هفته‌ای و توزیع منابع">
      {[0, 8, 16, 24, 32, 40, 48].map((w) => {
        const x = chartLeft + (w / totalWeeks) * totalWidth;
        return (
          <g key={w}>
            <line x1={x} y1="28" x2={x} y2="216" stroke={PALETTE.panelBorder} strokeWidth="0.95" strokeDasharray="3 3" />
            <text x={x} y="20" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
              هفته {toPersianDigits(w)}
            </text>
          </g>
        );
      })}

      {ROADMAP_PHASES.map((phase, idx) => {
        const y = 36 + idx * 25.5;
        const barX = chartLeft + (phase.startWeek / totalWeeks) * totalWidth;
        const barW = Math.max(50, (phase.durationWeeks / totalWeeks) * totalWidth);
        const color = idx % 2 === 0 ? PALETTE.layers.L1.stroke : PALETTE.layers.L3.stroke;
        const endX = barX + barW;

        return (
          <g key={phase.id}>
            <text x="664" y={y + 15} textAnchor="start" fill={PALETTE.inkDark} fontSize="8.9" fontWeight="700" style={RTL_TEXT}>
              {phase.title.split('—')[0]} ({toPersianDigits(phase.personMonths)} نفر–ماه)
            </text>
            <rect x={barX} y={y + 2} width={barW} height="18" rx="1.5" fill={color} />
            {/* Gate Diamond Glyph */}
            <polygon
              points={`${endX},${y + 5.5} ${endX + 5.5},${y + 11} ${endX},${y + 16.5} ${endX - 5.5},${y + 11}`}
              fill={PALETTE.inkDarkCard}
              stroke={PALETTE.darkCopper}
              strokeWidth="1"
            />
            <text x={barX + barW / 2 - 2} y={y + 14} textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
              {phase.gateId} ({toPersianDigits(phase.durationWeeks)} هـ)
            </text>
          </g>
        );
      })}

      <rect x="20" y="220" width="640" height="20" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="340" y="233.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.8" fontWeight="700" style={RTL_TEXT}>
        برنامه کلان ۴۸ هفته (۷ فاز با دروازه‌های کنترلی ◆ G0–G6) · بودجه انسانی: ۹۶ نفر–ماه · هسته تخصصی: ۳ تا ۱۱ نفر
      </text>
    </DiagramCanvas>
  );
};

/**
 * 7. نمودار همگرایی خطای دوقلوی دیجیتال و جبهه پارتو گزینه‌های اقدام (فصل ۱۱)
 */
export const TwinCalibrationAccuracyChart: React.FC = () => (
  <DiagramCanvas height={224} showGrid ariaLabel="نمودار کالیبراسیون دوقلوی دیجیتال و جبهه پارتو">
    <rect x="348" y="12" width="318" height="200" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
    <rect x="348" y="12" width="318" height="22" rx="1.5" fill={PALETTE.inkDarkCard} />
    <text x="507" y="26.5" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.5" fontWeight="800" style={RTL_TEXT}>
      منحنی همگرایی خطای دوقلوی دیجیتال (MAPE)
    </text>

    {/* Hatched Safe Region (MAPE <= 20%) */}
    <rect x="386" y="110" width="262" height="56" fill="url(#sep6-hatch-safe)" />

    {[
      { val: '۴۰٪', y: 54 },
      { val: '۳۰٪', y: 82 },
      { val: '۲۰٪', y: 110 },
      { val: '۱۰٪', y: 138 },
    ].map((t) => (
      <g key={t.val}>
        <line x1="386" y1={t.y} x2="648" y2={t.y} stroke={PALETTE.canvasGrid} strokeWidth="0.9" strokeDasharray="2 2" />
        <text x="380" y={t.y + 3} textAnchor="start" fill={PALETTE.inkMuted} fontSize="8.3" style={RTL_TEXT}>
          {t.val}
        </text>
      </g>
    ))}

    <line x1="386" y1="166" x2="648" y2="166" stroke={PALETTE.canvasBorder} strokeWidth="1.2" />
    <line x1="386" y1="48" x2="386" y2="166" stroke={PALETTE.canvasBorder} strokeWidth="1.2" />

    <line x1="386" y1="110" x2="648" y2="110" stroke={PALETTE.layers.L2.stroke} strokeWidth="1.5" strokeDasharray="4 2" />
    <text x="644" y="104" textAnchor="start" fill={PALETTE.layers.L2.stroke} fontSize="8.3" fontWeight="800" style={RTL_TEXT}>
      سقف خطای مجاز (۲۰٪ · منطقه امن هاشورخورده)
    </text>

    <path
      d="M 398 70 L 420 81 L 442 91 L 464 100 L 486 111 L 508 119 L 530 126 L 552 132 L 574 138 L 596 142 L 618 145 L 640 148"
      fill="none"
      stroke={PALETTE.layers.L1.stroke}
      strokeWidth="2.4"
    />
    {[70, 81, 91, 100, 111, 119, 126, 132, 138, 142, 145, 148].map((py, idx) => (
      <circle key={idx} cx={398 + idx * 22} cy={py} r="2.8" fill={PALETTE.layers.L1.stroke} />
    ))}

    <text x="438" y="64" textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.4" fontWeight="800" style={RTL_TEXT}>آغاز: ۳۴.۰٪</text>
    <text x="640" y="160" textAnchor="start" fill={PALETTE.layers.L4.stroke} fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
      خطای مستقر: ۱۳.۸٪
    </text>

    {[
      { l: 'چ ۱', x: 398 },
      { l: 'چ ۴', x: 464 },
      { l: 'چ ۸', x: 552 },
      { l: 'چ ۱۲', x: 640 },
    ].map((xTick) => (
      <text key={xTick.l} x={xTick.x} y="180" textAnchor="middle" fill={PALETTE.inkLight} fontSize="8.3" style={RTL_TEXT}>
        {xTick.l}
      </text>
    ))}
    <text x="514" y="199" textAnchor="middle" fill={PALETTE.inkMuted} fontSize="8.6" fontWeight="600" style={RTL_TEXT}>
      دوره‌های کالیبراسیون ماهانه با بازخورد میدانی
    </text>

    {/* Left Obsidian Pareto Front */}
    <rect x="14" y="12" width="322" height="200" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <rect x="14" y="12" width="322" height="4" fill={PALETTE.darkCopper} />
    <text x="175" y="34" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
      جبهه بهینه‌سازی پارتو (اثربخشی در برابر ریسک)
    </text>

    {[74, 106, 138].map((gy) => (
      <line key={gy} x1="54" y1={gy} x2="316" y2={gy} stroke={PALETTE.inkDarkBorder} strokeWidth="0.7" strokeDasharray="2 2" />
    ))}
    <line x1="54" y1="168" x2="316" y2="168" stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
    <line x1="54" y1="56" x2="54" y2="168" stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />

    <text x="48" y="68" textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>عالی</text>
    <text x="48" y="110" textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>متوسط</text>
    <text x="48" y="164" textAnchor="start" fill={PALETTE.inkOnDarkMuted} fontSize="8.2" style={RTL_TEXT}>کم</text>

    <path d="M 78 144 Q 114 96 258 86" fill="none" stroke={PALETTE.darkMint} strokeWidth="2" strokeDasharray="3.5 3" />
    {[
      { x: 102, y: 98, lx: 102, ly: 82, l: 'COA-01', c: PALETTE.darkMint },
      { x: 146, y: 108, lx: 158, ly: 126, l: 'COA-02', c: PALETTE.darkTeal },
      { x: 80, y: 134, lx: 82, ly: 154, l: 'COA-03', c: PALETTE.darkViolet },
      { x: 256, y: 88, lx: 252, ly: 73, l: 'COA-04 (رد Z3)', c: PALETTE.darkCrimson },
    ].map((pt) => (
      <g key={pt.l}>
        <circle cx={pt.x} cy={pt.y} r="4.6" fill={pt.c} stroke={PALETTE.inkDarkCard} strokeWidth="1" />
        <text x={pt.lx} y={pt.ly} textAnchor="middle" fill={pt.c} fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
          {pt.l}
        </text>
      </g>
    ))}
    <text x="184" y="199" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8.6" fontWeight="600" style={RTL_TEXT}>
      ریسک تشدید تقابل (سمت چپ مطلوب‌تر)
    </text>
  </DiagramCanvas>
);

/**
 * 8. نمودار تجمعی جریان نقدینگی (S-Curve) و تفکیک بودجه سرمایه‌ای، انسانی و عملیاتی
 * متصل مستقیم به داده‌های تک‌مرجعی proposalData.ts
 */
export const FinancialBudgetAndBurnChart: React.FC = () => {
  const summary = computeFinancialSummary();
  const capexShare = Math.round((summary.totalCapexMT / summary.total48WeekBudgetMT) * 1000) / 10;
  const laborShare = Math.round((summary.totalLaborMT / summary.total48WeekBudgetMT) * 1000) / 10;
  const opexShare = Math.round((summary.totalAnnualOpexMT / summary.total48WeekBudgetMT) * 1000) / 10;

  const maxCum = 64000;
  const maxBar = 20000;
  const barBaseY = 158;
  const barHeightMax = 96;

  return (
    <DiagramCanvas height={206} showGrid ariaLabel="نمودار بودجه و جریان نقدینگی تجمعی کفیل-KAFIL">
      <rect x="234" y="10" width="432" height="186" rx="2" fill={PALETTE.panelBg} stroke={PALETTE.panelBorder} strokeWidth="1.15" />
      <rect x="234" y="10" width="432" height="21" rx="1.5" fill={PALETTE.inkDarkCard} />
      <text x="450" y="24" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="9.2" fontWeight="800" style={RTL_TEXT}>
        توزیع بودجه فازهای ۰ تا ۶ و منحنی جریان نقدینگی تجمعی (میلیون تومان)
      </text>

      {[
        { lbl: '۶۰ م‌ت', ratio: 60000 / maxCum },
        { lbl: '۴۰ م‌ت', ratio: 40000 / maxCum },
        { lbl: '۲۰ م‌ت', ratio: 20000 / maxCum },
      ].map((g) => {
        const gy = barBaseY - g.ratio * barHeightMax;
        return (
          <g key={g.lbl}>
            <line x1="276" y1={gy} x2="648" y2={gy} stroke={PALETTE.canvasGrid} strokeWidth="0.9" strokeDasharray="2 2" />
            <text x="270" y={gy + 3} textAnchor="start" fill={PALETTE.inkLight} fontSize="8" style={RTL_TEXT}>
              {g.lbl}
            </text>
          </g>
        );
      })}

      <line x1="276" y1={barBaseY} x2="648" y2={barBaseY} stroke={PALETTE.canvasBorder} strokeWidth="1.2" />

      {PHASE_FINANCIAL_BURN.map((p, i) => {
        const x = 602 - i * 52;
        const hCap = (p.capexMT / maxBar) * barHeightMax;
        const hLab = (p.laborMT / maxBar) * barHeightMax;
        const hOpx = (p.opexMT / maxBar) * barHeightMax;
        const shortName = p.phase.split(' (')[0];
        return (
          <g key={p.phase}>
            <rect x={x} y={barBaseY - hCap} width="26" height={hCap} fill={PALETTE.layers.L1.stroke} />
            <rect x={x} y={barBaseY - hCap - hLab} width="26" height={hLab} fill={PALETTE.layers.L6.stroke} />
            <rect x={x} y={barBaseY - hCap - hLab - hOpx} width="26" height={hOpx} fill={PALETTE.layers.L4.stroke} />
            <text x={x + 13} y={barBaseY + 13} textAnchor="middle" fill={PALETTE.inkDark} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>
              {shortName}
            </text>
          </g>
        );
      })}

      <polyline
        fill="none"
        stroke={PALETTE.layers.L3.stroke}
        strokeWidth="2.4"
        points={PHASE_FINANCIAL_BURN.map((p, i) => `${615 - i * 52},${barBaseY - (p.cumulativeMT / maxCum) * barHeightMax}`).join(' ')}
      />
      {PHASE_FINANCIAL_BURN.map((p, i) => {
        const px = 615 - i * 52;
        const py = barBaseY - (p.cumulativeMT / maxCum) * barHeightMax;
        const showLabel = i === 0 || i === 2 || i === 4 || i === 6;
        const cumLbl =
          i === 6
            ? `${toPersianDigits((p.cumulativeMT / 1000).toFixed(2))} م‌ت`
            : toPersianDigits((p.cumulativeMT / 1000).toFixed(1));
        return (
          <g key={p.phase}>
            <circle cx={px} cy={py} r="3.2" fill={PALETTE.layers.L3.stroke} stroke="#FFFFFF" strokeWidth="1.1" />
            {showLabel && (
              <g>
                <rect x={px - 21} y={py - 20} width="42" height="13" rx="1.5" fill="#FFFFFF" fillOpacity="0.96" stroke={PALETTE.layers.L3.stroke} strokeWidth="0.7" />
                <text x={px} y={py - 10.5} textAnchor="middle" fill={PALETTE.layers.L3.stroke} fontSize="7.9" fontWeight="800" style={RTL_TEXT}>
                  {cumLbl}
                </text>
              </g>
            )}
          </g>
        );
      })}

      <g>
        <rect x="620" y="180" width="8" height="8" rx="1.5" fill={PALETTE.layers.L1.stroke} />
        <text x="615" y="187" textAnchor="start" fill={PALETTE.inkDarkSubtle} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>تجهیزات سرمایه‌ای</text>
        <rect x="506" y="180" width="8" height="8" rx="1.5" fill={PALETTE.layers.L6.stroke} />
        <text x="501" y="187" textAnchor="start" fill={PALETTE.inkDarkSubtle} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>نیروی انسانی</text>
        <rect x="414" y="180" width="8" height="8" rx="1.5" fill={PALETTE.layers.L4.stroke} />
        <text x="409" y="187" textAnchor="start" fill={PALETTE.inkDarkSubtle} fontSize="8.2" fontWeight="700" style={RTL_TEXT}>عملیاتی</text>
        <line x1="336" y1="184" x2="352" y2="184" stroke={PALETTE.layers.L3.stroke} strokeWidth="2.4" />
        <text x="331" y="187" textAnchor="start" fill={PALETTE.layers.L3.stroke} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>تجمعی S-Curve</text>
      </g>

      <rect x="14" y="10" width="210" height="186" rx="2" fill={PALETTE.inkDarkCard} stroke={PALETTE.inkDarkBorder} strokeWidth="1.2" />
      <rect x="14" y="10" width="210" height="4" fill={PALETTE.darkCopper} />
      <text x="119" y="29" textAnchor="middle" fill={PALETTE.darkTeal} fontSize="9.6" fontWeight="800" style={RTL_TEXT}>
        ساختار کلان بودجه ۴۸ هفته
      </text>
      {[
        { lbl: `زیرساخت سرمایه‌ای (${toPersianDigits(capexShare)}٪)`, val: `${formatCommaPersian(summary.totalCapexMT)} م‌ت`, c: PALETTE.darkTeal },
        { lbl: `نیروی انسانی (${toPersianDigits(laborShare)}٪)`, val: `${formatCommaPersian(summary.totalLaborMT)} م‌ت`, c: PALETTE.darkViolet },
        { lbl: `عملیاتی و داده (${toPersianDigits(opexShare)}٪)`, val: `${formatCommaPersian(summary.totalAnnualOpexMT)} م‌ت`, c: PALETTE.darkMint },
      ].map((r, idx) => (
        <g key={r.lbl}>
          <rect x="22" y={40 + idx * 34} width="194" height="28" rx="1.5" fill={PALETTE.inkDarkSubtle} stroke={r.c} strokeWidth="0.95" />
          <text x="208" y={57 + idx * 34} textAnchor="start" fill={PALETTE.inkOnDark} fontSize="8" fontWeight="700" style={RTL_TEXT}>
            {r.lbl}
          </text>
          <text x="29" y={57 + idx * 34} textAnchor="end" fill={r.c} fontSize="8.2" fontWeight="800" style={RTL_TEXT}>
            {r.val}
          </text>
        </g>
      ))}

      <rect x="22" y="145" width="194" height="43" rx="2" fill={PALETTE.layers.L4.stroke} stroke={PALETTE.darkMint} strokeWidth="1" />
      <text x="119" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="8.4" fontWeight="800" style={RTL_TEXT}>
        کل اعتبار پروژه: {toPersianDigits((summary.total48WeekBudgetMT / 1000).toFixed(2))} میلیارد تومان
      </text>
      <text x="119" y="178" textAnchor="middle" fill={PALETTE.inkOnDark} fontSize="8" style={RTL_TEXT}>
        مالکیت سه‌ساله (TCO): {toPersianDigits((summary.threeYearTcoMT / 1000).toFixed(2))} میلیارد تومان
      </text>
    </DiagramCanvas>
  );
};
