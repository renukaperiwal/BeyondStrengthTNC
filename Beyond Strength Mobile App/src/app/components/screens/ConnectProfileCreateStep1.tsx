import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { ArrowLeft, Camera, X, GripVertical } from 'lucide-react';
import { toast } from 'sonner';
import type { ConnectPhoto } from '@/context/ConnectContext';

export function ConnectProfileCreateStep1() {
  const { setCurrentScreen } = useApp();
  const [photos, setPhotos] = useState<ConnectPhoto[]>([]);
  
  const handleAddPhoto = () => {
    // In a real app, this would open image picker
    const newPhoto: ConnectPhoto = {
      id: `photo-${Date.now()}`,
      url: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=400&h=400&fit=crop`,
      order: photos.length,
    };
    
    if (photos.length < 5) {
      setPhotos([...photos, newPhoto]);
      toast.success('Photo added');
    } else {
      toast.error('Maximum 5 photos allowed');
    }
  };
  
  const handleRemovePhoto = (id: string) => {
    setPhotos(photos.filter(p => p.id !== id).map((p, index) => ({
      ...p,
      order: index,
    })));
    toast.success('Photo removed');
  };
  
  const handleContinue = () => {
    // Save to temporary state and move to next step
    localStorage.setItem('connectProfile_photos', JSON.stringify(photos));
    setCurrentScreen('connect-profile-create-step2');
  };
  
  const handleSkip = () => {
    localStorage.setItem('connectProfile_photos', JSON.stringify([]));
    setCurrentScreen('connect-profile-create-step2');
  };
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm text-muted-foreground">Step 1 of 5</p>
          <div className="flex gap-1 justify-center mt-1">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={handleSkip}
          className="text-sm"
        >
          Skip
        </Button>
      </div>
      
      {/* Content */}
      <div className="p-6 max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-2">Add Profile Photos</h1>
          <p className="text-muted-foreground leading-relaxed">
            Choose 1-5 photos that show your personality. Your first photo will be your main profile picture.
          </p>
        </div>
        
        {/* Photo Grid */}
        <div className="space-y-4">
          {/* Main Photo */}
          {photos.length > 0 ? (
            <Card className="relative overflow-hidden group">
              <div className="aspect-square">
                <img
                  src={photos[0].url}
                  alt="Main profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-3 left-3">
                <div className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-md">
                  Main Photo
                </div>
              </div>
              <button
                onClick={() => handleRemovePhoto(photos[0].id)}
                className="absolute top-3 right-3 w-8 h-8 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </Card>
          ) : (
            <Card
              onClick={handleAddPhoto}
              className="aspect-square border-2 border-dashed border-border hover:border-primary hover:bg-accent/50 cursor-pointer transition-all flex flex-col items-center justify-center text-center p-6"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <p className="font-semibold mb-1">Add Main Photo</p>
              <p className="text-sm text-muted-foreground">
                This will be the first photo others see
              </p>
            </Card>
          )}
          
          {/* Additional Photos */}
          <div className="grid grid-cols-2 gap-4">
            {photos.slice(1).map((photo, index) => (
              <Card key={photo.id} className="relative overflow-hidden group">
                <div className="aspect-square">
                  <img
                    src={photo.url}
                    alt={`Photo ${index + 2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => handleRemovePhoto(photo.id)}
                  className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute top-2 left-2 w-7 h-7 bg-black/60 text-white rounded-full flex items-center justify-center">
                  <GripVertical className="w-4 h-4" />
                </div>
              </Card>
            ))}
            
            {/* Add More Button */}
            {photos.length > 0 && photos.length < 5 && (
              <Card
                onClick={handleAddPhoto}
                className="aspect-square border-2 border-dashed border-border hover:border-primary hover:bg-accent/50 cursor-pointer transition-all flex flex-col items-center justify-center"
              >
                <Camera className="w-8 h-8 text-muted-foreground mb-2" />
                <p className="text-sm font-medium">Add Photo</p>
              </Card>
            )}
          </div>
        </div>
        
        {photos.length > 1 && (
          <Card className="mt-6 p-4 bg-accent/30 border-accent">
            <p className="text-sm text-muted-foreground text-center">
              💡 Tip: Drag photos to reorder them (coming soon)
            </p>
          </Card>
        )}
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            disabled={photos.length === 0}
            className="w-full min-h-[56px] text-lg"
          >
            Continue {photos.length > 0 && `(${photos.length} photo${photos.length > 1 ? 's' : ''})`}
          </Button>
        </div>
      </div>
    </div>
  );
}
