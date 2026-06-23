import { forwardRef } from 'react';
import type { DeviceAgreementData, DeviceFields, PCFields } from '../types';
import logoBase64 from '../utils/logoBase64';
import '../styles/print.css';

export interface CompanyDeviceAgreementPrintProps {
  data: DeviceAgreementData;
}

function val(v: string | undefined): string {
  return v || '';
}

function PrintLogo() {
  return (
    <div className="print-logo-wrap">
      <img src={logoBase64} alt="Company Logo" className="print-logo" />
    </div>
  );
}

function FieldLine({ value, bold }: { value?: string; bold?: boolean }) {
  return (
    <span className="field-line">
      <span className={`field-value${bold ? ' field-value--bold' : ''}`}>{val(value)}</span>
    </span>
  );
}

function InfoRow({ label, value, bold }: { label: string; value?: string; bold?: boolean }) {
  return (
    <>
      <span className="print-label">{label}</span>
      <FieldLine value={value} bold={bold} />
    </>
  );
}

function SigCell({ label, value }: { label: string; value?: string }) {
  return (
    <div className="sig-cell">
      <span className="print-label">{label}</span>
      <FieldLine value={value} />
    </div>
  );
}

function DeviceFieldRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="print-field-row">
      <span className="print-label">{label}</span>
      <FieldLine value={value} />
    </div>
  );
}

function SpecField({ label, value }: { label: string; value?: string }) {
  return (
    <>
      <span className="print-label">{label}</span>
      <FieldLine value={value} />
    </>
  );
}

function PCDeviceSection({
  title,
  nameLabel,
  device,
}: {
  title: string;
  nameLabel: string;
  device: PCFields & { isIssued: boolean };
}) {
  return (
    <div className="print-device-section">
      <div className="print-device-header">
        <span className="print-checkbox">{device.isIssued ? '✓' : ''}</span>
        {title}
      </div>
      <div className="print-device-fields">
        <DeviceFieldRow label="Brand/Model:" value={device.brandModel} />
        <DeviceFieldRow label={nameLabel} value={device.name} />
        <p style={{ margin: '1pt 0', fontWeight: 'normal' }}>Specs:</p>
        <div className="print-specs-grid">
          <SpecField label="CPU:" value={device.specs.cpu} />
          <SpecField label="Ram/Memory:" value={device.specs.ram} />
        </div>
        <div className="print-storage-row">
          <span>Storage:</span>
        </div>
        <div className="print-storage-row">
          <div className="print-storage-item">
            <span className="print-label">SSD:</span>
            <FieldLine value={device.specs.storageSsd} />
          </div>
          <div className="print-storage-item">
            <span className="print-label">HDD:</span>
            <FieldLine value={device.specs.storageHdd} />
          </div>
        </div>
        {title === 'System Unit' ? (
          <div className="print-specs-grid">
            <SpecField label="Wi-Fi/LAN:" value={device.specs.wifiLan} />
            <SpecField label="GPU:" value={device.specs.gpu} />
          </div>
        ) : (
          <div className="print-specs-grid">
            <SpecField label="GPU:" value={device.specs.gpu} />
            <SpecField label="Battery:" value={device.specs.battery} />
            <SpecField label="Charger:" value={device.specs.charger} />
            <span />
            <span />
          </div>
        )}
        <DeviceFieldRow label="Serial Number:" value={device.serialNumber} />
        <DeviceFieldRow label="Asset Tag Number:" value={device.assetTag} />
        <DeviceFieldRow label="Condition Upon Release:" value={device.condition} />
      </div>
    </div>
  );
}

function SimpleDeviceSection({
  title,
  device,
}: {
  title: string;
  device: DeviceFields & { isIssued: boolean };
}) {
  return (
    <div className="print-device-section">
      <div className="print-device-header">
        <span className="print-checkbox">{device.isIssued ? '✓' : ''}</span>
        {title}
      </div>
      <div className="print-device-fields">
        <DeviceFieldRow label="Brand/Model:" value={device.brandModel} />
        <DeviceFieldRow label="Serial Number:" value={device.serialNumber} />
        <DeviceFieldRow label="Asset Tag Number:" value={device.assetTag} />
        <DeviceFieldRow label="Condition Upon Release:" value={device.condition} />
      </div>
    </div>
  );
}

const EMPLOYEE_RESPONSIBILITIES = [
  'Use the device(s) for authorized company purposes only.',
  'Keep the device(s) secure and prevent theft, loss, or damage.',
  'Maintain passwords and protect confidential company data.',
  'Not install unauthorized software or applications.',
  'Report any issue, damage, loss, or theft immediately to IT or management.',
  'Return all device(s) in good condition upon request, resignation, termination, or transfer.',
];

const BORROW_POLICY_ITEMS = [
  'Need to fill up the form completely and accurately before release of the device(s).',
  'Use the device(s) for official company business only.',
  'Keep the device(s) safe, clean, and in good working condition.',
  'Not transfer, lend, or allow unauthorized persons to use the device(s).',
  'Report any damage, loss, or malfunction immediately.',
  'Return the device(s) upon request, resignation, termination, or transfer.',
];

const COMPANY_RIGHTS_ITEMS = [
  'Monitor, inspect, or audit the device(s) when necessary.',
  'Install updates, security software, and restrictions.',
  'Retrieve the device(s) at any time for business needs.',
  'Hold the employee accountable for negligence, misuse, or unauthorized changes.',
];

const CompanyDeviceAgreementPrint = forwardRef<HTMLDivElement, CompanyDeviceAgreementPrintProps>(
  ({ data }, ref) => {
    const { laptop, systemUnit, monitorAndStand, keyboard, mouse, monitorStand, wifiDongle } = data;

    return (
      <div ref={ref} className="print-preview-wrapper">
        <div className="print-document">
          {/* PAGE 1 */}
          <div className="a4-page">
            <PrintLogo />

            <h1>COMPANY DEVICE AGREEMENT</h1>

            <p>This Company Device Agreement is entered into by and between:</p>

            <div className="print-info-grid" style={{ marginBottom: '6pt' }}>
              <span className="print-label">Company Name:</span>
              <FieldLine value="INSPIRE HOLDINGS INCORPORATED" bold />
              <span className="print-label">Address:</span>
              <FieldLine value="11th Avenue corner 36th Street, Uptown Bonifacio, Bonifacio Global City" />
            </div>

            <p>and</p>

            <div className="print-info-grid" style={{ marginBottom: '8pt' }}>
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
            <ul className="print-bullets">
              {EMPLOYEE_RESPONSIBILITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>3. COMPANY RIGHTS</h2>
            <p>The company reserves the right to:</p>
            <ul className="print-bullets">
              {COMPANY_RIGHTS_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* PAGE 2 */}
          <div className="a4-page">
            <PrintLogo />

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
            <ul className="print-bullets">
              {BORROW_POLICY_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>6. RETURN OF DEVICE</h2>
            <p>
              The employee must return all issued device(s) with included accessories upon separation from the company or
              when requested. Failure to return company property may result in deductions or legal action as allowed by law
              and company policy.
            </p>

            <hr className="print-ack-separator" />

            <h2 className="print-ack-heading">ACKNOWLEDGMENT</h2>
            <p style={{ marginBottom: '10pt' }}>
              I acknowledge that I received the device(s) listed below and understand my responsibilities under this agreement.
            </p>

            <div className="signature-grid">
              <SigCell label="Employee:" />
              <SigCell label="Signature:" />
              <SigCell label="Name:" value={data.employeeName} />
              <SigCell label="Date:" value={data.dateIssued} />
              <SigCell label="Issued By:" />
              <SigCell label="Signature:" />
              <SigCell label="Position:" />
              <SigCell label="Date:" />
            </div>
          </div>

          {/* PAGE 3 */}
          <div className="a4-page page-device-details">
            <PrintLogo />

            <h2>DEVICE DETAILS</h2>
            <p style={{ marginBottom: '6pt' }}>Please check all items issued:</p>

            <div className="print-device-columns">
              <div>
                <PCDeviceSection title="Laptop" nameLabel="Name:" device={laptop} />
                <PCDeviceSection title="System Unit" nameLabel="Computer Name:" device={systemUnit} />
              </div>
              <div>
                <SimpleDeviceSection title="Monitor and Monitor Stand" device={monitorAndStand} />
                <SimpleDeviceSection title="Keyboard" device={keyboard} />
                <SimpleDeviceSection title="Mouse" device={mouse} />
                <SimpleDeviceSection title="Monitor Stand" device={monitorStand} />
                <SimpleDeviceSection title="WiFi Dongle" device={wifiDongle} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CompanyDeviceAgreementPrint.displayName = 'CompanyDeviceAgreementPrint';

export default CompanyDeviceAgreementPrint;
