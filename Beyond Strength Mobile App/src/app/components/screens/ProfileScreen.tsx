import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, Settings, Heart, Users, Calendar, MapPin } from 'lucide-react';
import { mockCommunities, mockWorkshops } from '@/data/mockData';

export function ProfileScreen() {
  const { user, setCurrentScreen, joinedCommunities, bookedWorkshops } = useApp();
  
  const myCommunitiesCount = joinedCommunities.length;
  const myWorkshopsCount = bookedWorkshops.length;
  
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-[#14B8A6] text-primary-foreground p-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('home')}
            className="text-primary-foreground hover:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('settings')}
            className="text-primary-foreground hover:bg-white/10"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-white/20">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback className="text-2xl bg-white/20 text-primary-foreground">
              {user?.name?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          
          <h1 className="text-2xl font-semibold mb-2">{user?.name}</h1>
          <div className="flex items-center justify-center gap-2 mb-3">
            <Badge variant="secondary" className="bg-white/20 text-primary-foreground border-0">
              {user?.role === 'primary' ? 'Primary User' : 'Support Ally'}
            </Badge>
          </div>
          
          {user?.location && (
            <div className="flex items-center justify-center text-primary-foreground/80">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{user.location}</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="px-6 -mt-6 relative z-10">
        {/* Stats */}
        <Card className="p-6 shadow-lg mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-semibold mb-1">{myCommunitiesCount}</p>
              <p className="text-sm text-muted-foreground">Communities</p>
            </div>
            <div className="border-x border-border">
              <p className="text-2xl font-semibold mb-1">{myWorkshopsCount}</p>
              <p className="text-sm text-muted-foreground">Workshops</p>
            </div>
            <div>
              <p className="text-2xl font-semibold mb-1">0</p>
              <p className="text-sm text-muted-foreground">Connections</p>
            </div>
          </div>
        </Card>
        
        {/* Bio */}
        {user?.bio && (
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-muted-foreground leading-relaxed">{user.bio}</p>
          </Card>
        )}
        
        {/* Interests/Conditions */}
        {(user?.interests || user?.conditions) && (
          <Card className="p-6 mb-6">
            {user.conditions && user.conditions.length > 0 && (
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-3">My Needs</h3>
                <div className="flex flex-wrap gap-2">
                  {user.conditions.map(condition => (
                    <Badge key={condition} variant="secondary">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {user.interests && user.interests.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {user.interests.map(interest => (
                    <Badge key={interest} variant="outline">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}
        
        {/* Goals */}
        {user?.goals && user.goals.length > 0 && (
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold mb-3">My Goals</h3>
            <div className="space-y-2">
              {user.goals.map(goal => (
                <div key={goal} className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="capitalize">{goal}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
        
        {/* My Communities */}
        {myCommunitiesCount > 0 && (
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">My Communities</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentScreen('communities')}
              >
                View all
              </Button>
            </div>
            
            <div className="space-y-2">
              {mockCommunities
                .filter(c => joinedCommunities.includes(c.id))
                .slice(0, 3)
                .map(community => (
                  <div key={community.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={community.imageUrl} 
                        alt={community.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium line-clamp-1">{community.name}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="w-3 h-3 mr-1" />
                        {community.memberCount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        )}
        
        {/* Booked Workshops */}
        {myWorkshopsCount > 0 && (
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Upcoming Workshops</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentScreen('explore')}
              >
                View all
              </Button>
            </div>
            
            <div className="space-y-2">
              {mockWorkshops
                .filter(w => bookedWorkshops.includes(w.id))
                .slice(0, 3)
                .map(workshop => (
                  <div key={workshop.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={workshop.imageUrl} 
                        alt={workshop.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium line-clamp-1">{workshop.title}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(workshop.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
