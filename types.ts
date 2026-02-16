
export enum InspectionStatus {
  COMPLETED = 'COMPLETED',
  PENDING = 'PENDING',
  WARNING = 'WARNING'
}

export interface Unit {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: InspectionStatus;
  lastInspection?: string;
}

export interface ItemResult {
  status: 'ok' | 'fail' | null;
  comment: string;
}

export interface InspectionResult {
  unitId: string;
  unitName: string;
  date: string;
  inspector: string;
  score: number;
  items: Record<string, { label: string; result: ItemResult }>;
  globalComment: string;
}

export interface HistoryRecord {
  id: string;
  unitName: string;
  date: string;
  score: number;
  inspector: string;
  status: 'passed' | 'needs_treatment' | 'excellent';
}

export type View = 'DASHBOARD' | 'INSPECTION' | 'HISTORY' | 'PROFILE' | 'SUMMARY';
