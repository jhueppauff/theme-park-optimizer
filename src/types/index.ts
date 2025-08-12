export interface Park {
  id: string;
  name: string;
  location: string;
  country: string;
  latitude: number;
  longitude: number;
  website?: string;
  addedAt: string;
}

export interface Holiday {
  name: string;
  date: string;
  type: 'public' | 'school' | 'cultural' | 'religious';
  impact: 'low' | 'medium' | 'high' | 'very-high';
  country: string;
  region?: string;
}

export interface CrowdPrediction {
  date: string;
  level: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  confidence: number;
  reasons: string[];
  holidays: Holiday[];
}

export interface TimeRecommendation {
  parkId: string;
  period: {
    start: string;
    end: string;
  };
  averageCrowdLevel: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  confidence: number;
  highlights: string[];
  warnings: string[];
}

export type CrowdLevel = 'very-low' | 'low' | 'medium' | 'high' | 'very-high';