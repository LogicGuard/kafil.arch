import React, { useState } from 'react';
import { ArrowRight, Printer } from 'lucide-react';
import { PdfMonographDocument } from './components/PdfMonographDocument';
import { KafilVectorLogo } from './components/brand/KafilVectorLogo';
import { EngineeringWorkbench } from './workbench/EngineeringWorkbench';

const CHAPTER_NAV_ITEMS = [
  { id: 'overview', label: 'کلیات و معماری', page: 5 },
  { id: 'layers', label: 'لایه‌های هفت‌گانه', page: 16 },
  { id: 'catalog', label: 'کاتالوگ و نیازمندی‌ها', page: 45 },
  { id: 'proposal', label: 'پروپوزال تجاری', page: 58 },
  { id: 'infra', label: 'پیوست زیرساخت', page: 79 },
] as const;

export default function App() {
  const [surface, setSurface] = useState<'workbench' | 'monograph'>('workbench');
  const [activeNav, setActiveNav] = useState<string>('overview');

  const jumpToPage = (id: string, pageNum: number) => {
    setActiveNav(id);
    const target = document.querySelector('article[data-page-num="' + pageNum + '"]');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (surface === 'workbench') {
    return <EngineeringWorkbench onOpenMonograph={() => setSurface('monograph')} />;
  }

  return (
    <div className="min-h-screen bg-[#E4DFD6] text-[#11141B] flex flex-col font-['Vazirmatn']">
      <header className="no-print sticky top-0 z-30 min-h-14 bg-[#FDFCF8]/95 backdrop-blur border-b border-[#CFC8BA] px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 py-2">
        <div className="flex items-center gap-2.5 whitespace-nowrap">
          <span className="w-8 h-8 bg-[#11141B] border border-[#A6431A] flex items-center justify-center p-1 shrink-0">
            <KafilVectorLogo size={18} variant="3d" />
          </span>
          <span className="text-[15px] font-black tracking-tight">
            کفیل <span className="font-mono text-[12px] font-bold text-[#A6431A] tracking-widest mr-1" dir="ltr">KAFIL</span>
          </span>
          <span className="hidden sm:inline text-[10px] text-slate-500">مونوگراف مرجع معماری و برند</span>
        </div>
        <nav aria-label="ناوبری فصول مونوگراف" className="hidden xl:flex items-center gap-5">
          {CHAPTER_NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" onClick={() => jumpToPage(item.id, item.page)} className={'relative py-1 text-[10px] font-semibold whitespace-nowrap transition-colors ' + (activeNav === item.id ? 'text-[#11141B]' : 'text-[#656A76] hover:text-[#11141B]')}>
              {item.label}
              <span className={'absolute bottom-0 right-0 left-0 h-[1.5px] ' + (activeNav === item.id ? 'bg-[#A6431A]' : 'bg-transparent')} />
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSurface('workbench')} className="inline-flex items-center gap-2 border border-slate-300 px-3 py-2 text-[10px] font-bold text-slate-700 transition hover:border-teal-600 hover:text-teal-800">
            <ArrowRight size={13} /> بازگشت به محیط مهندسی
          </button>
          <button type="button" onClick={() => window.print()} className="px-4 py-2 bg-[#11141B] hover:bg-[#A6431A] text-[#F6F3EC] text-[10px] font-bold flex items-center gap-2 transition-colors whitespace-nowrap">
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
