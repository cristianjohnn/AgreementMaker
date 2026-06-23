// ============================================================
// AgreementMaker – PDF Generator Utility
// ============================================================
// Captures each .contract-page element individually and
// assembles them into a multi-page A4 PDF.
// Does NOT use transform: scale() on the printable element.
// ============================================================

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Download a contract as a PDF file by capturing individual A4 page elements.
 */
export async function downloadContractPdf(
  containerElement: HTMLElement,
  filename: string
): Promise<void> {
  const pages = containerElement.querySelectorAll('.contract-page');

  if (pages.length === 0) {
    throw new Error('No .contract-page elements found to generate PDF.');
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pdfWidth = 210;
  const pdfHeight = 297;

  for (let i = 0; i < pages.length; i++) {
    const pageEl = pages[i] as HTMLElement;

    const canvas = await html2canvas(pageEl, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: pageEl.scrollWidth,
      windowHeight: pageEl.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');

    if (i > 0) {
      doc.addPage();
    }

    doc.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  }

  doc.save(filename);
}
