// ============================================================
// ContractDocument – Renders the exact 3-page A4 agreement
// ============================================================
// This component is the ONLY place where the contract paper
// is rendered. It uses isolated CSS from contract-print.css
// and is completely immune to dark mode / app theme styles.
// ============================================================

import { forwardRef } from 'react';
import type { DeviceAgreementData } from '../types';
import { LOGO_BASE64 } from '../utils/logoBase64';
import '../styles/contract-print.css';

export interface ContractDocumentProps {
  data: DeviceAgreementData;
}

// Render a blank underline when a value is empty
function val(v: string | undefined): string {
  return v || '';
}

function InfoRow({ label, value, bold }: { label: string; value?: string; bold?: boolean }) {
  return (
    <>
      <span className="contract-info-label">{label}</span>
      <span className={`contract-info-value${bold ? ' contract-info-value--bold' : ''}`}>{val(value)}</span>
    </>
  );
}

function SigRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="contract-sig-row">
      <span className="contract-sig-label">{label}</span>
      <span className="contract-sig-line">{val(value)}</span>
    </div>
  );
}

const ContractDocument = forwardRef<HTMLDivElement, ContractDocumentProps>(
  ({ data }, ref) => {
    const { laptop, systemUnit, monitorAndStand, keyboard, mouse, monitorStand, wifiDongle } = data;

    return (
      <div ref={ref} className="contract-preview-wrapper">

        {/* ==================== PAGE 1 ==================== */}
        <div className="contract-page page-1">
          <div className="contract-logo">
            <img src={LOGO_BASE64} alt="Company Logo" />
          </div>

          <h1>COMPANY DEVICE AGREEMENT</h1>

          <p>This Company Device Agreement is entered into by and between:</p>

          <div className="contract-info-grid" style={{ marginBottom: '6pt' }}>
            <span className="contract-info-label">Company Name:</span>
            <span className="contract-info-value contract-info-value--bold">INSPIRE HOLDINGS INCORPORATED</span>
            <span className="contract-info-label">Address:</span>
            <span className="contract-info-value">11th Avenue corner 36th Street, Uptown Bonifacio, Bonifacio Global City</span>
          </div>

          <p>and</p>

          <div className="contract-info-grid" style={{ marginBottom: '8pt' }}>
            <InfoRow label="Employee Name:" value={data.employeeName} bold />
            <InfoRow label="Position:" value={data.position} />
            <InfoRow label="Department:" value={data.department} />
            <InfoRow label="Date Issued:" value={data.dateIssued} />
          </div>

          <h2>1. PURPOSE</h2>
          <p>
            The company is issuing the device(s) listed in this agreement for official work use.
            The employee accepts responsibility for proper use, care, and safekeeping of all issued company property.
          </p>

          <h2>2. EMPLOYEE RESPONSIBILITIES</h2>
          <p>The employee agrees to:</p>
          <ul>
            <li>Use the device(s) for authorized company purposes only.</li>
            <li>Keep the device(s) secure and prevent theft, loss, or damage.</li>
            <li>Maintain passwords and protect confidential company data.</li>
            <li>Not install unauthorized software or applications.</li>
            <li>Report any issue, damage, loss, or theft immediately to IT or management.</li>
            <li>Return all device(s) in good condition upon request, resignation, termination, or transfer.</li>
          </ul>

          <h2>3. COMPANY RIGHTS</h2>
          <p>The company reserves the right to:</p>
          <ul>
            <li>Monitor, inspect, or audit the device(s) when necessary.</li>
            <li>Install updates, security software, and restrictions.</li>
            <li>Retrieve the device(s) at any time for business needs.</li>
            <li>Hold the employee accountable for negligence, misuse, or unauthorized changes.</li>
          </ul>
        </div>

        {/* ==================== PAGE 2 ==================== */}
        <div className="contract-page page-2">
          <div className="contract-logo">
            <img src={LOGO_BASE64} alt="Company Logo" />
          </div>

          <h2>4. LOSS OR DAMAGE</h2>
          <p>
            If any device is lost, damaged, or stolen due to negligence or misuse, the employee may be subject to
            disciplinary action or financial liability based on company policy.
          </p>

          <h2>5. BORROW POLICY</h2>
          <p>
            The employee confirms receipt of the device(s) listed in this form and understands that all issued equipment
            remains the property of the company.
          </p>
          <p>The employee agrees to:</p>
          <ul>
            <li>Need to fill up the form completely and accurately before release of the device(s).</li>
            <li>Use the device(s) for official company business only.</li>
            <li>Keep the device(s) safe, clean, and in good working condition.</li>
            <li>Not transfer, lend, or allow unauthorized persons to use the device(s).</li>
            <li>Report any damage, loss, or malfunction immediately.</li>
            <li>Return the device(s) upon request, resignation, termination, or transfer.</li>
          </ul>

          <h2>6. RETURN OF DEVICE</h2>
          <p>
            The employee must return all issued device(s) with included accessories upon separation from the company or
            when requested. Failure to return company property may result in deductions or legal action as allowed by law
            and company policy.
          </p>

          <h2>ACKNOWLEDGMENT</h2>
          <p style={{ marginBottom: '12pt' }}>
            I acknowledge that I received the device(s) listed below and understand my responsibilities under this agreement.
          </p>

          <div className="contract-signatures">
            <div className="contract-sig-group">
              <SigRow label="Employee:" />
              <SigRow label="Signature:" />
              <SigRow label="Name:" value={data.employeeName} />
              <SigRow label="Date:" value={data.dateIssued} />
            </div>
            <div className="contract-sig-group">
              <SigRow label="Issued By:" />
              <SigRow label="Signature:" />
              <SigRow label="Position:" />
              <SigRow label="Date:" />
            </div>
          </div>
        </div>

        {/* ==================== PAGE 3 ==================== */}
        <div className="contract-page page-3">
          <div className="contract-logo">
            <img src={LOGO_BASE64} alt="Company Logo" />
          </div>

          <h2>DEVICE DETAILS</h2>
          <p style={{ marginBottom: '8pt' }}>Please check all items issued:</p>

          {/* ---- Laptop ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{laptop.isIssued ? '✓' : ''}</span>
              Laptop
            </div>
            <div className="contract-device-fields">
              <div className="contract-info-grid">
                <InfoRow label="Brand/Model:" value={laptop.brandModel} />
                <InfoRow label="Name:" value={laptop.name} />
              </div>
              <p style={{ margin: '2pt 0', fontWeight: 'normal' }}>Specs:</p>
              <div className="contract-specs-grid">
                <span className="contract-info-label">CPU:</span>
                <span className="contract-info-value">{val(laptop.specs.cpu)}</span>
                <span className="contract-info-label">Ram/Memory:</span>
                <span className="contract-info-value">{val(laptop.specs.ram)}</span>
              </div>
              <div style={{ paddingLeft: '10pt', marginTop: '2pt' }}>
                <span>Storage:</span>
                <div className="contract-storage-row" style={{ paddingLeft: '0', gridColumn: 'auto' }}>
                  <div className="contract-storage-item">
                    <span className="contract-info-label">SSD:</span>
                    <span className="contract-info-value">{val(laptop.specs.storageSsd)}</span>
                  </div>
                  <div className="contract-storage-item">
                    <span className="contract-info-label">HDD:</span>
                    <span className="contract-info-value">{val(laptop.specs.storageHdd)}</span>
                  </div>
                </div>
              </div>
              <div className="contract-specs-grid">
                <span className="contract-info-label">GPU:</span>
                <span className="contract-info-value">{val(laptop.specs.gpu)}</span>
                <span className="contract-info-label">Battery:</span>
                <span className="contract-info-value">{val(laptop.specs.battery)}</span>
                <span className="contract-info-label">Charger:</span>
                <span className="contract-info-value">{val(laptop.specs.charger)}</span>
                <span></span><span></span>
              </div>
              <div className="contract-info-grid" style={{ marginTop: '2pt' }}>
                <InfoRow label="Serial Number:" value={laptop.serialNumber} />
                <InfoRow label="Asset Tag Number:" value={laptop.assetTag} />
                <InfoRow label="Condition Upon Release:" value={laptop.condition} />
              </div>
            </div>
          </div>

          {/* ---- System Unit ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{systemUnit.isIssued ? '✓' : ''}</span>
              System Unit
            </div>
            <div className="contract-device-fields">
              <div className="contract-info-grid">
                <InfoRow label="Brand/Model:" value={systemUnit.brandModel} />
                <InfoRow label="Computer Name:" value={systemUnit.name} />
              </div>
              <p style={{ margin: '2pt 0', fontWeight: 'normal' }}>Specs:</p>
              <div className="contract-specs-grid">
                <span className="contract-info-label">CPU:</span>
                <span className="contract-info-value">{val(systemUnit.specs.cpu)}</span>
                <span className="contract-info-label">Ram/Memory:</span>
                <span className="contract-info-value">{val(systemUnit.specs.ram)}</span>
              </div>
              <div style={{ paddingLeft: '10pt', marginTop: '2pt' }}>
                <span>Storage:</span>
                <div className="contract-storage-row" style={{ paddingLeft: '0', gridColumn: 'auto' }}>
                  <div className="contract-storage-item">
                    <span className="contract-info-label">SSD:</span>
                    <span className="contract-info-value">{val(systemUnit.specs.storageSsd)}</span>
                  </div>
                  <div className="contract-storage-item">
                    <span className="contract-info-label">HDD:</span>
                    <span className="contract-info-value">{val(systemUnit.specs.storageHdd)}</span>
                  </div>
                </div>
              </div>
              <div className="contract-specs-grid">
                <span className="contract-info-label">Wi-Fi/LAN:</span>
                <span className="contract-info-value">{val(systemUnit.specs.wifiLan)}</span>
                <span className="contract-info-label">GPU:</span>
                <span className="contract-info-value">{val(systemUnit.specs.gpu)}</span>
              </div>
              <div className="contract-info-grid" style={{ marginTop: '2pt' }}>
                <InfoRow label="Serial Number:" value={systemUnit.serialNumber} />
                <InfoRow label="Asset Tag Number:" value={systemUnit.assetTag} />
                <InfoRow label="Condition Upon Release:" value={systemUnit.condition} />
              </div>
            </div>
          </div>

          {/* ---- Monitor and Monitor Stand ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{monitorAndStand.isIssued ? '✓' : ''}</span>
              Monitor and Monitor Stand
            </div>
            <div className="contract-device-fields">
              <div className="contract-info-grid">
                <InfoRow label="Brand/Model:" value={monitorAndStand.brandModel} />
                <InfoRow label="Serial Number:" value={monitorAndStand.serialNumber} />
                <InfoRow label="Asset Tag Number:" value={monitorAndStand.assetTag} />
                <InfoRow label="Condition Upon Release:" value={monitorAndStand.condition} />
              </div>
            </div>
          </div>

          {/* ---- Keyboard ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{keyboard.isIssued ? '✓' : ''}</span>
              Keyboard
            </div>
            <div className="contract-compact-device">
              <div className="contract-compact-field">
                <span className="contract-info-label">Brand/Model:</span>
                <span className="contract-info-value">{val(keyboard.brandModel)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Serial Number:</span>
                <span className="contract-info-value">{val(keyboard.serialNumber)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Asset Tag Number:</span>
                <span className="contract-info-value">{val(keyboard.assetTag)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Condition Upon Release:</span>
                <span className="contract-info-value">{val(keyboard.condition)}</span>
              </div>
            </div>
          </div>

          {/* ---- Mouse ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{mouse.isIssued ? '✓' : ''}</span>
              Mouse
            </div>
            <div className="contract-compact-device">
              <div className="contract-compact-field">
                <span className="contract-info-label">Brand/Model:</span>
                <span className="contract-info-value">{val(mouse.brandModel)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Serial Number:</span>
                <span className="contract-info-value">{val(mouse.serialNumber)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Asset Tag Number:</span>
                <span className="contract-info-value">{val(mouse.assetTag)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Condition Upon Release:</span>
                <span className="contract-info-value">{val(mouse.condition)}</span>
              </div>
            </div>
          </div>

          {/* ---- Monitor Stand ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{monitorStand.isIssued ? '✓' : ''}</span>
              Monitor Stand
            </div>
            <div className="contract-compact-device">
              <div className="contract-compact-field">
                <span className="contract-info-label">Brand/Model:</span>
                <span className="contract-info-value">{val(monitorStand.brandModel)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Serial Number:</span>
                <span className="contract-info-value">{val(monitorStand.serialNumber)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Asset Tag Number:</span>
                <span className="contract-info-value">{val(monitorStand.assetTag)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Condition Upon Release:</span>
                <span className="contract-info-value">{val(monitorStand.condition)}</span>
              </div>
            </div>
          </div>

          {/* ---- WiFi Dongle ---- */}
          <div className="contract-device-section">
            <div className="contract-device-header">
              <span className="contract-checkbox">{wifiDongle.isIssued ? '✓' : ''}</span>
              WiFi Dongle
            </div>
            <div className="contract-compact-device">
              <div className="contract-compact-field">
                <span className="contract-info-label">Brand/Model:</span>
                <span className="contract-info-value">{val(wifiDongle.brandModel)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Serial Number:</span>
                <span className="contract-info-value">{val(wifiDongle.serialNumber)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Asset Tag Number:</span>
                <span className="contract-info-value">{val(wifiDongle.assetTag)}</span>
              </div>
              <div className="contract-compact-field">
                <span className="contract-info-label">Condition Upon Release:</span>
                <span className="contract-info-value">{val(wifiDongle.condition)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }
);

export default ContractDocument;
