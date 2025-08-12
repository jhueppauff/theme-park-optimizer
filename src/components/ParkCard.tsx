import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Globe, Trash2 } from '@phosphor-icons/react';
import { Park } from '@/types';

interface ParkCardProps {
  park: Park;
  onSelect: (park: Park) => void;
  onDelete: (parkId: string) => void;
  isSelected: boolean;
}

export function ParkCard({ park, onSelect, onDelete, isSelected }: ParkCardProps) {
  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
      }`}
      onClick={() => onSelect(park)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{park.name}</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(park.id);
            }}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={16} />
          <span>{park.location}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <Badge variant="outline">{park.country}</Badge>
          {park.website && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                window.open(park.website, '_blank');
              }}
              className="text-muted-foreground"
            >
              <Globe size={16} />
            </Button>
          )}
        </div>
        
        <div className="text-xs text-muted-foreground">
          Added {new Date(park.addedAt).toLocaleDateString()}
        </div>
      </CardContent>
    </Card>
  );
}