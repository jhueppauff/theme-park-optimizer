import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Ruler } from '@phosphor-icons/react';
import { Attraction, QueueTime, CrowdLevel } from '@/types';
import { getAttractionTypeIcon, getWaitTimeColor, generateQueueTimes } from '@/lib/attractionsData';

interface AttractionAnalysisProps {
  attractions: Attraction[];
  selectedDate: string;
  crowdLevel: CrowdLevel;
}

export function AttractionAnalysis({ attractions, selectedDate, crowdLevel }: AttractionAnalysisProps) {
  const [selectedTime, setSelectedTime] = useState('11:00');
  
  const queueTimes = useMemo(() => {
    return generateQueueTimes(attractions, selectedDate, crowdLevel);
  }, [attractions, selectedDate, crowdLevel]);
  
  const availableTimes = ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'];
  
  const getCurrentQueueTimes = (time: string) => {
    return queueTimes.filter(q => q.time === time);
  };
  
  const currentQueueTimes = getCurrentQueueTimes(selectedTime);
  
  const getAttractionQueueTime = (attractionId: string) => {
    return currentQueueTimes.find(q => q.attractionId === attractionId);
  };
  
  if (attractions.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          <Clock size={48} className="mx-auto mb-4 opacity-50" />
          <p>No attraction data available for this park.</p>
          <p className="text-sm mt-2">Queue time estimates will be added soon.</p>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock size={20} />
            Attraction Queue Times
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Estimated wait times for {new Date(selectedDate).toLocaleDateString()}
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-3">Select Time of Day</h4>
              <div className="flex flex-wrap gap-2">
                {availableTimes.map(time => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                    className="text-xs"
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="grid gap-3">
              {attractions.map(attraction => {
                const queueTime = getAttractionQueueTime(attraction.id);
                const waitMinutes = queueTime?.estimatedWaitMinutes || 0;
                
                return (
                  <div
                    key={attraction.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <div className="text-2xl">
                        {getAttractionTypeIcon(attraction.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{attraction.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {attraction.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          {attraction.minHeight && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Ruler size={12} />
                              {attraction.minHeight}cm+
                            </div>
                          )}
                          {attraction.duration && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock size={12} />
                              {attraction.duration} min
                            </div>
                          )}
                          <Badge variant="outline" className="text-xs">
                            {attraction.type.replace('-', ' ')}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getWaitTimeColor(waitMinutes)}`}>
                        {waitMinutes} min
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {attraction.popularity} popularity
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users size={20} />
            Queue Time Legend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm">≤ 15 min</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-sm">16-30 min</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-sm">31-60 min</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm">&gt; 60 min</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Queue times are estimates based on historical data, crowd levels, and popularity. 
            Actual wait times may vary based on operational factors.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}