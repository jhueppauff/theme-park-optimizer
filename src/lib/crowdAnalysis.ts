import { Holiday, CrowdPrediction, TimeRecommendation } from '../types';

// Sample holiday data for different countries
const HOLIDAYS_DB: Record<string, Holiday[]> = {
  'US': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'US' },
    { name: 'Martin Luther King Jr. Day', date: '2024-01-15', type: 'public', impact: 'medium', country: 'US' },
    { name: 'Presidents Day', date: '2024-02-19', type: 'public', impact: 'medium', country: 'US' },
    { name: 'Spring Break', date: '2024-03-11', type: 'school', impact: 'very-high', country: 'US', region: 'varies' },
    { name: 'Memorial Day', date: '2024-05-27', type: 'public', impact: 'high', country: 'US' },
    { name: 'Independence Day', date: '2024-07-04', type: 'public', impact: 'very-high', country: 'US' },
    { name: 'Labor Day', date: '2024-09-02', type: 'public', impact: 'high', country: 'US' },
    { name: 'Columbus Day', date: '2024-10-14', type: 'public', impact: 'medium', country: 'US' },
    { name: 'Thanksgiving', date: '2024-11-28', type: 'public', impact: 'high', country: 'US' },
    { name: 'Christmas Day', date: '2024-12-25', type: 'public', impact: 'high', country: 'US' },
  ],
  'FR': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'FR' },
    { name: 'Easter Monday', date: '2024-04-01', type: 'public', impact: 'high', country: 'FR' },
    { name: 'May Day', date: '2024-05-01', type: 'public', impact: 'high', country: 'FR' },
    { name: 'Victory in Europe Day', date: '2024-05-08', type: 'public', impact: 'medium', country: 'FR' },
    { name: 'Ascension Day', date: '2024-05-09', type: 'public', impact: 'high', country: 'FR' },
    { name: 'Whit Monday', date: '2024-05-20', type: 'public', impact: 'high', country: 'FR' },
    { name: 'Bastille Day', date: '2024-07-14', type: 'public', impact: 'very-high', country: 'FR' },
    { name: 'Assumption of Mary', date: '2024-08-15', type: 'public', impact: 'high', country: 'FR' },
    { name: 'All Saints\' Day', date: '2024-11-01', type: 'public', impact: 'medium', country: 'FR' },
    { name: 'Armistice Day', date: '2024-11-11', type: 'public', impact: 'medium', country: 'FR' },
    { name: 'Christmas Day', date: '2024-12-25', type: 'public', impact: 'high', country: 'FR' },
  ],
  'JP': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'JP' },
    { name: 'Coming of Age Day', date: '2024-01-08', type: 'public', impact: 'medium', country: 'JP' },
    { name: 'National Foundation Day', date: '2024-02-11', type: 'public', impact: 'medium', country: 'JP' },
    { name: 'Emperor\'s Birthday', date: '2024-02-23', type: 'public', impact: 'medium', country: 'JP' },
    { name: 'Vernal Equinox Day', date: '2024-03-20', type: 'public', impact: 'medium', country: 'JP' },
    { name: 'Showa Day', date: '2024-04-29', type: 'public', impact: 'high', country: 'JP' },
    { name: 'Constitution Memorial Day', date: '2024-05-03', type: 'public', impact: 'high', country: 'JP' },
    { name: 'Greenery Day', date: '2024-05-04', type: 'public', impact: 'high', country: 'JP' },
    { name: 'Children\'s Day', date: '2024-05-05', type: 'public', impact: 'high', country: 'JP' },
    { name: 'Golden Week', date: '2024-04-29', type: 'cultural', impact: 'very-high', country: 'JP' },
  ],
  'GB': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Good Friday', date: '2024-03-29', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Easter Monday', date: '2024-04-01', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Early May Bank Holiday', date: '2024-05-06', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Spring Bank Holiday', date: '2024-05-27', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Summer Bank Holiday', date: '2024-08-26', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Christmas Day', date: '2024-12-25', type: 'public', impact: 'high', country: 'GB' },
    { name: 'Boxing Day', date: '2024-12-26', type: 'public', impact: 'high', country: 'GB' },
  ],
  'DE': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Epiphany', date: '2024-01-06', type: 'public', impact: 'medium', country: 'DE', region: 'Baden-Württemberg, Bavaria, Saxony-Anhalt' },
    { name: 'Good Friday', date: '2024-03-29', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Easter Monday', date: '2024-04-01', type: 'public', impact: 'high', country: 'DE' },
    { name: 'May Day', date: '2024-05-01', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Ascension Day', date: '2024-05-09', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Whit Monday', date: '2024-05-20', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Corpus Christi', date: '2024-05-30', type: 'public', impact: 'medium', country: 'DE', region: 'Baden-Württemberg, Bavaria, Hesse, NRW, Rhineland-Palatinate, Saarland' },
    { name: 'German Unity Day', date: '2024-10-03', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Reformation Day', date: '2024-10-31', type: 'public', impact: 'medium', country: 'DE', region: 'Brandenburg, Bremen, Hamburg, Lower Saxony, Mecklenburg-Vorpommern, Saxony, Saxony-Anhalt, Schleswig-Holstein, Thuringia' },
    { name: 'All Saints\' Day', date: '2024-11-01', type: 'public', impact: 'medium', country: 'DE', region: 'Baden-Württemberg, Bavaria, North Rhine-Westphalia, Rhineland-Palatinate, Saarland' },
    { name: 'Christmas Day', date: '2024-12-25', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Boxing Day', date: '2024-12-26', type: 'public', impact: 'high', country: 'DE' },
    { name: 'Summer Holidays', date: '2024-07-15', type: 'school', impact: 'very-high', country: 'DE', region: 'varies by state' },
    { name: 'Autumn Holidays', date: '2024-10-07', type: 'school', impact: 'high', country: 'DE', region: 'varies by state' },
    { name: 'Christmas Holidays', date: '2024-12-23', type: 'school', impact: 'very-high', country: 'DE' },
  ],
  'NL': [
    { name: 'New Year\'s Day', date: '2024-01-01', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Good Friday', date: '2024-03-29', type: 'public', impact: 'medium', country: 'NL' },
    { name: 'Easter Sunday', date: '2024-03-31', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Easter Monday', date: '2024-04-01', type: 'public', impact: 'high', country: 'NL' },
    { name: 'King\'s Day', date: '2024-04-27', type: 'public', impact: 'very-high', country: 'NL' },
    { name: 'Liberation Day', date: '2024-05-05', type: 'public', impact: 'medium', country: 'NL' },
    { name: 'Ascension Day', date: '2024-05-09', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Whit Sunday', date: '2024-05-19', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Whit Monday', date: '2024-05-20', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Christmas Day', date: '2024-12-25', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Boxing Day', date: '2024-12-26', type: 'public', impact: 'high', country: 'NL' },
    { name: 'Summer Holidays', date: '2024-07-08', type: 'school', impact: 'very-high', country: 'NL' },
    { name: 'Autumn Holidays', date: '2024-10-14', type: 'school', impact: 'high', country: 'NL' },
    { name: 'Christmas Holidays', date: '2024-12-23', type: 'school', impact: 'very-high', country: 'NL' },
    { name: 'Spring Holidays', date: '2024-02-19', type: 'school', impact: 'high', country: 'NL' },
    { name: 'May Holidays', date: '2024-05-06', type: 'school', impact: 'high', country: 'NL' },
  ]
};

export const getCountryFromLocation = (location: string): string => {
  const countryMappings: Record<string, string> = {
    'california': 'US',
    'florida': 'US',
    'texas': 'US',
    'new york': 'US',
    'usa': 'US',
    'united states': 'US',
    'france': 'FR',
    'paris': 'FR',
    'japan': 'JP',
    'tokyo': 'JP',
    'osaka': 'JP',
    'england': 'GB',
    'london': 'GB',
    'uk': 'GB',
    'united kingdom': 'GB',
    'britain': 'GB',
    'germany': 'DE',
    'deutschland': 'DE',
    'berlin': 'DE',
    'munich': 'DE',
    'cologne': 'DE',
    'hamburg': 'DE',
    'baden-württemberg': 'DE',
    'bavaria': 'DE',
    'rust': 'DE',
    'brühl': 'DE',
    'netherlands': 'NL',
    'holland': 'NL',
    'amsterdam': 'NL',
    'rotterdam': 'NL',
    'the hague': 'NL',
    'utrecht': 'NL',
    'kaatsheuvel': 'NL',
  };

  const lowerLocation = location.toLowerCase();
  for (const [key, country] of Object.entries(countryMappings)) {
    if (lowerLocation.includes(key)) {
      return country;
    }
  }
  return 'US'; // Default
};

export const getHolidaysForCountry = (country: string): Holiday[] => {
  return HOLIDAYS_DB[country] || HOLIDAYS_DB['US'];
};

export const generateCrowdPredictions = (
  startDate: Date,
  endDate: Date,
  holidays: Holiday[]
): CrowdPrediction[] => {
  const predictions: CrowdPrediction[] = [];
  const current = new Date(startDate);
  
  while (current <= endDate) {
    const dateStr = current.toISOString().split('T')[0];
    const dayOfWeek = current.getDay();
    const relevantHolidays = holidays.filter(h => 
      Math.abs(new Date(h.date).getTime() - current.getTime()) <= 7 * 24 * 60 * 60 * 1000
    );
    
    let level: CrowdPrediction['level'] = 'medium';
    let confidence = 0.7;
    const reasons: string[] = [];
    
    // Weekend vs weekday
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      level = 'high';
      reasons.push('Weekend');
    } else {
      level = 'low';
      reasons.push('Weekday');
    }
    
    // Holiday impact
    const nearbyHolidays = relevantHolidays.filter(h => {
      const holidayDate = new Date(h.date);
      const diff = Math.abs(holidayDate.getTime() - current.getTime()) / (24 * 60 * 60 * 1000);
      return diff <= 3;
    });
    
    if (nearbyHolidays.length > 0) {
      const maxImpact = nearbyHolidays.reduce((max, h) => 
        h.impact === 'very-high' ? 'very-high' : 
        h.impact === 'high' && max !== 'very-high' ? 'high' :
        h.impact === 'medium' && !['very-high', 'high'].includes(max) ? 'medium' : max
      , 'low');
      
      if (maxImpact === 'very-high') level = 'very-high';
      else if (maxImpact === 'high') level = level === 'low' ? 'medium' : 'high';
      else if (maxImpact === 'medium') level = level === 'very-low' ? 'low' : level;
      
      reasons.push(`Near ${nearbyHolidays[0].name}`);
      confidence = Math.min(confidence + 0.2, 0.95);
    }
    
    // Seasonal adjustments
    const month = current.getMonth();
    if ([5, 6, 7].includes(month)) { // June, July, August
      if (level === 'low') level = 'medium';
      else if (level === 'medium') level = 'high';
      reasons.push('Summer season');
    } else if ([11, 0].includes(month)) { // December, January
      if (level === 'low') level = 'medium';
      reasons.push('Holiday season');
    }
    
    predictions.push({
      date: dateStr,
      level,
      confidence,
      reasons,
      holidays: nearbyHolidays
    });
    
    current.setDate(current.getDate() + 1);
  }
  
  return predictions;
};

export const generateTimeRecommendations = (
  parkId: string,
  country: string
): TimeRecommendation[] => {
  const holidays = getHolidaysForCountry(country);
  const now = new Date();
  const recommendations: TimeRecommendation[] = [];
  
  // Generate recommendations for the next 12 months
  for (let i = 0; i < 12; i++) {
    const monthStart = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + i + 1, 0);
    
    // Find weekdays that aren't near holidays
    const weekdayPeriods: { start: Date; end: Date }[] = [];
    let currentStart: Date | null = null;
    
    for (let d = new Date(monthStart); d <= monthEnd; d.setDate(d.getDate() + 1)) {
      const dayOfWeek = d.getDay();
      const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
      const nearHoliday = holidays.some(h => {
        const holidayDate = new Date(h.date);
        const diff = Math.abs(holidayDate.getTime() - d.getTime()) / (24 * 60 * 60 * 1000);
        return diff <= 7 && h.impact !== 'low';
      });
      
      if (isWeekday && !nearHoliday) {
        if (!currentStart) currentStart = new Date(d);
      } else {
        if (currentStart) {
          const end = new Date(d);
          end.setDate(end.getDate() - 1);
          if (end.getTime() - currentStart.getTime() >= 2 * 24 * 60 * 60 * 1000) {
            weekdayPeriods.push({ start: new Date(currentStart), end });
          }
          currentStart = null;
        }
      }
    }
    
    // Close any open period at month end
    if (currentStart) {
      weekdayPeriods.push({ start: currentStart, end: new Date(monthEnd) });
    }
    
    // Create recommendations from the best periods
    weekdayPeriods.slice(0, 2).forEach(period => {
      const highlights: string[] = [];
      const warnings: string[] = [];
      
      // Check if it's off-season
      const month = period.start.getMonth();
      if ([1, 2, 10].includes(month)) { // Feb, Mar, Nov
        highlights.push('Off-peak season with shorter lines');
      }
      if ([0, 11].includes(month)) { // Jan, Dec
        warnings.push('Some attractions may have limited hours');
      }
      if ([5, 6, 7].includes(month)) { // Jun, Jul, Aug
        warnings.push('Peak summer season - expect larger crowds');
      }
      
      recommendations.push({
        parkId,
        period: {
          start: period.start.toISOString().split('T')[0],
          end: period.end.toISOString().split('T')[0]
        },
        averageCrowdLevel: month >= 5 && month <= 7 ? 'medium' : 'low',
        confidence: 0.8,
        highlights,
        warnings
      });
    });
  }
  
  return recommendations.slice(0, 6); // Return top 6 recommendations
};