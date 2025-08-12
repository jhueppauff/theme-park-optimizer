import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Plus, MapPin } from '@phosphor-icons/react';
import { Park } from '@/types';

interface AddParkDialogProps {
  onAddPark: (park: Omit<Park, 'id' | 'addedAt'>) => void;
}

const POPULAR_PARKS = [
  { name: 'Disneyland', location: 'Anaheim, California, USA', country: 'US', latitude: 33.8121, longitude: -117.9190 },
  { name: 'Walt Disney World', location: 'Orlando, Florida, USA', country: 'US', latitude: 28.3852, longitude: -81.5639 },
  { name: 'Universal Studios Hollywood', location: 'Los Angeles, California, USA', country: 'US', latitude: 34.1381, longitude: -118.3534 },
  { name: 'Disneyland Paris', location: 'Marne-la-Vallée, France', country: 'FR', latitude: 48.8674, longitude: 2.7834 },
  { name: 'Tokyo Disneyland', location: 'Tokyo, Japan', country: 'JP', latitude: 35.6329, longitude: 139.8804 },
  { name: 'Universal Studios Japan', location: 'Osaka, Japan', country: 'JP', latitude: 34.6658, longitude: 135.4323 },
  { name: 'Europa-Park', location: 'Rust, Germany', country: 'DE', latitude: 48.2662, longitude: 7.7222 },
  { name: 'Phantasialand', location: 'Brühl, Germany', country: 'DE', latitude: 50.7981, longitude: 6.8794 },
  { name: 'Heide Park', location: 'Soltau, Germany', country: 'DE', latitude: 53.0244, longitude: 9.8781 },
  { name: 'Movie Park Germany', location: 'Bottrop, Germany', country: 'DE', latitude: 51.6202, longitude: 6.9753 },
  { name: 'Efteling', location: 'Kaatsheuvel, Netherlands', country: 'NL', latitude: 51.6500, longitude: 5.0500 },
  { name: 'Walibi Holland', location: 'Biddinghuizen, Netherlands', country: 'NL', latitude: 52.4411, longitude: 5.7500 },
  { name: 'Toverland', location: 'Sevenum, Netherlands', country: 'NL', latitude: 51.4167, longitude: 6.0333 },
  { name: 'Alton Towers', location: 'Staffordshire, England', country: 'GB', latitude: 52.9875, longitude: -1.8881 },
];

export function AddParkDialog({ onAddPark }: AddParkDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    country: '',
    latitude: 0,
    longitude: 0,
    website: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.location) {
      onAddPark(formData);
      setOpen(false);
      setFormData({
        name: '',
        location: '',
        country: '',
        latitude: 0,
        longitude: 0,
        website: ''
      });
    }
  };

  const handleQuickAdd = (park: typeof POPULAR_PARKS[0]) => {
    onAddPark(park);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus />
          Add Park
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Amusement Park</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h4 className="font-medium mb-3">Popular Parks</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {POPULAR_PARKS.map((park) => (
                <Card 
                  key={park.name} 
                  className="cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleQuickAdd(park)}
                >
                  <CardContent className="p-3">
                    <div className="font-medium text-sm">{park.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin size={12} />
                      {park.location}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <h4 className="font-medium mb-3">Add Custom Park</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Park Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter park name"
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="City, Country"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="country">Country Code</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value.toUpperCase() }))}
                    placeholder="US"
                    maxLength={2}
                  />
                </div>
                <div>
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData(prev => ({ ...prev, latitude: parseFloat(e.target.value) || 0 }))}
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData(prev => ({ ...prev, longitude: parseFloat(e.target.value) || 0 }))}
                    placeholder="0.0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                  placeholder="https://..."
                />
              </div>

              <Button type="submit" className="w-full">Add Park</Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}