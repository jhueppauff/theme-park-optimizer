import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Calendar, TrendingDown } from '@phosphor-icons/react';
import { Park } from '@/types';
import { AddParkDialog } from '@/components/AddParkDialog';
import { ParkCard } from '@/components/ParkCard';
import { ParkAnalysis } from '@/components/ParkAnalysis';

function App() {
  const [parks, setParks] = useKV<Park[]>('user-parks', []);
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);

  const handleAddPark = (parkData: Omit<Park, 'id' | 'addedAt'>) => {
    const newPark: Park = {
      ...parkData,
      id: `park_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      addedAt: new Date().toISOString()
    };
    
    setParks(currentParks => [...currentParks, newPark]);
  };

  const handleDeletePark = (parkId: string) => {
    setParks(currentParks => currentParks.filter(p => p.id !== parkId));
    if (selectedPark?.id === parkId) {
      setSelectedPark(null);
    }
  };

  const handleSelectPark = (park: Park) => {
    setSelectedPark(park);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">Park Planner</h1>
              <p className="text-muted-foreground mt-1">
                Find the best times to visit your favorite amusement parks
              </p>
            </div>
            <AddParkDialog onAddPark={handleAddPark} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {parks.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <MapPin size={48} className="text-primary" />
            </div>
            <h2 className="text-2xl font-semibold mb-4">Welcome to Park Planner</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Start by adding your favorite amusement parks to get personalized recommendations 
              on the best times to visit based on crowd analysis, holidays, and seasonal patterns.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8 text-left">
              <Card>
                <CardContent className="p-6">
                  <Calendar className="text-accent mb-3" size={32} />
                  <h3 className="font-semibold mb-2">Holiday Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Track public holidays and school breaks that affect crowd levels
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <TrendingDown className="text-accent mb-3" size={32} />
                  <h3 className="font-semibold mb-2">Crowd Predictions</h3>
                  <p className="text-sm text-muted-foreground">
                    Get data-driven insights on the best times to avoid crowds
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <MapPin className="text-accent mb-3" size={32} />
                  <h3 className="font-semibold mb-2">Global Coverage</h3>
                  <p className="text-sm text-muted-foreground">
                    Support for parks worldwide with local holiday calendars
                  </p>
                </CardContent>
              </Card>
            </div>
            <AddParkDialog onAddPark={handleAddPark} />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Your Parks</h2>
                  <AddParkDialog onAddPark={handleAddPark} />
                </div>
                <div className="space-y-4">
                  {parks.map(park => (
                    <ParkCard
                      key={park.id}
                      park={park}
                      onSelect={handleSelectPark}
                      onDelete={handleDeletePark}
                      isSelected={selectedPark?.id === park.id}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              {selectedPark ? (
                <ParkAnalysis park={selectedPark} />
              ) : (
                <Card className="h-96 flex items-center justify-center">
                  <CardContent className="text-center">
                    <MapPin size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-medium mb-2">Select a Park</h3>
                    <p className="text-muted-foreground">
                      Choose a park from your collection to see crowd predictions and recommendations
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;