import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarDays, TrendingDown, AlertTriangle, CheckCircle, Clock } from '@phosphor-icons/react';
import { Park, TimeRecommendation } from '@/types';
import { getCrowdLevelColor, getCrowdLevelText, getConfidenceColor, formatDateRange } from '@/lib/utils';
import { generateTimeRecommendations, getCountryFromLocation } from '@/lib/crowdAnalysis';
import { getAttractionsForPark } from '@/lib/attractionsData';
import { AttractionAnalysis } from '@/components/AttractionAnalysis';

interface ParkAnalysisProps {
  park: Park;
}

export function ParkAnalysis({ park }: ParkAnalysisProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });

  const recommendations = useMemo(() => {
    const country = park.country || getCountryFromLocation(park.location);
    return generateTimeRecommendations(park.id, country);
  }, [park]);

  const attractions = useMemo(() => {
    return park.attractions || getAttractionsForPark(park.name);
  }, [park]);

  // Get crowd level for the selected date from recommendations
  const getSelectedDateCrowdLevel = () => {
    const selectedDateObj = new Date(selectedDate);
    for (const rec of recommendations) {
      const startDate = new Date(rec.period.start);
      const endDate = new Date(rec.period.end);
      if (selectedDateObj >= startDate && selectedDateObj <= endDate) {
        return rec.averageCrowdLevel;
      }
    }
    return 'medium' as const; // Default fallback
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">{park.name}</h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <CalendarDays size={16} />
          Crowd predictions and attraction analysis
        </p>
      </div>

      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recommendations">Best Times to Visit</TabsTrigger>
          <TabsTrigger value="attractions">
            <Clock size={16} className="mr-2" />
            Attractions & Wait Times
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="recommendations" className="space-y-4 mt-6">
          {recommendations.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <AlertTriangle size={48} className="mx-auto mb-4 opacity-50" />
                <p>No recommendations available for this location yet.</p>
                <p className="text-sm mt-2">Try adding more location details or check back later.</p>
              </CardContent>
            </Card>
          ) : (
            recommendations.map((rec, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg font-medium">
                        {formatDateRange(rec.period.start, rec.period.end)}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={getCrowdLevelColor(rec.averageCrowdLevel)}>
                          {getCrowdLevelText(rec.averageCrowdLevel)} Crowds
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Confidence</div>
                      <div className={`text-lg font-semibold ${getConfidenceColor(rec.confidence)}`}>
                        {Math.round(rec.confidence * 100)}%
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <Progress value={rec.confidence * 100} className="h-2" />
                  
                  {rec.highlights.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm text-green-700 mb-2 flex items-center gap-2">
                        <CheckCircle size={16} />
                        Why This Is Great
                      </h4>
                      <ul className="space-y-1">
                        {rec.highlights.map((highlight, i) => (
                          <li key={i} className="text-sm text-green-600 flex items-start gap-2">
                            <span className="w-1 h-1 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {rec.warnings.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm text-orange-700 mb-2 flex items-center gap-2">
                        <AlertTriangle size={16} />
                        Things to Consider
                      </h4>
                      <ul className="space-y-1">
                        {rec.warnings.map((warning, i) => (
                          <li key={i} className="text-sm text-orange-600 flex items-start gap-2">
                            <span className="w-1 h-1 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                            {warning}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
          
          <Card className="bg-muted/50">
            <CardContent className="py-4">
              <div className="flex items-start gap-3">
                <TrendingDown className="text-primary mt-1" size={20} />
                <div className="text-sm">
                  <p className="font-medium mb-1">How we calculate these recommendations</p>
                  <p className="text-muted-foreground">
                    We analyze public holidays, school breaks, seasonal patterns, and typical crowd behaviors 
                    for the region around {park.location} to predict the best times to visit with shorter wait times.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="attractions" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Select Date for Queue Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="px-3 py-2 border rounded-md"
              />
            </CardContent>
          </Card>
          
          <AttractionAnalysis 
            attractions={attractions}
            selectedDate={selectedDate}
            crowdLevel={getSelectedDateCrowdLevel()}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}