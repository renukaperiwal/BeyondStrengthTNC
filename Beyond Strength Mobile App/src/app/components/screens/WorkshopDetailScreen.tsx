import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, Calendar, Clock, Users, Star, Check } from 'lucide-react';

export function WorkshopDetailScreen() {
  const { selectedWorkshop, setCurrentScreen, bookedWorkshops, toggleWorkshopBooking } = useApp();
  
  if (!selectedWorkshop) return null;
  
  const isBooked = bookedWorkshops.includes(selectedWorkshop.id);
  
  const handleBooking = () => {
    if (!isBooked && !selectedWorkshop.isFree) {
      // Simulate Stripe payment
      alert('In a real app, this would open Stripe payment flow');
    }
    toggleWorkshopBooking(selectedWorkshop.id);
  };
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header Image */}
      <div className="relative h-64">
        <img 
          src={selectedWorkshop.imageUrl} 
          alt={selectedWorkshop.title}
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
          <div className="flex items-start gap-3 mb-4">
            {selectedWorkshop.isFree ? (
              <Badge variant="secondary" className="text-sm">Free</Badge>
            ) : (
              <Badge className="text-sm">${selectedWorkshop.price}</Badge>
            )}
            <Badge variant="outline" className="text-sm">{selectedWorkshop.category}</Badge>
          </div>
          
          <h1 className="text-2xl font-semibold mb-4">{selectedWorkshop.title}</h1>
          
          {/* Details */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Calendar className="w-5 h-5 flex-shrink-0" />
              <span>
                {new Date(selectedWorkshop.date).toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long', 
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </span>
            </div>
            
            <div className="flex items-center gap-3 text-muted-foreground">
              <Clock className="w-5 h-5 flex-shrink-0" />
              <span>{selectedWorkshop.duration}</span>
            </div>
            
            <div className="flex items-center gap-3 text-muted-foreground">
              <Users className="w-5 h-5 flex-shrink-0" />
              <span>
                {selectedWorkshop.currentParticipants}/{selectedWorkshop.maxParticipants} participants
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-current text-yellow-500" />
              <span className="font-medium">{selectedWorkshop.rating}</span>
              <span className="text-muted-foreground">
                ({selectedWorkshop.reviewCount} reviews)
              </span>
            </div>
          </div>
          
          <Button
            onClick={handleBooking}
            className="w-full min-h-[52px]"
            variant={isBooked ? 'outline' : 'default'}
          >
            {isBooked ? (
              <>
                <Check className="mr-2 h-5 w-5" />
                Booked
              </>
            ) : (
              selectedWorkshop.isFree ? 'Reserve Your Spot' : `Book for $${selectedWorkshop.price}`
            )}
          </Button>
        </Card>
        
        {/* About */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">About This Workshop</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {selectedWorkshop.description}
          </p>
          
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-medium mb-2">Instructor</p>
            <p className="text-foreground">{selectedWorkshop.instructor}</p>
          </div>
        </Card>
        
        {/* Accessibility */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">Accessibility Features</h2>
          <div className="flex flex-wrap gap-2">
            {selectedWorkshop.accessibilityTags.map(tag => (
              <Badge key={tag} variant="secondary" className="px-3 py-1.5">
                <Check className="w-4 h-4 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>
        </Card>
        
        {/* Reviews placeholder */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-3">Reviews</h2>
          <div className="text-center py-8 text-muted-foreground">
            <Star className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Reviews will appear here after the workshop</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
