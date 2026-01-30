import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useConnect } from '@/context/ConnectContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Heart, X, MapPin, Info, User, Settings } from 'lucide-react';
import { mockConnectionProfiles } from '@/data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { ConnectProfileSetup } from '@/app/components/screens/ConnectProfileSetup';

export function ConnectScreen() {
  const { swipedProfiles, addSwipedProfile, matches, addMatch, setSelectedProfile, setCurrentScreen } = useApp();
  const { hasProfile } = useConnect();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [lastMatch, setLastMatch] = useState<typeof mockConnectionProfiles[0] | null>(null);
  
  // Show setup screen if no profile
  if (!hasProfile) {
    return <ConnectProfileSetup />;
  }
  
  const availableProfiles = mockConnectionProfiles.filter(
    p => !swipedProfiles.includes(p.id)
  );
  
  const currentProfile = availableProfiles[currentIndex];
  
  const handleSwipe = (liked: boolean) => {
    if (!currentProfile) return;
    
    addSwipedProfile(currentProfile.id);
    
    if (liked) {
      // Simulate match (in real app, check if other user also liked)
      const isMatch = Math.random() > 0.5;
      if (isMatch) {
        addMatch({
          id: `match-${currentProfile.id}`,
          profile: currentProfile,
          matchedAt: new Date(),
        });
        setLastMatch(currentProfile);
        setShowMatch(true);
        setTimeout(() => setShowMatch(false), 3000);
      }
    }
    
    setCurrentIndex(prev => prev + 1);
  };
  
  const viewMatch = (profile: typeof mockConnectionProfiles[0]) => {
    setSelectedProfile(profile);
    setCurrentScreen('profile-detail');
  };
  
  return (
    <div className="pb-20">
      {/* Match modal */}
      <AnimatePresence>
        {showMatch && lastMatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: 2 }}
              >
                <Heart className="w-24 h-24 mx-auto text-primary mb-4" fill="currentColor" />
              </motion.div>
              <h2 className="text-3xl font-semibold text-white mb-2">It's a Match!</h2>
              <p className="text-white/80 mb-4">
                You and {lastMatch.name} connected
              </p>
              <Avatar className="w-20 h-20 mx-auto border-4 border-primary">
                <AvatarImage src={lastMatch.avatar} />
                <AvatarFallback>{lastMatch.name[0]}</AvatarFallback>
              </Avatar>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Header */}
      <div className="bg-card border-b border-border p-6 flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Connect</h1>
          <p className="text-muted-foreground">Find friends who understand</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('connect-profile-management')}
            aria-label="My Profile"
          >
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {/* Content */}
      <Tabs defaultValue="discover" className="flex flex-col h-full">
        <TabsList className="w-full rounded-none border-b bg-card h-auto p-0">
          <TabsTrigger 
            value="discover" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            Discover
          </TabsTrigger>
          <TabsTrigger 
            value="matches" 
            className="flex-1 min-h-[48px] rounded-none data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold"
          >
            Matches ({matches.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="discover" className="mt-0 flex-1">
          <div className="p-6">
            {availableProfiles.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-lg font-medium mb-2">No more profiles</p>
                <p className="text-muted-foreground">
                  Check back later for new connections
                </p>
              </div>
            ) : currentProfile ? (
              <div className="max-w-md mx-auto">
                <Card className="overflow-hidden shadow-xl mb-6">
                  {/* Profile image */}
                  <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Avatar className="w-48 h-48 border-4 border-white">
                        <AvatarImage src={currentProfile.avatar} />
                        <AvatarFallback className="text-4xl">
                          {currentProfile.name[0]}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  
                  {/* Profile info */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <h2 className="text-2xl font-semibold">{currentProfile.name}</h2>
                      {currentProfile.age && (
                        <span className="text-xl text-muted-foreground">{currentProfile.age}</span>
                      )}
                      {currentProfile.role === 'ally' && (
                        <Badge variant="secondary">Ally</Badge>
                      )}
                    </div>
                    
                    {currentProfile.location && (
                      <div className="flex items-center text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">
                          {currentProfile.location} • {currentProfile.distance}
                        </span>
                      </div>
                    )}
                    
                    <p className="text-foreground mb-4 leading-relaxed">
                      {currentProfile.bio}
                    </p>
                    
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-2">Interests</p>
                      <div className="flex flex-wrap gap-2">
                        {currentProfile.interests.map(interest => (
                          <Badge key={interest} variant="outline">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* Swipe buttons */}
                <div className="flex items-center justify-center gap-6">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handleSwipe(false)}
                    className="w-16 h-16 rounded-full border-2 hover:bg-destructive/10 hover:border-destructive hover:text-destructive"
                  >
                    <X className="w-8 h-8" />
                  </Button>
                  
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => {
                      setSelectedProfile(currentProfile);
                      setCurrentScreen('profile-detail');
                    }}
                    className="w-14 h-14 rounded-full border-2"
                  >
                    <Info className="w-6 h-6" />
                  </Button>
                  
                  <Button
                    size="icon"
                    onClick={() => handleSwipe(true)}
                    className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90"
                  >
                    <Heart className="w-8 h-8" fill="currentColor" />
                  </Button>
                </div>
                
                <p className="text-center text-sm text-muted-foreground mt-6">
                  {availableProfiles.length - 1} more profiles to discover
                </p>
              </div>
            ) : null}
          </div>
        </TabsContent>
        
        <TabsContent value="matches" className="mt-0">
          <div className="p-6">
            {matches.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-lg font-medium mb-2">No matches yet</p>
                <p className="text-muted-foreground">
                  Start swiping to make connections
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {matches.map(match => (
                  <Card 
                    key={match.id}
                    onClick={() => viewMatch(match.profile)}
                    className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={match.profile.avatar} />
                        <AvatarFallback>{match.profile.name[0]}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{match.profile.name}</h3>
                          {match.profile.role === 'ally' && (
                            <Badge variant="secondary" className="text-xs">Ally</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {match.profile.bio}
                        </p>
                      </div>
                      
                      <Button size="sm">
                        Chat
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
            
            {matches.length > 0 && (
              <Card className="mt-6 p-4 bg-accent/30 border-accent">
                <p className="text-sm text-muted-foreground text-center">
                  💬 Chat feature coming soon! You can still view profiles and build connections.
                </p>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}