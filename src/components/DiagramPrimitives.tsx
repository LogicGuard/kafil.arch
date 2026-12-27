import React from 'react';

export const SVG_BASE_STYLE: React.CSSProperties = {
  direction: 'ltr',
  fontFamily: "'Plus Jakarta Sans', 'Vazirmatn', sans-serif",
};

export const RTL_TEXT: React.CSSProperties = {
  direction: 'rtl',
  unicodeBidi: 'embed',
};

export const LTR_TEXT: React.CSSProperties = {
  direction: 'ltr',
  unicodeBidi: 'embed',
  fontFamily: "'Plus Jakarta Sans', 'JetBrains Mono', sans-serif",
};

/**
 * پالت رنگ یکپارچه آتلیه نشر و معماری کفیل (KAFIL Atelier InDesign Palette)
 * 60% بوم کاغذی روشن · 30% سطوح استخوانی و خطوط دقیق · 10% لهجه مس و فیروزه پروس
 */
export const PALETTE = {
  canvasOuter: '#FFFFFF',
  canvasGrid: '#ECE8DF',
  canvasBorder: '#BEB7A9',
  panelBg: '#FFFFFF',
  panelSubtle: '#F6F3EC',
  panelBorder: '#D5CEC0',

  inkDark: '#11141B',
  inkDarkCard: '#141821',
  inkDarkSubtle: '#222733',
  inkDarkBorder: '#383E4C',
  inkMuted: '#565B68',
  inkLight: '#757A86',
  inkOnDark: '#F6F3EC',
  inkOnDarkMuted: '#CEC9BE',
  bronzeAccent: '#A6431A',
  darkCopper: '#E5A97C',
  darkTeal: '#78BCC9',
  darkMint: '#68B899',
  darkViolet: '#B49BDB',
  darkCrimson: '#E88B9E',

  layers: {
    F0: { stroke: '#141821', fill: '#F3F0E9', accent: '#383E4C', badgeText: '#FFFFFF' },
    L1: { stroke: '#0E5E6F', fill: '#EEF6F7', accent: '#12768B', badgeText: '#FFFFFF' },
    L2: { stroke: '#8E243B', fill: '#FDF1F3', accent: '#A82E49', badgeText: '#FFFFFF' },
    L3: { stroke: '#A6431A', fill: '#FDF4EF', accent: '#C45527', badgeText: '#FFFFFF' },
    L4: { stroke: '#136F52', fill: '#EDF8F3', accent: '#178764', badgeText: '#FFFFFF' },
    L5: { stroke: '#0F625E', fill: '#EFF7F6', accent: '#147A75', badgeText: '#FFFFFF' },
    L6: { stroke: '#2B4C7E', fill: '#F0F4F9', accent: '#375E99', badgeText: '#FFFFFF' },
    L7: { stroke: '#4E2A6E', fill: '#F6F1FA', accent: '#62378A', badgeText: '#FFFFFF' },
  },
} as const;

/**
 * تعاریف مشترک سرپیکان‌های برداری دقیق در تمام دیاگرام‌های SVG
 */
export const SvgArrowDefs: React.FC<{ prefix?: string }> = ({ prefix = 'sep6' }) => (
  <defs>
    <marker id={`${prefix}-arrow-slate`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#565B68" />
    </marker>
    <marker id={`${prefix}-arrow-navy`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#11141B" />
    </marker>
    <marker id={`${prefix}-arrow-cobalt`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#0E5E6F" />
    </marker>
    <marker id={`${prefix}-arrow-teal`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#0F625E" />
    </marker>
    <marker id={`${prefix}-arrow-emerald`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#136F52" />
    </marker>
    <marker id={`${prefix}-arrow-amber`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#A6431A" />
    </marker>
    <marker id={`${prefix}-arrow-violet`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#4E2A6E" />
    </marker>
    <marker id={`${prefix}-arrow-cyan`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#2B4C7E" />
    </marker>
    <marker id={`${prefix}-arrow-crimson`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#8E243B" />
    </marker>
    <marker id={`${prefix}-arrow-light`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#E5A97C" />
    </marker>
    <marker id={`${prefix}-arrow-dark-teal`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#78BCC9" />
    </marker>
    <linearGradient id={`${prefix}-glow-conduit`} x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stopColor="#0E5E6F" stopOpacity="0.88" />
      <stop offset="50%" stopColor="#2B4C7E" stopOpacity="0.95" />
      <stop offset="100%" stopColor="#A6431A" stopOpacity="0.88" />
    </linearGradient>
    <pattern id={`${prefix}-hatch-safe`} width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#136F52" strokeWidth="0.9" strokeOpacity="0.18" />
    </pattern>
  </defs>
);

/**
 * نماد مهندسی دیود نوری سخت‌افزاری یک‌طرفه (IEEE Data Diode TX ->| RX)
 */
export const OpticalDiodeSymbol: React.FC<{ x: number; y: number; color?: string }> = ({
  x,
  y,
  color = PALETTE.layers.L2.stroke,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points="-7,-5 2,0 -7,5" fill={color} />
    <line x1="3" y1="-6" x2="3" y2="6" stroke={color} strokeWidth="2" />
    <line x1="6" y1="-4" x2="6" y2="4" stroke={PALETTE.bronzeAccent} strokeWidth="1.2" strokeDasharray="1.5 1.5" />
  </g>
);

export const DiagramCanvas: React.FC<{
  width?: number;
  height: number;
  ariaLabel: string;
  showGrid?: boolean;
  children: React.ReactNode;
}> = ({ width = 680, height, ariaLabel, showGrid = false, children }) => (
  <svg
    viewBox={`0 0 ${width} ${height}`}
    style={SVG_BASE_STYLE}
    className="w-full h-auto block"
    role="img"
    aria-label={ariaLabel}
  >
    <SvgArrowDefs />
    <rect
      x="1.5"
      y="1.5"
      width={width - 3}
      height={height - 3}
      rx="2"
      fill={PALETTE.canvasOuter}
      stroke={PALETTE.canvasBorder}
      strokeWidth="0.95"
    />
    {showGrid && (
      <g stroke={PALETTE.canvasGrid} strokeWidth="0.5" opacity="0.9">
        {Array.from({ length: Math.floor((width - 28) / 36) }).map((_, i) => (
          <line key={`gv-${i}`} x1={18 + i * 36} y1="10" x2={18 + i * 36} y2={height - 10} />
        ))}
        {Array.from({ length: Math.floor((height - 20) / 36) }).map((_, i) => (
          <line key={`gh-${i}`} x1="10" y1={18 + i * 36} x2={width - 10} y2={18 + i * 36} />
        ))}
      </g>
    )}
    {/* InDesign Studio Plate Registration Crop Marks */}
    <g stroke={PALETTE.bronzeAccent} strokeWidth="1" opacity="0.72">
      <path d="M 6 14 L 6 6 L 14 6" fill="none" />
      <path d={`M ${width - 14} 6 L ${width - 6} 6 L ${width - 6} 14`} fill="none" />
      <path d={`M 6 ${height - 14} L 6 ${height - 6} L 14 ${height - 6}`} fill="none" />
      <path d={`M ${width - 14} ${height - 6} L ${width - 6} ${height - 6} L ${width - 6} ${height - 14}`} fill="none" />
    </g>
    {children}
  </svg>
);
