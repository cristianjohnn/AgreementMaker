// ============================================================
// AgreementMaker – Contract Detail / Print Page
// ============================================================

import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { contractService } from '../services/contractService';
import type { DeviceAgreementData } from '../types';
import { PageHeader } from '../components/SharedUI';
import { buildContractPdfFilename, downloadContractPdf } from '../utils/pdfGenerator';
import CompanyDeviceAgreementPrint from '../components/CompanyDeviceAgreementPrint';

export default function ContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<DeviceAgreementData | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const contractRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      if (!id) return;
      try {
        const c = await contractService.getById(id);
        if (!c) {
          alert('Contract not found');
          navigate('/contracts');
          return;
        }
        setData(c);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, navigate]);

  const handleDownloadPdf = async () => {
    if (!data || !contractRef.current) return;
    setDownloading(true);
    try {
      await downloadContractPdf(contractRef.current, buildContractPdfFilename(data));
    } catch {
      alert('Failed to generate PDF');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return <div className="page-loading"><div className="spinner" /></div>;
  }

  if (!data) return null;

  return (
    <div className="page" id="contract-detail-page">
      <PageHeader
        title={`Agreement: ${data.employeeName || 'Unnamed'}`}
        subtitle="Review and download the generated PDF."
      >
        <div className="non-printable" style={{ display: 'flex', gap: '1rem' }}>
          <button
            className="btn btn--primary"
            onClick={handleDownloadPdf}
            disabled={downloading}
            id="download-pdf-btn"
          >
            {downloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
          <Link to="/contracts" className="btn btn--ghost">← Back to List</Link>
        </div>
      </PageHeader>

      <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
        <CompanyDeviceAgreementPrint ref={contractRef} data={data} />
      </div>
    </div>
  );
}
