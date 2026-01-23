// lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAmount(amount: string): number {
  // Extract number from "$5,000" or "5000" or "$5K"
  const cleaned = amount.replace(/[$,K]/g, '');
  const num = parseFloat(cleaned);
  if (amount.includes('K')) return num * 1000;
  return num;
}

export function getDaysUntilDeadline(deadline: string): number {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getUrgencyLevel(days: number): 'critical' | 'warning' | 'safe' {
  if (days <= 7) return 'critical';
  if (days <= 30) return 'warning';
  return 'safe';
}