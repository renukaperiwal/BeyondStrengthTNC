import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useConnect, ConnectProfileData, ConnectPhoto } from '@/context/ConnectContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, MapPin, Heart, Edit, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function ConnectProfilePreview() {
  const { setCurrentScreen } = useApp();
  const { createProfile } = useConnect();
  const [profileData, setProfileData] = useState<Partial<ConnectProfileData> | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  useEffect(() => {
    // Load all data from localStorage
    const photos = JSON.parse(localStorage.getItem('connectProfile_photos') || '[]') as ConnectPhoto[];
    const basic = JSON.parse(localStorage.getItem('connectProfile_basic') || '{}');
    const interests = JSON.parse(localStorage.getItem('connectProfile_interests') || '{}');
    const preferences = JSON.parse(localStorage.getItem('connectProfile_preferences') || '{}');
    const accessibility = JSON.parse(localStorage.getItem('connectProfile_accessibility') || '{}');
    
    setProfileData({
      photos,
      displayName: basic.displayName,
      ageRange: basic.ageRange,
      location: basic.location,
      bio: basic.bio,
      interests: interests.interests || [],
      customInterests: interests.customInterests || [],
      lookingFor: preferences.lookingFor || [],
      visibilityPreference: preferences.visibilityPreference,
      connectionPreference: preferences.connectionPreference,
      comfortBoundaries: accessibility.comfortBoundaries,
      communicationPreferences: accessibility.communicationPreferences || [],
    });
  }, []);
  
  const handlePublish = () => {
    if (!profileData) return;
    
    createProfile(profileData as ConnectProfileData);
    
    // Clean up localStorage
    localStorage.removeItem('connectProfile_photos');
    localStorage.removeItem('connectProfile_basic');
    localStorage.removeItem('connectProfile_interests');
    localStorage.removeItem('connectProfile_preferences');
    localStorage.removeItem('connectProfile_accessibility');
    
    toast.success('Profile published successfully!');
    setCurrentScreen('connect');
  };
  
  if (!profileData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading preview...</p>
      </div>
    );
  }
  
  const allInterests = [...(profileData.interests || []), ...(profileData.customInterests || [])];
  const photos = profileData.photos || [];
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step5')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <p className="font-semibold">Profile Preview</p>
        <div className="w-12" />
      </div>
      
      {/* Preview Card */}
      <div className="p-6 max-w-md mx-auto">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-3">
            <Sparkles className="w-4 h-4" />
            <p className="text-sm font-semibold">How you'll appear to others</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Review your profile before publishing
          </p>
        </div>
        
        <Card className="overflow-hidden shadow-xl mb-6">
          {/* Profile Images */}
          {photos.length > 0 ? (
            <div className="relative">
              <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src={photos[currentImageIndex]?.url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {photos.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {photos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'bg-white w-6'
                          : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center p-6">
                <Heart className="w-16 h-16 mx-auto text-primary/50 mb-2" />
                <p className="text-muted-foreground">No photos added</p>
              </div>
            </div>
          )}
          
          {/* Profile Info */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-2xl font-semibold">{profileData.displayName}</h2>
              {profileData.ageRange && (
                <span className="text-xl text-muted-foreground">{profileData.ageRange}</span>
              )}
            </div>
            
            {profileData.location && (
              <div className="flex items-center text-muted-foreground mb-4">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{profileData.location}</span>
              </div>
            )}
            
            <p className="text-foreground mb-4 leading-relaxed">
              {profileData.bio}
            </p>
            
            {/* Looking For */}
            {profileData.lookingFor && profileData.lookingFor.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Looking for</p>
                <div className="flex flex-wrap gap-2">
                  {profileData.lookingFor.map(item => (
                    <Badge key={item} variant="secondary">
                      {item === 'activity-partner' ? 'Activity Partner' : 
                       item === 'community' ? 'Community Connection' : 
                       'Friendship'}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            {/* Interests */}
            {allInterests.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Interests</p>
                <div className="flex flex-wrap gap-2">
                  {allInterests.map(interest => (
                    <Badge key={interest} variant="outline">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>
        
        {/* Edit Options */}
        <Card className="p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold mb-1">Need to make changes?</p>
              <p className="text-sm text-muted-foreground">You can edit anytime after publishing</p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentScreen('connect-profile-create-step1')}
            >
              <Edit className="w-5 h-5" />
            </Button>
          </div>
        </Card>
        
        <Card className="p-4 bg-primary/5 border-primary/20">
          <p className="text-sm text-muted-foreground leading-relaxed">
            ✨ Your profile respects your privacy settings. Only users matching your preferences will see it.
          </p>
        </Card>
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto space-y-3">
          <Button
            onClick={handlePublish}
            className="w-full min-h-[56px] text-lg"
          >
            Publish Profile
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentScreen('connect-profile-create-step1')}
            className="w-full min-h-[48px]"
          >
            Go Back & Edit
          </Button>
        </div>
      </div>
    </div>
  );
}
