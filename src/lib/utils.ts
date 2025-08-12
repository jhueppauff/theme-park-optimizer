import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { CrowdLevel } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getCrowdLevelColor = (level: CrowdLevel): string => {
  switch (level) {
    case 'very-low': return 'bg-green-100 text-green-800 border-green-200';
    case 'low': return 'bg-green-50 text-green-700 border-green-100';
    case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    case 'high': return 'bg-orange-50 text-orange-700 border-orange-100';
    case 'very-high': return 'bg-red-50 text-red-700 border-red-100';
  }
};

export const getCrowdLevelText = (level: CrowdLevel): string => {
  switch (level) {
    case 'very-low': return 'Very Low';
    case 'low': return 'Low';
    case 'medium': return 'Moderate';
    case 'high': return 'High';
    case 'very-high': return 'Very High';
  }
};

export const getConfidenceColor = (confidence: number): string => {
  if (confidence >= 0.8) return 'text-green-600';
  if (confidence >= 0.6) return 'text-yellow-600';
  return 'text-red-600';
};

export const formatDateRange = (start: string, end: string): string => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  
  const startFormat = startDate.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
  
  const endFormat = endDate.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
  
  return `${startFormat} - ${endFormat}`;
};