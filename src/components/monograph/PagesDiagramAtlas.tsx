import React from 'react';
import {
  ALL_ATLAS_DIAGRAMS,
} from '../../engine/diagramAtlasData';
import { toPersianDigits } from '../../engine/architecture';
import { AtlasDiagramPlate } from '../AtlasDiagrams';
import {
  ATLAS_START_PAGE,
  ChapterHeading,
  PageFrame,
} from './MonographPrimitives';

export const PagesDiagramAtlas: React.FC = () => {
  return (
    <>
      {ALL_ATLAS_DIAGRAMS.map((spec, index) => {
        const pageNum = ATLAS_START_PAGE + index;
        const catLabel = spec.categoryName;
        const standardLabel = spec.standard;
        const layerAccent = spec.layerAccent;

        return (
          <PageFrame
            key={`atlas-dedicated-${spec.id}`}
            chapterTitle={`اطلس مهندسی کفیل (KAFIL) — دیاگرام ${spec.id} (${catLabel})`}
            pageNum={pageNum}
          >
            <ChapterHeading
              num={spec.id}
              title={spec.titleFa}
              subtitle={`مشخصات استاندارد: ${standardLabel} · لایه مرجع: ${layerAccent} · دسته: ${catLabel}`}
            />

            {/* Dedicated Large Vector Diagram Canvas */}
            <div className="w-full mb-3 border border-[#D7D0C4] rounded-sm bg-white p-3 flex flex-col items-center">
              <div className="w-full max-w-[580px]">
                <AtlasDiagramPlate spec={spec} />
              </div>
            </div>

            {/* Detailed Professional Engineering Paragraph Description */}
            <div className="border border-[#D7D0C4] bg-[#F6F3EC] rounded-sm p-4 mb-3">
              <div className="font-black text-[#11141B] text-[9.2pt] mb-1.5 flex items-center justify-between">
                <span>توضیح فنی و مهندسی تخصصی — دیاگرام {spec.id}</span>
                <span className="font-mono text-[8pt] text-[#0E5E6F]" dir="ltr">
                  {spec.standard} · {spec.layerAccent}
                </span>
              </div>
              <p className="prose-editorial text-[8.8pt] text-slate-800 leading-[1.85]">
                این دیاگرام مهندسی لبه تکنولوژی، ساختار زیرسیستم <strong>{spec.titleFa}</strong> را بر اساس استانداردهای بین‌المللی <strong>{spec.standard}</strong> در منظومه راهبردی <strong>کفیل (KAFIL)</strong> تصویر می‌کند. هسته مرکزی این ماژول برپایه مفهوم کلیدی <em>{spec.coreLabel}</em> طراحی شده و تبادل داده میان گره‌ها را از طریق جریان‌های زمان‌مند و قراردادهای اسکیمای Avro روی بزرگراه داده مشترک (F0) هدایت می‌کند. روند اجرایی این دیاگرام به‌گونه‌ای تدوین یافته است که در جریان عملیاتی، پارامترهای <strong>{spec.flowNote}</strong> با زمان پاسخ زیر ۱۰۰ میلی‌ثانیه و ضمانت ممیزی تغییرناپذیر در دفتر شواهد Merkle پردازش شوند. همچنین شاخص عملکردی آن با ویژگی <strong>{spec.metricTag}</strong> تضمین می‌گردد تا در سناریوهای جنگ ترکیبی و ایزولاسیون Air-Gap سطح ۴، بالاترین سطح تاب‌آوری، ضدشکنندگی تطبیقی و امنیت چندسطحی (MLS) تأمین شود.
              </p>
            </div>

            {/* Key Nodes & Architecture Metadata Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-[7.8pt]">
              <div className="border border-[#D7D0C4] rounded-sm p-2.5 bg-white">
                <div className="font-bold text-[#11141B] mb-1">اجزای کلیدی گره‌های این دیاگرام:</div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-slate-700 text-[7.4pt]">
                  {spec.nodes.map((node, nIdx) => (
                    <span key={nIdx}>
                      • {node}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border border-slate-300 rounded-lg p-2.5 bg-white flex flex-col justify-between">
                <div>
                  <div className="font-bold text-[#1D4ED8] mb-1">حاکمیت داده و تضمین SLA:</div>
                  <p className="prose-editorial text-[7.6pt] text-slate-700 leading-snug">
                    پشتیبانی کامل از پروتکل‌های ارتباطی mTLS، پروتکل‌های رمزنگاری پسا‌کوانتومی (PQC) و اثبات صوری Z3 جهت تطبیق صددرصدی با خطوط قرمز دکترین عملیاتی.
                  </p>
                </div>
                <div className="text-[7.2pt] font-mono text-slate-500 text-right mt-1" dir="ltr">
                  KAFIL ATLAS · DIAGRAM {spec.id} · PAGE {pageNum}
                </div>
              </div>
            </div>
          </PageFrame>
        );
      })}
    </>
  );
};
