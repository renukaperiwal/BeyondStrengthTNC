import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { ArrowLeft, Check } from 'lucide-react';

const communicationOptions = [
  { id: 'text-chat', label: 'Text Chat' },
  { id: 'voice-calls', label: 'Voice Calls' },
  { id: 'video-calls', label: 'Video Calls' },
  { id: 'in-person', label: 'In-Person Meetups' },
];

export function ConnectProfileCreateStep5() {
  const { setCurrentScreen } = useApp();
  const [comfortBoundaries, setComfortBoundaries] = useState('');
  const [communicationPrefs, setCommunicationPrefs] = useState<string[]>(['text-chat']);
  
  const maxBoundariesLength = 200;
  const remainingChars = maxBoundariesLength - comfortBoundaries.length;
  
  const toggleCommunication = (id: string) => {
    if (communicationPrefs.includes(id)) {
      // Keep at least one selected
      if (communicationPrefs.length > 1) {
        setCommunicationPrefs(communicationPrefs.filter(i => i !== id));
      }
    } else {
      setCommunicationPrefs([...communicationPrefs, id]);
    }
  };
  
  const handleContinue = () => {
    localStorage.setItem('connectProfile_accessibility', JSON.stringify({
      comfortBoundaries,
      communicationPreferences: communicationPrefs,
    }));
    
    setCurrentScreen('connect-profile-preview');
  };
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step4')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm text-muted-foreground">Step 5 of 5</p>
          <div className="flex gap-1 justify-center mt-1">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={handleContinue}
          className="text-sm"
        >
          Skip
        </Button>
      </div>
      
      {/* Content */}
      <div className="p-6 max-w-md mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Comfort & Communication</h1>
          <p className="text-muted-foreground leading-relaxed">
            Optional: Set boundaries that make you comfortable
          </p>
        </div>
        
        {/* Communication Preferences */}
        <div>
          <h3 className="font-semibold mb-3">Preferred Ways to Connect</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Select all communication methods you're comfortable with
          </p>
          <div className="space-y-3">
            {communicationOptions.map(option => {
              const isSelected = communicationPrefs.includes(option.id);
              return (
                <Card
                  key={option.id}
                  onClick={() => toggleCommunication(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50 hover:bg-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{option.label}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Comfort Boundaries */}
        <div>
          <h3 className="font-semibold mb-3">Comfort Boundaries</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Share any boundaries or preferences (optional)
          </p>
          <textarea
            value={comfortBoundaries}
            onChange={(e) => setComfortBoundaries(e.target.value)}
            placeholder="Example: I prefer text chat before voice calls, or I'm more comfortable meeting in public spaces..."
            maxLength={maxBoundariesLength}
            rows={5}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground font-medium focus:outline-none focus:ring-4 focus:ring-ring/20 focus:border-primary resize-none"
          />
          <div className="flex justify-end mt-1">
            <p className={`text-sm ${remainingChars < 50 ? 'text-orange-500' : 'text-muted-foreground'}`}>
              {remainingChars} remaining
            </p>
          </div>
        </div>
        
        <Card className="p-4 bg-accent/30 border-accent">
          <p className="text-sm text-muted-foreground">
            💡 Tip: Setting clear boundaries helps create respectful connections. You can always update these later.
          </p>
        </Card>
        
        <Card className="p-4 bg-primary/5 border-primary/20">
          <p className="text-sm font-semibold mb-2">Your Privacy Matters</p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All information is optional and can be hidden. "Prefer not to say" is always respected in this community.
          </p>
        </Card>
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            className="w-full min-h-[56px] text-lg"
          >
            Preview Profile
          </Button>
        </div>
      </div>
    </div>
  );
}
