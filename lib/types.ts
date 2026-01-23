// lib/types.ts
export interface Scholarship {
  id: string;
  title: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  category: string;
  url: string;
  source: string;
  description: string;
  aiMatchScore?: number;
  aiVerified?: boolean; 
  createdAt: string;
}

export interface FilterState {
  search: string;
  category: string;
  minAmount: number;
  maxAmount: number;
  deadline: string;
}

export interface SavedScholarship extends Scholarship {
  savedAt: string;
  notes?: string;
}