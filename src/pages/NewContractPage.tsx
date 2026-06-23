// ============================================================
// AgreementMaker – New Contract Page
// ============================================================
// This is the main form page. The user fills in the form,
// clicks Preview to see the contract, then saves to generate.
//
// FIX: DeviceFormBlock is defined OUTSIDE the component to
// prevent remounting on every keystroke (which caused the
// input focus and scroll bugs).
// ============================================================

import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { contractService } from '../services/contractService';
import type { DeviceAgreementData, PCFields, DeviceFields } from '../types';
import { PageHeader } from '../components/SharedUI';
import CompanyDeviceAgreementPrint from '../components/CompanyDeviceAgreementPrint';
import { DEPARTMENTS } from '../constants/departments';
import { buildContractPdfFilename, downloadContractPdf } from '../utils/pdfGenerator';

// ---- Stable helper: create empty device objects ----
function createEmptyDevice(): DeviceFields & { isIssued: boolean } {
  return { isIssued: false, brandModel: '', serialNumber: '', assetTag: '', condition: '' };
}

function createEmptyPC(): PCFields & { isIssued: boolean } {
  return {
    isIssued: false, brandModel: '', serialNumber: '', assetTag: '', condition: '', name: '',
    specs: { cpu: '', ram: '', storageSsd: '', storageHdd: '', gpu: '', wifiLan: '', battery: '', charger: '' }
  };
}

type FormData = Omit<DeviceAgreementData, 'id' | 'createdAt'>;

// ---- Stable input component to prevent focus loss ----
function FormInput({ label, value, onChange, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

// ---- Device form block (defined OUTSIDE the page component) ----
function DeviceFormBlock({
  title, deviceKey, isPc, data, onDeviceChange
}: {
  title: string;
  deviceKey: string;
  isPc: boolean;
  data: any;
  onDeviceChange: (device: string, field: string, value: any) => void;
}) {
  const dev = data;
  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
        <h3 style={{ fontWeight: 'bold' }}>{title}</h3>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={dev.isIssued}
            onChange={(e) => onDeviceChange(deviceKey, 'isIssued', e.target.checked)}
            style={{ width: '1.25rem', height: '1.25rem' }}
          />
          <span>Issue this item</span>
        </label>
      </div>

      {dev.isIssued && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <FormInput label="Brand/Model" value={dev.brandModel} onChange={(v) => onDeviceChange(deviceKey, 'brandModel', v)} />
          {isPc && (
            <FormInput label={deviceKey === 'systemUnit' ? 'Computer Name' : 'Name'} value={dev.name} onChange={(v) => onDeviceChange(deviceKey, 'name', v)} />
          )}
          <FormInput label="Serial Number" value={dev.serialNumber} onChange={(v) => onDeviceChange(deviceKey, 'serialNumber', v)} />
          <FormInput label="Asset Tag Number" value={dev.assetTag} onChange={(v) => onDeviceChange(deviceKey, 'assetTag', v)} />
          <FormInput label="Condition Upon Release" value={dev.condition} onChange={(v) => onDeviceChange(deviceKey, 'condition', v)} />

          {isPc && (
            <>
              <div style={{ gridColumn: '1 / -1', marginTop: '0.5rem', fontWeight: 'bold', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Specs</div>
              <FormInput label="CPU" value={dev.specs.cpu} onChange={(v) => onDeviceChange(deviceKey, 'specs.cpu', v)} />
              <FormInput label="RAM/Memory" value={dev.specs.ram} onChange={(v) => onDeviceChange(deviceKey, 'specs.ram', v)} />
              <FormInput label="Storage (SSD)" value={dev.specs.storageSsd} onChange={(v) => onDeviceChange(deviceKey, 'specs.storageSsd', v)} />
              <FormInput label="Storage (HDD)" value={dev.specs.storageHdd} onChange={(v) => onDeviceChange(deviceKey, 'specs.storageHdd', v)} />
              <FormInput label="GPU" value={dev.specs.gpu} onChange={(v) => onDeviceChange(deviceKey, 'specs.gpu', v)} />
              {deviceKey === 'systemUnit' && (
                <FormInput label="Wi-Fi/LAN" value={dev.specs.wifiLan || ''} onChange={(v) => onDeviceChange(deviceKey, 'specs.wifiLan', v)} />
              )}
              {deviceKey === 'laptop' && (
                <>
                  <FormInput label="Battery" value={dev.specs.battery || ''} onChange={(v) => onDeviceChange(deviceKey, 'specs.battery', v)} />
                  <FormInput label="Charger" value={dev.specs.charger || ''} onChange={(v) => onDeviceChange(deviceKey, 'specs.charger', v)} />
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// PAGE COMPONENT
// ============================================================
export default function NewContractPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const contractRef = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<FormData>({
    employeeName: '',
    position: '',
    department: '',
    dateIssued: new Date().toISOString().split('T')[0],
    laptop: createEmptyPC(),
    systemUnit: createEmptyPC(),
    monitorAndStand: createEmptyDevice(),
    keyboard: createEmptyDevice(),
    mouse: createEmptyDevice(),
    monitorStand: createEmptyDevice(),
    wifiDongle: createEmptyDevice(),
  });

  // Stable callbacks using useCallback to prevent unnecessary re-renders
  const handleChange = useCallback((field: keyof FormData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleDeviceChange = useCallback((device: string, field: string, value: any) => {
    setData(prev => {
      const dev = { ...(prev[device as keyof FormData] as any) };
      if (field.includes('.')) {
        const [obj, key] = field.split('.');
        dev[obj] = { ...dev[obj], [key]: value };
      } else {
        dev[field] = value;
      }
      return { ...prev, [device]: dev };
    });
  }, []);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const created = await contractService.create(data);
      navigate(`/contracts/${created.id}`);
    } catch (err) {
      alert(`Failed to create contract: ${err}`);
    } finally {
      setSubmitting(false);
    }
  };

  const goToPreview = () => {
    setStep(2);
    // Only scroll on explicit user action, not during typing
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToForm = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadPdf = async () => {
    if (!contractRef.current) return;
    setDownloading(true);
    try {
      await downloadContractPdf(contractRef.current, buildContractPdfFilename(data));
    } catch {
      alert('Failed to generate PDF');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="page" id="new-contract-page" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <PageHeader title="Create New Contract" subtitle="Fill out the form to generate the Company Device Agreement." />

      {/* Stepper */}
      <div className="stepper" style={{ marginBottom: '2rem' }}>
        {[
          { num: 1, label: 'Fill Form' },
          { num: 2, label: 'Preview & Generate PDF' },
        ].map((s) => (
          <div key={s.num} className={`stepper-step ${step >= s.num ? 'stepper-step--active' : ''} ${step > s.num ? 'stepper-step--done' : ''}`}>
            <div className="stepper-number">{step > s.num ? '✓' : s.num}</div>
            <span className="stepper-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ---- STEP 1: Fill Form ---- */}
      {step === 1 && (
        <div className="form-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Employee Info */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 'bold', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>Employee Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <FormInput label="Employee Name" value={data.employeeName} onChange={(v) => handleChange('employeeName', v)} placeholder="e.g. John Doe" />
              <FormInput label="Position" value={data.position} onChange={(v) => handleChange('position', v)} placeholder="e.g. Software Engineer" />
              <div className="form-group">
                <label>Department</label>
                <select
                  value={data.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Date Issued</label>
                <input type="date" value={data.dateIssued} onChange={(e) => handleChange('dateIssued', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Device Blocks — stable keys, no remounts */}
          <DeviceFormBlock key="laptop" title="Laptop" deviceKey="laptop" isPc={true} data={data.laptop} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="systemUnit" title="System Unit" deviceKey="systemUnit" isPc={true} data={data.systemUnit} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="monitorAndStand" title="Monitor and Monitor Stand" deviceKey="monitorAndStand" isPc={false} data={data.monitorAndStand} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="keyboard" title="Keyboard" deviceKey="keyboard" isPc={false} data={data.keyboard} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="mouse" title="Mouse" deviceKey="mouse" isPc={false} data={data.mouse} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="monitorStand" title="Monitor Stand" deviceKey="monitorStand" isPc={false} data={data.monitorStand} onDeviceChange={handleDeviceChange} />
          <DeviceFormBlock key="wifiDongle" title="WiFi Dongle" deviceKey="wifiDongle" isPc={false} data={data.wifiDongle} onDeviceChange={handleDeviceChange} />

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button className="btn btn--primary btn--lg" onClick={goToPreview}>
              Next: Preview →
            </button>
          </div>
        </div>
      )}

      {/* ---- STEP 2: Preview ---- */}
      {step === 2 && (
        <div>
          <div className="non-printable" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>Review Contract Preview</h3>
              <p className="text-muted">This preview shows exactly how the PDF will look. Empty fields remain blank.</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn--ghost" onClick={goToForm}>← Edit Form</button>
              <button
                className="btn btn--primary"
                onClick={handleDownloadPdf}
                disabled={downloading}
              >
                {downloading ? 'Generating PDF...' : 'Download PDF'}
              </button>
              <button
                className="btn btn--primary btn--lg"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? 'Saving...' : 'Save & Generate'}
              </button>
            </div>
          </div>

          {/* Contract preview — uses transform scale for visual fit only */}
          <div style={{ overflowX: 'auto' }}>
            <CompanyDeviceAgreementPrint ref={contractRef} data={data as DeviceAgreementData} />
          </div>
        </div>
      )}
    </div>
  );
}
