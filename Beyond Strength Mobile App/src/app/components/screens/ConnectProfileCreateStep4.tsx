import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { ArrowLeft, Users, UserCheck, Globe, Check } from 'lucide-react';
import { toast } from 'sonner';

const lookingForOptions = [
  { id: 'friendship', label: 'Friendship', icon: Users },
  { id: 'activity-partner', label: 'Activity Partner', icon: UserCheck },
  { id: 'community', label: 'Community Connection', icon: Globe },
];

const visibilityOptions = [
  {
    id: 'everyone',
    label: 'Everyone',
    description: 'All Beyond Strength users can see your profile',
  },
  {
    id: 'verified',
    label: 'Verified Users Only',
    description: 'Only users who completed verification',
  },
  {
    id: 'my-communities',
    label: 'My Communities',
    description: 'Only members of communities you joined',
  },
];

const connectionOptions = [
  {
    id: 'everyone',
    label: 'Everyone',
    description: 'Anyone can send you connection requests',
  },
  {
    id: 'verified',
    label: 'Verified Users Only',
    description: 'Only verified users can connect',
  },
  {
    id: 'mutual-interests',
    label: 'Mutual Interests',
    description: 'Only users with shared interests',
  },
];

export function ConnectProfileCreateStep4() {
  const { setCurrentScreen } = useApp();
  const [lookingFor, setLookingFor] = useState<string[]>(['friendship']);
  const [visibility, setVisibility] = useState('everyone');
  const [connection, setConnection] = useState('everyone');
  
  const toggleLookingFor = (id: string) => {
    if (lookingFor.includes(id)) {
      if (lookingFor.length > 1) {
        setLookingFor(lookingFor.filter(i => i !== id));
      } else {
        toast.error('Select at least one option');
      }
    } else {
      setLookingFor([...lookingFor, id]);
    }
  };
  
  const handleContinue = () => {
    localStorage.setItem('connectProfile_preferences', JSON.stringify({
      lookingFor,
      visibilityPreference: visibility,
      connectionPreference: connection,
    }));
    
    setCurrentScreen('connect-profile-create-step5');
  };
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step3')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm text-muted-foreground">Step 4 of 5</p>
          <div className="flex gap-1 justify-center mt-1">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
          </div>
        </div>
        <div className="w-12" />
      </div>
      
      {/* Content */}
      <div className="p-6 max-w-md mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Connection Preferences</h1>
          <p className="text-muted-foreground leading-relaxed">
            Help us match you with the right people
          </p>
        </div>
        
        {/* What are you looking for */}
        <div>
          <h3 className="font-semibold mb-3">What are you looking for?</h3>
          <p className="text-sm text-muted-foreground mb-4">Select all that apply</p>
          <div className="space-y-3">
            {lookingForOptions.map(option => {
              const Icon = option.icon;
              const isSelected = lookingFor.includes(option.id);
              return (
                <Card
                  key={option.id}
                  onClick={() => toggleLookingFor(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50 hover:bg-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-primary/10' : 'bg-muted'
                    }`}>
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{option.label}</p>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Visibility Preferences */}
        <div>
          <h3 className="font-semibold mb-3">Who can see your profile?</h3>
          <div className="space-y-3">
            {visibilityOptions.map(option => {
              const isSelected = visibility === option.id;
              return (
                <Card
                  key={option.id}
                  onClick={() => setVisibility(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50 hover:bg-accent/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{option.label}</p>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Connection Preferences */}
        <div>
          <h3 className="font-semibold mb-3">Who can connect with you?</h3>
          <div className="space-y-3">
            {connectionOptions.map(option => {
              const isSelected = connection === option.id;
              return (
                <Card
                  key={option.id}
                  onClick={() => setConnection(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50 hover:bg-accent/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{option.label}</p>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            className="w-full min-h-[56px] text-lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
