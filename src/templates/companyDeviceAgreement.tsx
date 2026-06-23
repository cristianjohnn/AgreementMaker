import { forwardRef } from 'react';
import type { DeviceAgreementData } from '../types';
import { LOGO_BASE64 } from '../utils/logoBase64';

export interface CompanyDeviceAgreementProps {
  data: DeviceAgreementData;
}

const A4_WIDTH = '210mm';
const A4_HEIGHT = '297mm';

export const CompanyDeviceAgreement = forwardRef<HTMLDivElement, CompanyDeviceAgreementProps>(
  ({ data }, ref) => {
    
    const blank = '_______________';
    const blankLong = '______________________';

    const empName = data.employeeName || blank;
    const pos = data.position || blank;
    const dept = data.department || blank;
    const date = data.dateIssued || blank;

    const { laptop, systemUnit, monitorAndStand, keyboard, mouse, monitorStand, wifiDongle } = data;

    return (
      <div ref={ref} className="flex flex-col gap-8 items-center bg-gray-200 py-8">
        
        {/* ========================================= PAGE 1 ========================================= */}
        <div 
          className="a4-page bg-white p-[20mm] box-border shadow-md"
          style={{ 
            width: A4_WIDTH, 
            height: A4_HEIGHT,
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '11pt',
            lineHeight: '1.3',
            overflow: 'hidden'
          }}
        >
          <div className="mb-4 flex justify-start">
            <img src={LOGO_BASE64} alt="Logo" className="h-10 object-contain" />
          </div>

          <h1 className="text-center font-bold text-[14pt] mb-4">COMPANY DEVICE AGREEMENT</h1>

          <div className="mb-2">
            This Company Device Agreement is entered into by and between:
          </div>

          <div className="mb-2">
            Company Name: <span className="font-bold underline">INSPIRE HOLDINGS INCORPORATED</span><br />
            Address: 11th Avenue corner 36th Street, Uptown Bonifacio, Bonifacio Global City
          </div>
          <div className="mb-2">and</div>
          
          <div className="grid grid-cols-[120px_1fr] gap-y-1 mb-4">
            <div>Employee Name:</div>
            <div className="underline font-bold">{empName}</div>
            <div>Position:</div>
            <div className="underline">{pos}</div>
            <div>Department:</div>
            <div className="underline">{dept}</div>
            <div>Date Issued:</div>
            <div className="underline">{date}</div>
          </div>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">PURPOSE</h2>
          <p className="mb-2 text-justify">
            The company is issuing the device(s) listed in this agreement for official work use. The employee accepts responsibility for proper use, care, and safekeeping of all issued company property.
          </p>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">EMPLOYEE RESPONSIBILITIES</h2>
          <p className="mb-1">The employee agrees to:</p>
          <ul className="list-disc pl-6 mb-2 space-y-0">
            <li>Use the device(s) for authorized company purposes only.</li>
            <li>Keep the device(s) secure and prevent theft, loss, or damage.</li>
            <li>Maintain passwords and protect confidential company data.</li>
            <li>Not install unauthorized software or applications.</li>
            <li>Report any issue, damage, loss, or theft immediately to IT or management.</li>
            <li>Return all device(s) in good condition upon request, resignation, termination, or transfer.</li>
          </ul>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">COMPANY RIGHTS</h2>
          <p className="mb-1">The company reserves the right to:</p>
          <ul className="list-disc pl-6 mb-2 space-y-0">
            <li>Monitor, inspect, or audit the device(s) when necessary.</li>
            <li>Install updates, security software, and restrictions.</li>
            <li>Retrieve the device(s) at any time for business needs.</li>
            <li>Hold the employee accountable for negligence, misuse, or unauthorized changes.</li>
          </ul>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">LOSS OR DAMAGE</h2>
          <p className="mb-2 text-justify">
            If any device is lost, damaged, or stolen due to negligence or misuse, the employee may be subject to disciplinary action or financial liability based on company policy.
          </p>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">BORROW POLICY</h2>
          <p className="mb-1 text-justify">
            The employee confirms receipt of the device(s) listed in this form and understands that all issued equipment remains the property of the company.
          </p>
          <p className="mb-1">The employee agrees to:</p>
          <ul className="list-disc pl-6 mb-2 space-y-0">
            <li>Need to fill up the form completely and accurately before release of the device(s).</li>
            <li>Use the device(s) for official company business only.</li>
            <li>Keep the device(s) safe, clean, and in good working condition.</li>
            <li>Not transfer, lend, or allow unauthorized persons to use the device(s).</li>
            <li>Report any damage, loss, or malfunction immediately.</li>
            <li>Return the device(s) upon request, resignation, termination, or transfer.</li>
          </ul>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">RETURN OF DEVICE</h2>
          <p className="mb-2 text-justify">
            The employee must return all issued device(s) with included accessories upon separation from the company or when requested. Failure to return company property may result in deductions or legal action as allowed by law and company policy.
          </p>

          <h2 className="font-bold text-[12pt] mt-4 mb-1 uppercase">ACKNOWLEDGMENT</h2>
          <p className="mb-4">
            I acknowledge that I received the device(s) listed below and understand my responsibilities under this agreement.
          </p>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div>
              <div className="flex mb-1"><span className="w-24">Employee:</span> <span className="border-b border-black flex-1"></span></div>
              <div className="flex mb-1"><span className="w-24">Signature:</span> <span className="border-b border-black flex-1"></span></div>
              <div className="flex mb-1"><span className="w-24">Name:</span> <span className="border-b border-black flex-1 text-center">{empName !== blank ? empName : ''}</span></div>
              <div className="flex"><span className="w-24">Date:</span> <span className="border-b border-black flex-1 text-center">{date !== blank ? date : ''}</span></div>
            </div>
            <div>
              <div className="flex mb-1"><span className="w-24">Issued By:</span> <span className="border-b border-black flex-1"></span></div>
              <div className="flex mb-1"><span className="w-24">Signature:</span> <span className="border-b border-black flex-1"></span></div>
              <div className="flex mb-1"><span className="w-24">Position:</span> <span className="border-b border-black flex-1"></span></div>
              <div className="flex"><span className="w-24">Date:</span> <span className="border-b border-black flex-1"></span></div>
            </div>
          </div>
        </div>

        {/* ========================================= PAGE 2 ========================================= */}
        <div 
          className="a4-page bg-white p-[20mm] box-border shadow-md"
          style={{ 
            width: A4_WIDTH, 
            height: A4_HEIGHT,
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '11pt',
            lineHeight: '1.4',
            overflow: 'hidden'
          }}
        >
          <div className="mb-6 flex justify-start">
            <img src={LOGO_BASE64} alt="Logo" className="h-10 object-contain" />
          </div>
          
          <h2 className="font-bold text-[12pt] mt-6 mb-2 uppercase">DEVICE DETAILS</h2>
          <p className="mb-6">Please check all items issued:</p>

          <div className="space-y-6">
            
            {/* Laptop */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{laptop.isIssued ? '✓' : ''}</div> 
                Laptop
              </h3>
              <div className="grid grid-cols-[140px_1fr] gap-y-1 pl-6">
                <div>Brand/Model:</div><div className="border-b border-black">{laptop.brandModel || blank}</div>
                <div>Name:</div><div className="border-b border-black">{laptop.name || blankLong}</div>
                <div className="col-span-2 mt-1">Specs:</div>
                <div className="col-span-2 grid grid-cols-[80px_1fr_80px_1fr] gap-y-1 pl-8">
                  <div>CPU:</div><div className="border-b border-black mr-4">{laptop.specs.cpu || blank}</div>
                  <div>Ram/Memory:</div><div className="border-b border-black">{laptop.specs.ram || blank}</div>
                  <div className="col-span-4 mt-1">Storage:</div>
                  <div></div><div className="col-span-3 flex gap-4 pl-4">
                    <span className="w-12">SSD:</span><span className="border-b border-black flex-1 mr-4">{laptop.specs.storageSsd || blank}</span>
                    <span className="w-12">HDD:</span><span className="border-b border-black flex-1">{laptop.specs.storageHdd || blank}</span>
                  </div>
                  <div>GPU:</div><div className="border-b border-black mr-4">{laptop.specs.gpu || blank}</div>
                  <div>Battery:</div><div className="border-b border-black">{laptop.specs.battery || blank}</div>
                  <div>Charger:</div><div className="border-b border-black mr-4">{laptop.specs.charger || blank}</div>
                </div>
                <div className="mt-1">Serial Number:</div><div className="border-b border-black mt-1">{laptop.serialNumber || blankLong}</div>
                <div>Asset Tag Number:</div><div className="border-b border-black">{laptop.assetTag || blank}</div>
                <div>Condition Upon Release:</div><div className="border-b border-black">{laptop.condition || blankLong}</div>
              </div>
            </div>

            {/* System Unit */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{systemUnit.isIssued ? '✓' : ''}</div> 
                System Unit
              </h3>
              <div className="grid grid-cols-[140px_1fr] gap-y-1 pl-6">
                <div>Brand/Model:</div><div className="border-b border-black">{systemUnit.brandModel || blank}</div>
                <div>Computer Name:</div><div className="border-b border-black">{systemUnit.name || blankLong}</div>
                <div className="col-span-2 mt-1">Specs:</div>
                <div className="col-span-2 grid grid-cols-[80px_1fr_80px_1fr] gap-y-1 pl-8">
                  <div>CPU:</div><div className="border-b border-black mr-4">{systemUnit.specs.cpu || blank}</div>
                  <div>Ram/Memory:</div><div className="border-b border-black">{systemUnit.specs.ram || blank}</div>
                  <div className="col-span-4 mt-1">Storage:</div>
                  <div></div><div className="col-span-3 flex gap-4 pl-4">
                    <span className="w-12">SSD:</span><span className="border-b border-black flex-1 mr-4">{systemUnit.specs.storageSsd || blank}</span>
                    <span className="w-12">HDD:</span><span className="border-b border-black flex-1">{systemUnit.specs.storageHdd || blank}</span>
                  </div>
                  <div>Wi-Fi/LAN:</div><div className="border-b border-black mr-4">{systemUnit.specs.wifiLan || blank}</div>
                  <div>GPU:</div><div className="border-b border-black">{systemUnit.specs.gpu || blank}</div>
                </div>
                <div className="mt-1">Serial Number:</div><div className="border-b border-black mt-1">{systemUnit.serialNumber || blankLong}</div>
                <div>Asset Tag Number:</div><div className="border-b border-black">{systemUnit.assetTag || blank}</div>
                <div>Condition Upon Release:</div><div className="border-b border-black">{systemUnit.condition || blankLong}</div>
              </div>
            </div>

            {/* Monitor and Monitor Stand */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{monitorAndStand.isIssued ? '✓' : ''}</div> 
                Monitor and Monitor Stand
              </h3>
              <div className="grid grid-cols-[160px_1fr] gap-y-1 pl-6">
                <div>Brand/Model:</div><div className="border-b border-black">{monitorAndStand.brandModel || blank}</div>
                <div>Serial Number:</div><div className="border-b border-black">{monitorAndStand.serialNumber || blankLong}</div>
                <div>Asset Tag Number:</div><div className="border-b border-black">{monitorAndStand.assetTag || blank}</div>
                <div>Condition Upon Release:</div><div className="border-b border-black">{monitorAndStand.condition || blankLong}</div>
              </div>
            </div>
            
          </div>
        </div>

        {/* ========================================= PAGE 3 ========================================= */}
        <div 
          className="a4-page bg-white p-[20mm] box-border shadow-md"
          style={{ 
            width: A4_WIDTH, 
            height: A4_HEIGHT,
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '11pt',
            lineHeight: '1.4',
            overflow: 'hidden'
          }}
        >
          <div className="mb-6 flex justify-start">
            <img src={LOGO_BASE64} alt="Logo" className="h-10 object-contain" />
          </div>

          <div className="space-y-6">

            {/* Keyboard */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{keyboard.isIssued ? '✓' : ''}</div> 
                Keyboard
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 pl-6">
                <div className="flex"><span className="w-[100px]">Brand/Model:</span><span className="border-b border-black flex-1">{keyboard.brandModel || blank}</span></div>
                <div className="flex"><span className="w-[100px]">Serial Number:</span><span className="border-b border-black flex-1">{keyboard.serialNumber || blank}</span></div>
                <div className="flex"><span className="w-[140px]">Asset Tag Number:</span><span className="border-b border-black flex-1">{keyboard.assetTag || blank}</span></div>
                <div className="flex"><span className="w-[170px]">Condition Upon Release:</span><span className="border-b border-black flex-1">{keyboard.condition || blank}</span></div>
              </div>
            </div>

            {/* Mouse */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{mouse.isIssued ? '✓' : ''}</div> 
                Mouse
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 pl-6">
                <div className="flex"><span className="w-[100px]">Brand/Model:</span><span className="border-b border-black flex-1">{mouse.brandModel || blank}</span></div>
                <div className="flex"><span className="w-[100px]">Serial Number:</span><span className="border-b border-black flex-1">{mouse.serialNumber || '__'}</span></div>
                <div className="flex"><span className="w-[140px]">Asset Tag Number:</span><span className="border-b border-black flex-1">{mouse.assetTag || blank}</span></div>
                <div className="flex"><span className="w-[170px]">Condition Upon Release:</span><span className="border-b border-black flex-1">{mouse.condition || blank}</span></div>
              </div>
            </div>

            {/* Monitor Stand */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{monitorStand.isIssued ? '✓' : ''}</div> 
                Monitor Stand
              </h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 pl-6">
                <div className="flex"><span className="w-[100px]">Brand/Model:</span><span className="border-b border-black flex-1">{monitorStand.brandModel || blank}</span></div>
                <div className="flex"><span className="w-[100px]">Serial Number:</span><span className="border-b border-black flex-1">{monitorStand.serialNumber || blank}</span></div>
                <div className="flex"><span className="w-[140px]">Asset Tag Number:</span><span className="border-b border-black flex-1">{monitorStand.assetTag || blank}</span></div>
                <div className="flex"><span className="w-[170px]">Condition Upon Release:</span><span className="border-b border-black flex-1">{monitorStand.condition || blank}</span></div>
              </div>
            </div>

            {/* WiFi Dongle */}
            <div>
              <h3 className="font-bold text-[11pt] mb-2 flex items-center gap-2">
                <div className="w-4 h-4 border border-black flex items-center justify-center text-xs font-bold">{wifiDongle.isIssued ? '✓' : ''}</div> 
                WiFi Dongle
              </h3>
              <div className="flex gap-4 pl-6 text-[10pt] whitespace-nowrap">
                <div className="flex flex-1"><span className="mr-2">Brand/Model:</span><span className="border-b border-black flex-1">{wifiDongle.brandModel || ''}</span></div>
                <div className="flex flex-1"><span className="mr-2">Serial Number:</span><span className="border-b border-black flex-1">{wifiDongle.serialNumber || ''}</span></div>
                <div className="flex flex-1"><span className="mr-2">Asset Tag Number:</span><span className="border-b border-black flex-1">{wifiDongle.assetTag || ''}</span></div>
                <div className="flex flex-1"><span className="mr-2">Condition Upon Release:</span><span className="border-b border-black flex-1">{wifiDongle.condition || ''}</span></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    );
  }
);
