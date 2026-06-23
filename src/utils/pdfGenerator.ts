// ============================================================
// AgreementMaker – PDF Generator Utility
// ============================================================

import html2pdf from 'html2pdf.js';
import type { DeviceAgreementData } from '../types';

const PDF_OPTIONS = {
  margin: 0,
  image: { type: 'jpeg' as const, quality: 0.98 },
  html2canvas: {
    scale: 2,
    useCORS: true,
    letterRendering: true,
    backgroundColor: '#ffffff',
  },
  jsPDF: {
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait' as const,
  },
  pagebreak: {
    mode: ['css'] as const,
  },
};

export function buildContractPdfFilename(data: Pick<DeviceAgreementData, 'employeeName' | 'dateIssued'>): string {
  const name = data.employeeName?.trim();
  if (!name) {
    return 'Company_Device_Agreement.pdf';
  }

  const safeName = name.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
  const safeDate = data.dateIssued?.trim().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');

  if (safeDate) {
    return `Company_Device_Agreement_${safeName}_${safeDate}.pdf`;
  }

  return `Company_Device_Agreement_${safeName}.pdf`;
}

/**
 * Download a contract as a PDF file using html2pdf.js.
 * The container must contain only the printable contract markup.
 */
export async function downloadContractPdf(
  containerElement: HTMLElement,
  filename: string
): Promise<void> {
  const printable = containerElement.querySelector('.print-document') as HTMLElement | null;
  const target = printable ?? containerElement;

  await html2pdf()
    .set({ ...PDF_OPTIONS, filename })
    .from(target)
    .save();
}
