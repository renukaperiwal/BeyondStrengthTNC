import { useApp } from '@/context/AppContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Smile, ChevronRight, Users, Calendar, MapPin, Heart } from 'lucide-react';
import { mockCommunities, mockConnectionProfiles, mockWorkshops, mockVenues } from '@/data/mockData';

export function HomeScreen() {
  const { user, setCurrentScreen, setSelectedCommunity, setSelectedWorkshop, setSelectedVenue, setSelectedProfile } = useApp();
  
  const viewCommunity = (community: typeof mockCommunities[0]) => {
    setSelectedCommunity(community);
    setCurrentScreen('community-detail');
  };
  
  const viewWorkshop = (workshop: typeof mockWorkshops[0]) => {
    setSelectedWorkshop(workshop);
    setCurrentScreen('workshop-detail');
  };
  
  const viewVenue = (venue: typeof mockVenues[0]) => {
    setSelectedVenue(venue);
    setCurrentScreen('venue-detail');
  };
  
  const viewProfile = (profile: typeof mockConnectionProfiles[0]) => {
    setSelectedProfile(profile);
    setCurrentScreen('profile-detail');
  };
  
  return (
    <div className="pb-20 bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-[#A68A3A] text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold mb-1">
              Hello, {user?.name || 'Friend'}
            </h1>
            <p className="text-primary-foreground/95">
              How are you feeling today?
            </p>
          </div>
          
          <button
            onClick={() => setCurrentScreen('profile')}
            className="flex-shrink-0"
          >
            <Avatar 
              className="w-14 h-14 cursor-pointer border-2 border-primary-foreground/30 hover:border-primary-foreground/50 transition-all"
            >
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground font-semibold">
                {user?.name?.[0] || 'U'}
              </AvatarFallback>
            </Avatar>
          </button>
        </div>
        
        {/* Check-in prompt */}
        <Card className="bg-white/15 backdrop-blur-sm border-white/30 p-4 hover:bg-white/20 transition-all">
          <button 
            onClick={() => setCurrentScreen('mood-checkin')}
            className="w-full text-left flex items-center gap-4"
          >
            <div className="w-14 h-14 bg-white/25 rounded-xl flex items-center justify-center flex-shrink-0">
              <Smile className="w-7 h-7" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <p className="font-semibold mb-0.5">Daily Check-in</p>
              <p className="text-sm text-primary-foreground/90">
                Track your mood and well-being
              </p>
            </div>
            <ChevronRight className="w-6 h-6 text-primary-foreground/70 flex-shrink-0" />
          </button>
        </Card>
      </div>
      
      {/* Content sections */}
      <div className="px-5 py-6 space-y-8">
        {/* Recommended Communities */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold">Recommended Communities</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentScreen('communities')}
            >
              View all
            </Button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 snap-x snap-mandatory">
            {mockCommunities.slice(0, 3).map(community => (
              <Card 
                key={community.id}
                onClick={() => viewCommunity(community)}
                className="flex-shrink-0 w-[280px] overflow-hidden cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-2 snap-start"
              >
                <div className="h-36 overflow-hidden bg-muted/30">
                  <img 
                    src={community.imageUrl} 
                    alt={community.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2">{community.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {community.description}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-2" />
                    <span className="font-medium">{community.memberCount.toLocaleString()} members</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* People You May Connect With */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold">People You May Connect With</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentScreen('connect')}
            >
              View all
            </Button>
          </div>
          
          <div className="space-y-4">
            {mockConnectionProfiles.slice(0, 2).map(profile => (
              <Card 
                key={profile.id}
                onClick={() => viewProfile(profile)}
                className="p-4 cursor-pointer hover:shadow-lg transition-all active:scale-[0.98] border-2"
              >
                <div className="flex gap-4">
                  <Avatar className="w-16 h-16 flex-shrink-0 border-2 border-muted">
                    <AvatarImage src={profile.avatar} />
                    <AvatarFallback className="font-semibold">{profile.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{profile.name}</h3>
                      {profile.role === 'ally' && (
                        <Badge variant="secondary" className="text-xs">Ally</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {profile.bio}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {profile.interests.slice(0, 3).map(interest => (
                        <Badge key={interest} variant="outline" className="text-xs">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Upcoming Workshops */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Upcoming Workshops</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                setCurrentScreen('explore');
              }}
            >
              View all
            </Button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
            {mockWorkshops.slice(0, 3).map(workshop => (
              <Card 
                key={workshop.id}
                onClick={() => viewWorkshop(workshop)}
                className="flex-shrink-0 w-72 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="h-32 overflow-hidden">
                  <img 
                    src={workshop.imageUrl} 
                    alt={workshop.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {workshop.isFree && (
                      <Badge variant="secondary" className="text-xs">Free</Badge>
                    )}
                    <Badge variant="outline" className="text-xs">{workshop.category}</Badge>
                  </div>
                  <h3 className="font-semibold mb-2">{workshop.title}</h3>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(workshop.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Accessible Venues Near You */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Accessible Venues Near You</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                setCurrentScreen('explore');
              }}
            >
              View all
            </Button>
          </div>
          
          <div className="space-y-3">
            {mockVenues.slice(0, 2).map(venue => (
              <Card 
                key={venue.id}
                onClick={() => viewVenue(venue)}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden">
                    <img 
                      src={venue.imageUrl} 
                      alt={venue.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 py-3 pr-4 min-w-0">
                    <h3 className="font-semibold mb-1">{venue.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {venue.description}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1" />
                      {venue.distance}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Well-being Insights Preview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Well-being Insights</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentScreen('wellbeing-insights')}
            >
              View all
            </Button>
          </div>
          
          <Card className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Your progress this week</h3>
                <p className="text-sm text-muted-foreground">
                  You're building healthy habits! Keep checking in to see more insights.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}