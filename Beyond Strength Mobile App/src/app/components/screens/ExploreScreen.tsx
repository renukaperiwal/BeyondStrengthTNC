import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Search, Calendar, MapPin, Star, Users, ShoppingBag, Package } from 'lucide-react';
import { mockWorkshops, mockVenues } from '@/data/mockData';

export function ExploreScreen() {
  const { setSelectedWorkshop, setSelectedVenue, setCurrentScreen, bookedWorkshops } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filterWorkshops = (workshops: typeof mockWorkshops) => {
    if (!searchQuery) return workshops;
    return workshops.filter(w => 
      w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };
  
  const filterVenues = (venues: typeof mockVenues) => {
    if (!searchQuery) return venues;
    return venues.filter(v => 
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };
  
  const viewWorkshop = (workshop: typeof mockWorkshops[0]) => {
    setSelectedWorkshop(workshop);
    setCurrentScreen('workshop-detail');
  };
  
  const viewVenue = (venue: typeof mockVenues[0]) => {
    setSelectedVenue(venue);
    setCurrentScreen('venue-detail');
  };
  
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-6 pb-4">
        <h1 className="text-2xl font-semibold mb-4">Explore</h1>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search workshops or venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 min-h-[48px]"
          />
        </div>
      </div>
      
      {/* Content */}
      <Tabs defaultValue="marketplace" className="flex flex-col h-full">
        <TabsList className="w-full rounded-none border-b bg-card h-auto p-0">
          <TabsTrigger 
            value="marketplace" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Marketplace
          </TabsTrigger>
          <TabsTrigger 
            value="workshops" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            Workshops
          </TabsTrigger>
          <TabsTrigger 
            value="venues" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            Venues
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="marketplace" className="mt-0">
          <div className="p-6">
            <div className="text-center py-12 space-y-4">
              <Package className="w-16 h-16 mx-auto text-muted-foreground" />
              <div>
                <h3 className="font-semibold mb-2">Marketplace Coming Soon</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Browse accessibility products and tools
                </p>
                <Button onClick={() => setCurrentScreen('marketplace-home')}>
                  Visit Marketplace
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="workshops" className="mt-0">
          <div className="p-6 space-y-3">
            {filterWorkshops(mockWorkshops).map(workshop => (
              <Card 
                key={workshop.id}
                onClick={() => viewWorkshop(workshop)}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="w-28 h-28 flex-shrink-0 overflow-hidden">
                    <img 
                      src={workshop.imageUrl} 
                      alt={workshop.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 py-3 pr-4 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      {workshop.isFree ? (
                        <Badge variant="secondary" className="text-xs">Free</Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">${workshop.price}</Badge>
                      )}
                      <Badge variant="outline" className="text-xs">{workshop.category}</Badge>
                      {bookedWorkshops.includes(workshop.id) && (
                        <Badge className="text-xs">Booked</Badge>
                      )}
                    </div>
                    
                    <h3 className="font-semibold mb-1 line-clamp-1">{workshop.title}</h3>
                    
                    <div className="flex items-center text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
                      <span className="line-clamp-1">
                        {new Date(workshop.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                      <span>{workshop.rating}</span>
                      <span className="mx-1">•</span>
                      {workshop.currentParticipants && workshop.maxParticipants && (
                        <span>{workshop.currentParticipants}/{workshop.maxParticipants} spots</span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            
            {filterWorkshops(mockWorkshops).length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No workshops found</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="venues" className="mt-0">
          <div className="p-6 space-y-3">
            {filterVenues(mockVenues).map(venue => (
              <Card 
                key={venue.id}
                onClick={() => viewVenue(venue)}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="h-40 overflow-hidden">
                  <img 
                    src={venue.imageUrl} 
                    alt={venue.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{venue.name}</h3>
                      <Badge variant="secondary" className="text-xs">{venue.type}</Badge>
                    </div>
                    {venue.priceRange && (
                      <span className="text-sm text-muted-foreground">{venue.priceRange}</span>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {venue.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1" />
                      {venue.distance}
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <Star className="w-4 h-4 mr-1 fill-current text-yellow-500" />
                      <span>{venue.rating}</span>
                      <span className="text-muted-foreground ml-1">({venue.reviewCount})</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex flex-wrap gap-1">
                      {venue.accessibilityFeatures.slice(0, 3).map(feature => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {venue.accessibilityFeatures.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{venue.accessibilityFeatures.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            
            {filterVenues(mockVenues).length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No venues found</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}