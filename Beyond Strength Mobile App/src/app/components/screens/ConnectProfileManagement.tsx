import { useApp } from '@/context/AppContext';
import { useConnect } from '@/context/ConnectContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ArrowLeft, Edit, Pause, Play, Trash2, Eye, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export function ConnectProfileManagement() {
  const { setCurrentScreen } = useApp();
  const { userProfile, pauseProfile, resumeProfile, deleteProfile } = useConnect();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  if (!userProfile) {
    setCurrentScreen('connect');
    return null;
  }
  
  const handlePauseToggle = () => {
    if (userProfile.isPaused) {
      resumeProfile();
      toast.success('Profile is now visible');
    } else {
      pauseProfile();
      toast.success('Profile hidden from others');
    }
  };
  
  const handleDelete = () => {
    deleteProfile();
    toast.success('Profile deleted');
    setCurrentScreen('connect');
  };
  
  const allInterests = [...userProfile.interests, ...userProfile.customInterests];
  const photos = userProfile.photos || [];
  
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <p className="font-semibold">My Profile</p>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step1')}
        >
          <Edit className="w-5 h-5" />
        </Button>
      </div>
      
      {/* Profile Status */}
      <div className="p-6 max-w-md mx-auto space-y-6">
        <Card className={`p-4 ${userProfile.isPaused ? 'bg-orange-500/10 border-orange-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${userProfile.isPaused ? 'bg-orange-500' : 'bg-green-500'}`} />
              <div>
                <p className="font-semibold">
                  {userProfile.isPaused ? 'Profile Paused' : 'Profile Active'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {userProfile.isPaused ? 'Hidden from others' : 'Visible to matches'}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePauseToggle}
            >
              {userProfile.isPaused ? (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              )}
            </Button>
          </div>
        </Card>
        
        {/* Profile Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Profile Preview</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentScreen('connect-profile-preview')}
            >
              <Eye className="w-4 h-4 mr-2" />
              Full View
            </Button>
          </div>
          
          <Card className="overflow-hidden">
            {photos.length > 0 && (
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src={photos[0].url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xl font-semibold">{userProfile.displayName}</h3>
                {userProfile.ageRange && (
                  <span className="text-lg text-muted-foreground">{userProfile.ageRange}</span>
                )}
              </div>
              
              {userProfile.location && (
                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{userProfile.location}</span>
                </div>
              )}
              
              <p className="text-foreground mb-4 leading-relaxed line-clamp-3">
                {userProfile.bio}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {allInterests.slice(0, 5).map(interest => (
                  <Badge key={interest} variant="outline" className="text-xs">
                    {interest}
                  </Badge>
                ))}
                {allInterests.length > 5 && (
                  <Badge variant="secondary" className="text-xs">
                    +{allInterests.length - 5} more
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        </div>
        
        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Card
              onClick={() => setCurrentScreen('connect-profile-create-step1')}
              className="p-4 cursor-pointer hover:bg-accent/50 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Edit className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">Edit Profile</p>
                  <p className="text-sm text-muted-foreground">Update photos, bio, and interests</p>
                </div>
              </div>
            </Card>
            
            <Card
              onClick={handlePauseToggle}
              className="p-4 cursor-pointer hover:bg-accent/50 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  {userProfile.isPaused ? (
                    <Play className="w-5 h-5 text-orange-500" />
                  ) : (
                    <Pause className="w-5 h-5 text-orange-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">
                    {userProfile.isPaused ? 'Resume Profile' : 'Pause Profile'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {userProfile.isPaused ? 'Make your profile visible again' : 'Temporarily hide from matches'}
                  </p>
                </div>
              </div>
            </Card>
            
            <Card
              onClick={() => setShowDeleteConfirm(true)}
              className="p-4 cursor-pointer hover:bg-destructive/10 border-destructive/20 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-destructive/10 rounded-xl flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-destructive" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-destructive">Delete Profile</p>
                  <p className="text-sm text-muted-foreground">Permanently remove your Connect profile</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Profile Stats */}
        <Card className="p-5">
          <h3 className="font-semibold mb-4">Profile Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-primary">{photos.length}</p>
              <p className="text-sm text-muted-foreground">Photos</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-primary">{allInterests.length}</p>
              <p className="text-sm text-muted-foreground">Interests</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <Card className="max-w-sm w-full p-6">
            <h3 className="text-xl font-semibold mb-3">Delete Profile?</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              This will permanently delete your Connect profile. Your matches and conversations will be lost. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 min-h-[48px]"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="flex-1 min-h-[48px]"
              >
                Delete
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
