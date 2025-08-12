import { Attraction, QueueTime, CrowdLevel } from '@/types';

// Sample attractions data for various parks
export const getAttractionsForPark = (parkName: string): Attraction[] => {
  const normalizedName = parkName.toLowerCase();
  
  // Europa-Park attractions
  if (normalizedName.includes('europa') || normalizedName.includes('europapark')) {
    return [
      {
        id: 'silver-star',
        name: 'Silver Star',
        type: 'roller-coaster',
        minHeight: 130,
        duration: 3,
        description: 'Hypercoaster with 73m height',
        popularity: 'very-high'
      },
      {
        id: 'blue-fire',
        name: 'blue fire Megacoaster',
        type: 'roller-coaster',
        minHeight: 125,
        duration: 2,
        description: 'Launch coaster with inversions',
        popularity: 'very-high'
      },
      {
        id: 'wodan',
        name: 'Wodan - Timburcoaster',
        type: 'roller-coaster',
        minHeight: 120,
        duration: 3,
        description: 'Wooden coaster through the forest',
        popularity: 'high'
      },
      {
        id: 'pirates-in-batavia',
        name: 'Pirates in Batavia',
        type: 'dark-ride',
        duration: 12,
        description: 'Boat ride through pirate scenes',
        popularity: 'high'
      },
      {
        id: 'arthur',
        name: 'Arthur - The Ride',
        type: 'dark-ride',
        minHeight: 100,
        duration: 6,
        description: 'Indoor coaster with 4D elements',
        popularity: 'high'
      }
    ];
  }
  
  // Phantasialand attractions
  if (normalizedName.includes('phantasia')) {
    return [
      {
        id: 'taron',
        name: 'Taron',
        type: 'roller-coaster',
        minHeight: 130,
        duration: 3,
        description: 'Multi-launch coaster in Klugheim',
        popularity: 'very-high'
      },
      {
        id: 'fly',
        name: 'F.L.Y.',
        type: 'roller-coaster',
        minHeight: 135,
        duration: 4,
        description: 'Flying coaster in Rookburgh',
        popularity: 'very-high'
      },
      {
        id: 'black-mamba',
        name: 'Black Mamba',
        type: 'roller-coaster',
        minHeight: 140,
        duration: 2,
        description: 'Inverted coaster in Deep in Africa',
        popularity: 'high'
      },
      {
        id: 'chiapas',
        name: 'Chiapas',
        type: 'water-ride',
        minHeight: 100,
        duration: 8,
        description: 'Log flume with backwards elements',
        popularity: 'high'
      },
      {
        id: 'temple-of-the-night-hawk',
        name: 'Temple of the Night Hawk',
        type: 'roller-coaster',
        duration: 3,
        description: 'Indoor coaster in complete darkness',
        popularity: 'medium'
      }
    ];
  }
  
  // Disneyland Paris attractions
  if (normalizedName.includes('disneyland') && normalizedName.includes('paris')) {
    return [
      {
        id: 'hyperspace-mountain',
        name: 'Hyperspace Mountain',
        type: 'roller-coaster',
        minHeight: 132,
        duration: 3,
        description: 'Indoor space coaster',
        popularity: 'very-high'
      },
      {
        id: 'big-thunder-mountain',
        name: 'Big Thunder Mountain',
        type: 'roller-coaster',
        minHeight: 102,
        duration: 4,
        description: 'Mine train coaster',
        popularity: 'high'
      },
      {
        id: 'pirates-caribbean',
        name: 'Pirates of the Caribbean',
        type: 'dark-ride',
        duration: 15,
        description: 'Classic boat ride',
        popularity: 'high'
      },
      {
        id: 'phantom-manor',
        name: 'Phantom Manor',
        type: 'dark-ride',
        duration: 8,
        description: 'Haunted mansion experience',
        popularity: 'medium'
      }
    ];
  }
  
  // Default attractions for unknown parks
  return [
    {
      id: 'main-coaster',
      name: 'Main Roller Coaster',
      type: 'roller-coaster',
      minHeight: 130,
      duration: 3,
      description: 'The park\'s signature coaster',
      popularity: 'very-high'
    },
    {
      id: 'family-ride',
      name: 'Family Adventure',
      type: 'family-ride',
      minHeight: 100,
      duration: 5,
      description: 'Fun for the whole family',
      popularity: 'high'
    },
    {
      id: 'water-ride',
      name: 'Water Adventure',
      type: 'water-ride',
      minHeight: 110,
      duration: 6,
      description: 'Splash-filled water ride',
      popularity: 'medium'
    },
    {
      id: 'dark-ride',
      name: 'Indoor Experience',
      type: 'dark-ride',
      duration: 8,
      description: 'Immersive indoor attraction',
      popularity: 'medium'
    }
  ];
};

// Generate queue times for attractions based on crowd level and time of day
export const generateQueueTimes = (
  attractions: Attraction[], 
  date: string, 
  crowdLevel: CrowdLevel
): QueueTime[] => {
  const queueTimes: QueueTime[] = [];
  
  // Base multipliers for crowd levels
  const crowdMultipliers = {
    'very-low': 0.2,
    'low': 0.4,
    'medium': 1.0,
    'high': 1.8,
    'very-high': 2.5
  };
  
  // Popularity multipliers
  const popularityMultipliers = {
    'low': 0.5,
    'medium': 1.0,
    'high': 1.5,
    'very-high': 2.0
  };
  
  // Time of day patterns (hour -> multiplier)
  const timeMultipliers: { [key: string]: number } = {
    '09:00': 0.3, '10:00': 0.6, '11:00': 0.9, '12:00': 1.2,
    '13:00': 1.0, '14:00': 1.1, '15:00': 1.3, '16:00': 1.5,
    '17:00': 1.2, '18:00': 0.9, '19:00': 0.7, '20:00': 0.5
  };
  
  const baseMultiplier = crowdMultipliers[crowdLevel];
  
  Object.keys(timeMultipliers).forEach(time => {
    attractions.forEach(attraction => {
      // Base wait time varies by attraction type
      let baseWait = 15;
      if (attraction.type === 'roller-coaster') baseWait = 25;
      if (attraction.type === 'dark-ride') baseWait = 20;
      if (attraction.type === 'water-ride') baseWait = 18;
      if (attraction.type === 'show') baseWait = 5;
      
      const popularityMult = popularityMultipliers[attraction.popularity];
      const timeMult = timeMultipliers[time];
      
      const estimatedWait = Math.round(
        baseWait * baseMultiplier * popularityMult * timeMult
      );
      
      queueTimes.push({
        attractionId: attraction.id,
        date,
        time,
        estimatedWaitMinutes: Math.max(5, estimatedWait), // Minimum 5 minutes
        crowdLevel
      });
    });
  });
  
  return queueTimes;
};

export const getAttractionTypeIcon = (type: string): string => {
  switch (type) {
    case 'roller-coaster': return '🎢';
    case 'dark-ride': return '🏰';
    case 'water-ride': return '🌊';
    case 'family-ride': return '🎠';
    case 'thrill-ride': return '⚡';
    case 'show': return '🎭';
    case 'experience': return '✨';
    default: return '🎯';
  }
};

export const getWaitTimeColor = (waitMinutes: number): string => {
  if (waitMinutes <= 15) return 'text-green-600 bg-green-50';
  if (waitMinutes <= 30) return 'text-yellow-600 bg-yellow-50';
  if (waitMinutes <= 60) return 'text-orange-600 bg-orange-50';
  return 'text-red-600 bg-red-50';
};