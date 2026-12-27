import React from 'react';
import { PagesFrontAndNarrative } from './monograph/PagesFrontAndNarrative';
import { PagesCognitiveLayers } from './monograph/PagesCognitiveLayers';
import { PagesInfraAndProposal } from './monograph/PagesInfraAndProposal';
import { PagesClosingAppendixB, PagesClosingBackCover, PagesExtendedDelivery } from './monograph/PagesExtendedDelivery';
import { PagesInfraAppendix } from './monograph/PagesInfraAppendix';

/**
 * سند ۸۲ صفحه‌ای واکنش‌گرا و استاندارد چاپ A4 مونوگراف جامع کفیل (KAFIL)
 * طراحی آتلیه نشر اختصاصی کفیل (KAFIL Atelier InDesign Editorial System)
 */
export const PdfMonographDocument: React.FC = () => {
  return (
    <div className="kafil-monograph a4-sheet-container py-8 px-3 sm:px-6 bg-[#E4DFD6] print:bg-white print:p-0">
      <PagesFrontAndNarrative />
      <PagesCognitiveLayers />
      <PagesInfraAndProposal />
      <PagesExtendedDelivery />
      <PagesClosingAppendixB />
      <PagesInfraAppendix />
      <PagesClosingBackCover />
    </div>
  );
};
