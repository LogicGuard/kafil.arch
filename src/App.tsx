import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { PdfMonographDocument } from './components/PdfMonographDocument';
import { KafilVectorLogo } from './components/brand/KafilVectorLogo';

const CHAPTER_NAV_ITEMS = [
  { id: 'overview', label: 'کلیات و معماری', page: 5 },
  { id: 'layers', label: 'لایه‌های هفت‌گانه', page: 16 },
  { id: 'catalog', label: 'کاتالوگ و نیازمندی‌ها', page: 45 },
  { id: 'proposal', label: 'پروپوزال تجاری', page: 58 },
  { id: 'infra', label: 'پیوست زیرساخت', page: 79 },
] as const;

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('overview');

  const jumpToPage = (id: string, pageNum: number) => {
    setActiveNav(id);
    const target = document.querySelector(`article[data-page-num="${pageNum}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#E4DFD6] text-[#11141B] flex flex-col font-['Vazirmatn']">
      {/* نوار ناوبری آتلیه نشر کفیل — ساختار سه‌بخشی استاندارد */}
      <header className="no-print sticky top-0 z-30 h-14 bg-[#FDFCF8]/95 backdrop-blur border-b border-[#CFC8BA] px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark (No static pills or multi-line subtext) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            jumpToPage('overview', 1);
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6431A]"
        >
          <span className="w-8 h-8 bg-[#11141B] border border-[#A6431A] flex items-center justify-center p-1 shrink-0">
            <KafilVectorLogo size={18} variant="3d" />
          </span>
          <span className="text-[15px] font-black tracking-tight text-[#11141B]">
            کفیل <span className="font-mono text-[12px] font-bold text-[#A6431A] tracking-widest mr-1" dir="ltr">KAFIL</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Editorial Chapter Navigation */}
        <nav aria-label="ناوبری فصول مونوگراف" className="hidden md:flex items-center gap-6">
          {CHAPTER_NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToPage(item.id, item.page)}
                className={`relative py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6431A] ${
                  isActive
                    ? 'text-[#11141B]'
                    : 'text-[#656A76] hover:text-[#11141B]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 right-0 left-0 h-[1.5px] transition-opacity ${
                    isActive ? 'bg-[#A6431A] opacity-100' : 'bg-[#D7D0C4] opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 bg-[#11141B] hover:bg-[#A6431A] text-[#F6F3EC] text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6431A]"
          >
            <Printer className="w-3.5 h-3.5 text-[#D97742]" aria-hidden="true" />
            <span>چاپ و خروجی PDF</span>
          </button>
        </div>
      </header>

      <main id="top" className="flex-1 flex flex-col">
        <PdfMonographDocument />
      </main>
    </div>
  );
}
