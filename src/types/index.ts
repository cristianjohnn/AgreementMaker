// ============================================================
// AgreementMaker – Shared TypeScript Models
// ============================================================
// These interfaces are the single source of truth for data shapes
// used across components, services, and utilities.
// ============================================================

/** Represents a company employee who may be assigned devices. */
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  employeeNumber: string;
  phone?: string;
  hireDate: string;       // ISO 8601 date string
  status: 'active' | 'inactive' | 'on-leave';
  createdAt: string;      // ISO 8601
  updatedAt: string;      // ISO 8601
}

/** Represents a physical asset (device) that can be assigned to employees. */
export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  brand: string;
  model: string;
  serialNumber: string;
  assetTag: string;
  condition: AssetCondition;
  purchaseDate: string;   // ISO 8601
  purchasePrice: number;
  warrantyExpiry?: string; // ISO 8601
  notes?: string;
  status: 'available' | 'assigned' | 'maintenance' | 'retired';
  assignedTo?: string;    // Employee ID
  createdAt: string;
  updatedAt: string;
}

/** A single line-item within a contract, linking an asset to an employee. */
export interface ContractItem {
  id: string;
  assetId: string;
  assetName: string;
  assetTag: string;
  serialNumber: string;
  condition: AssetCondition;
  notes?: string;
}

/** A device agreement contract between the company and an employee. */
export interface Contract {
  id: string;
  contractNumber: string;
  employeeId: string;
  employeeName: string;
  department: string;
  items: ContractItem[];
  status: ContractStatus;
  issuedDate: string;     // ISO 8601
  returnDate?: string;    // ISO 8601
  agreementText: string;
  signedByEmployee: boolean;
  signedByAdmin: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ---- Enums / Union Types ----

export type AssetType =
  | 'laptop'
  | 'desktop'
  | 'monitor'
  | 'keyboard'
  | 'mouse'
  | 'headset'
  | 'phone'
  | 'tablet'
  | 'charger'
  | 'other';

export type AssetCondition =
  | 'new'
  | 'excellent'
  | 'good'
  | 'fair'
  | 'poor';

export type ContractStatus =
  | 'draft'
  | 'active'
  | 'returned'
  | 'void';

// ---- Helper / Utility Types ----

/** Generic paginated response shape for future API integration. */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Generic service response wrapper. */
export interface ServiceResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/** Form data types used by create/edit forms (omit auto-generated fields). */
export type CreateEmployeeData = Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateAssetData = Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateContractData = Omit<Contract, 'id' | 'contractNumber' | 'createdAt' | 'updatedAt'>;
