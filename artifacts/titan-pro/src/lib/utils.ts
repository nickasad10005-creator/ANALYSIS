import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number | undefined | null): string {
  if (num === undefined || num === null) return '0';
  return num.toLocaleString('id-ID');
}

export function formatCompactNumber(num: number | undefined | null): string {
  if (num === undefined || num === null) return '0';
  return Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(num);
}

export function formatPercent(num: number | undefined | null): string {
  if (num === undefined || num === null) return '0%';
  return `${num.toFixed(2).replace('.', ',')}%`;
}
