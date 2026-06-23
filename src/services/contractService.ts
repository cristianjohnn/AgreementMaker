import { v4 as uuidv4 } from 'uuid';
import type { DeviceAgreementData } from '../types';

const STORAGE_KEY = 'agreementmaker_contracts';

function getStored(): DeviceAgreementData[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setStored(data: DeviceAgreementData[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const contractService = {
  async getAll(): Promise<DeviceAgreementData[]> {
    return getStored().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async getById(id: string): Promise<DeviceAgreementData | undefined> {
    return getStored().find((c) => c.id === id);
  },

  async create(data: Omit<DeviceAgreementData, 'id' | 'createdAt'>): Promise<DeviceAgreementData> {
    const newContract: DeviceAgreementData = {
      ...data,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    
    const all = getStored();
    all.push(newContract);
    setStored(all);
    
    return newContract;
  },

  async delete(id: string): Promise<void> {
    const all = getStored();
    setStored(all.filter((c) => c.id !== id));
  }
};
