import React from 'react';
import { toPersianDigits } from '../../engine/architecture';
import { KafilVectorLogo } from '../brand/KafilVectorLogo';

export const TOTAL_PAGES = 82;
export const ATLAS_START_PAGE = 76;
export const APPENDIX_B_PAGE = 78;
export const APPENDIX_C_START_PAGE = 79;

export const PageFrame: React.FC<{
  chapterTitle: string;
  pageNum: number;
  children: React.ReactNode;
}> = ({ chapterTitle, pageNum, children }) => {
  const isEvenPage = pageNum % 2 === 0;
  const formattedFolio = toPersianDigits(String(pageNum).padStart(2, '0'));

  return (
    <article
      data-testid="pdf-page"
      data-page-num={pageNum}
      data-duplex-side={isEvenPage ? 'verso' : 'recto'}
      className="a4-page flex flex-col justify-between text-[9pt] leading-[1.72]"
    >
      {/* InDesign Folio Running Header */}
      <header
        className={`relative flex items-center justify-between gap-3 text-[7.5pt] text-[#656A76] pb-1.5 border-b border-[#CFC8BA] mb-2.5 shrink-0 ${
          isEvenPage ? 'flex-row-reverse' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute bottom-[-1px] w-10 h-[1.5px] bg-[#A6431A] ${
            isEvenPage ? 'left-0' : 'right-0'
          }`}
        />
        <div className="flex items-center gap-2 min-w-0">
          <KafilVectorLogo size={12} variant="graphite" className="shrink-0 opacity-85" />
          <span className="font-bold text-[#11141B] truncate">{chapterTitle}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[7.2pt]">
          <span className="font-mono font-bold text-[#0E5E6F] tracking-wider" dir="ltr">KAFIL MONOGRAPH</span>
          <span aria-hidden="true" className="text-[#BDB6A8]">·</span>
          <span>محرمانه سطح ۳</span>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">{children}</div>

      {/* InDesign Folio Running Footer */}
      <footer
        className={`relative flex items-center justify-between gap-3 text-[7.4pt] text-[#656A76] pt-1.5 border-t border-[#CFC8BA] mt-2 shrink-0 ${
          isEvenPage ? 'flex-row-reverse' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          <KafilVectorLogo size={10} variant="graphite" className="shrink-0 opacity-80" />
          <span>کفیل (KAFIL) · مونوگراف مرجع معماری، مهندسی و طرح کلان سامانه اطلاعات اقتصادی نسل ششم</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 tabular-nums">
          <span className="text-[#757A86] text-[7pt]">از {toPersianDigits(TOTAL_PAGES)}</span>
          <span aria-hidden="true" className="w-[1px] h-2.5 bg-[#CFC8BA]" />
          <span className="font-black text-[#11141B] text-[8pt]">صفحه {formattedFolio}</span>
        </div>
      </footer>
    </article>
  );
};

export const ChapterHeading: React.FC<{ num: string; title: string; subtitle?: string }> = ({
  num,
  title,
  subtitle,
}) => (
  <div className="pb-2 mb-2.5 border-b border-[#CFC8BA] relative">
    <div className="absolute bottom-[-1px] right-0 flex items-center" aria-hidden="true">
      <span className="w-12 h-[2px] bg-[#A6431A]" />
      <span className="w-4 h-[2px] bg-[#0E5E6F]" />
    </div>
    <div className="flex items-baseline gap-2.5">
      <span className="text-[12pt] font-black text-[#A6431A] tabular-nums shrink-0 pl-2.5 border-l border-[#D7D0C4]">
        {num}
      </span>
      <h1 className="text-[13.4pt] font-black text-[#11141B] leading-snug tracking-[-0.015em] text-balance">
        {title}
      </h1>
    </div>
    {subtitle && (
      <p className="font-editorial text-[8.4pt] text-[#525663] mt-0.5 leading-relaxed">{subtitle}</p>
    )}
  </div>
);

export const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-[10pt] font-extrabold text-[#11141B] mt-2.5 mb-1.5 pb-1 border-b border-[#D7D0C4] flex items-center gap-2 tracking-[-0.01em]">
    <svg width="8" height="8" viewBox="0 0 8 8" className="shrink-0" aria-hidden="true">
      <polygon points="4,0 8,4 4,8 0,4" fill="#A6431A" />
    </svg>
    <span>{title}</span>
  </h2>
);
