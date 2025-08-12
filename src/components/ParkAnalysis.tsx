import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CalendarDays, TrendingDown, AlertTriangle, CheckCircle } from '@phosphor-icons/react';
import { Park, TimeRecommendation } from '@/types';
import { getCrowdLevelColor, getCrowdLevelText, getConfidenceColor, formatDateRange } from '@/lib/utils';
import { generateTimeRecommendations, getCountryFromLocation } from '@/lib/crowdAnalysis';

interface ParkAnalysisProps {
  park: Park;
}

export function ParkAnalysis({ park }: ParkAnalysisProps) {
  const recommendations = useMemo(() => {
    const country = park.country || getCountryFromLocation(park.location);
    return generateTimeRecommendations(park.id, country);
  }, [park]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">{park.name}</h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <CalendarDays size={16} />
          Best times to visit based on crowd analysis
        </p>
      </div>

      <div className="grid gap-4">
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
      </div>
      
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
    </div>
  );
}