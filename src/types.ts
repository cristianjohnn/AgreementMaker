export interface DeviceFields {
  brandModel: string;
  serialNumber: string;
  assetTag: string;
  condition: string;
}

export interface PCFields extends DeviceFields {
  name: string; // "Name:" or "Computer Name:"
  specs: {
    cpu: string;
    ram: string;
    storageSsd: string;
    storageHdd: string;
    gpu: string;
    wifiLan?: string; // For System Unit
    battery?: string; // For Laptop
    charger?: string; // For Laptop
  };
}

export interface DeviceAgreementData {
  id: string;
  createdAt: string;
  
  employeeName: string;
  position: string;
  department: string;
  dateIssued: string;

  // Items
  laptop: PCFields & { isIssued: boolean };
  systemUnit: PCFields & { isIssued: boolean };
  monitorAndStand: DeviceFields & { isIssued: boolean };
  keyboard: DeviceFields & { isIssued: boolean };
  mouse: DeviceFields & { isIssued: boolean };
  monitorStand: DeviceFields & { isIssued: boolean };
  wifiDongle: DeviceFields & { isIssued: boolean };
}
