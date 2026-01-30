import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, MapPin, Star, Check, Phone, Globe } from 'lucide-react';

export function VenueDetailScreen() {
  const { selectedVenue, setCurrentScreen } = useApp();
  
  if (!selectedVenue) return null;
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header Image */}
      <div className="relative h-64">
        <img 
          src={selectedVenue.imageUrl} 
          alt={selectedVenue.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setCurrentScreen('explore')}
          className="absolute top-4 left-4 w-10 h-10 rounded-full shadow-lg"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Content */}
      <div className="px-6 -mt-8 relative z-10">
        <Card className="p-6 shadow-lg mb-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1">
              <h1 className="text-2xl font-semibold mb-2">{selectedVenue.name}</h1>
              <Badge variant="secondary" className="text-sm">{selectedVenue.type}</Badge>
            </div>
            {selectedVenue.priceRange && (
              <span className="text-lg font-medium text-muted-foreground">
                {selectedVenue.priceRange}
              </span>
            )}
          </div>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              <Star className="w-5 h-5 fill-current text-yellow-500 mr-1" />
              <span className="font-medium text-lg">{selectedVenue.rating}</span>
            </div>
            <span className="text-muted-foreground">
              ({selectedVenue.reviewCount} reviews)
            </span>
          </div>
          
          {/* Location */}
          <div className="flex items-start gap-3 text-muted-foreground mb-4">
            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p>{selectedVenue.location}</p>
              <p className="text-sm">{selectedVenue.distance} away</p>
            </div>
          </div>
          
          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="min-h-[48px]">
              <Phone className="mr-2 h-4 w-4" />
              Call
            </Button>
            <Button variant="outline" className="min-h-[48px]">
              <Globe className="mr-2 h-4 w-4" />
              Website
            </Button>
          </div>
        </Card>
        
        {/* About */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">About</h2>
          <p className="text-muted-foreground leading-relaxed">
            {selectedVenue.description}
          </p>
        </Card>
        
        {/* Accessibility Features */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Accessibility Features</h2>
          <div className="space-y-2">
            {selectedVenue.accessibilityFeatures.map(feature => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Reviews */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Reviews</h2>
          
          <div className="space-y-4">
            {/* Sample reviews */}
            <div className="pb-4 border-b border-border">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
              </div>
              <p className="text-sm font-medium mb-1">Amazing accessibility!</p>
              <p className="text-sm text-muted-foreground mb-2">
                Perfect wheelchair access, staff was incredibly helpful and understanding of sensory needs.
              </p>
              <p className="text-xs text-muted-foreground">— Sarah M., 2 weeks ago</p>
            </div>
            
            <div className="pb-4 border-b border-border">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                <Star className="w-4 h-4 fill-current text-muted" />
              </div>
              <p className="text-sm font-medium mb-1">Great sensory-friendly environment</p>
              <p className="text-sm text-muted-foreground mb-2">
                Low lighting and quiet atmosphere made it very comfortable. Would recommend!
              </p>
              <p className="text-xs text-muted-foreground">— Alex R., 1 month ago</p>
            </div>
          </div>
          
          <Button variant="outline" className="w-full mt-4 min-h-[48px]">
            Write a Review
          </Button>
        </Card>
      </div>
    </div>
  );
}
