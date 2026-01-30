import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, MapPin, Heart, MessageCircle } from 'lucide-react';

export function ProfileDetailScreen() {
  const { selectedProfile, setCurrentScreen } = useApp();
  
  if (!selectedProfile) return null;
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-6 pb-12">
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setCurrentScreen('connect')}
          className="mb-6 w-10 h-10 rounded-full"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        <div className="text-center">
          <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-white shadow-lg">
            <AvatarImage src={selectedProfile.avatar} />
            <AvatarFallback className="text-4xl">
              {selectedProfile.name[0]}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-2xl font-semibold">{selectedProfile.name}</h1>
            {selectedProfile.age && (
              <span className="text-xl text-muted-foreground">{selectedProfile.age}</span>
            )}
          </div>
          
          {selectedProfile.role === 'ally' && (
            <Badge variant="secondary" className="mb-3">Support Ally</Badge>
          )}
          
          {selectedProfile.location && (
            <div className="flex items-center justify-center text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">
                {selectedProfile.location} • {selectedProfile.distance}
              </span>
            </div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="px-6 -mt-6 relative z-10 space-y-4">
        {/* Bio */}
        <Card className="p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-3">About</h3>
          <p className="text-muted-foreground leading-relaxed">
            {selectedProfile.bio}
          </p>
        </Card>
        
        {/* Interests */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-3">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {selectedProfile.interests.map(interest => (
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </div>
        </Card>
        
        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button 
            variant="outline" 
            className="min-h-[52px]"
            onClick={() => setCurrentScreen('connect')}
          >
            <Heart className="mr-2 h-5 w-5" />
            Like
          </Button>
          
          <Button 
            className="min-h-[52px]"
            onClick={() => alert('Chat feature coming soon!')}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Message
          </Button>
        </div>
      </div>
    </div>
  );
}
