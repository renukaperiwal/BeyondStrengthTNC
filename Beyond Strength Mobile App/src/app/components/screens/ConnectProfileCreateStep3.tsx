import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Card } from '@/app/components/ui/card';
import { ArrowLeft, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const popularInterests = [
  'Music',
  'Sports',
  'Reading',
  'Travel',
  'Art',
  'Fitness',
  'Gaming',
  'Cooking',
  'Photography',
  'Movies',
  'Yoga',
  'Hiking',
  'Dance',
  'Writing',
  'Meditation',
  'Crafts',
  'Pets',
  'Technology',
  'Fashion',
  'Gardening',
];

export function ConnectProfileCreateStep3() {
  const { setCurrentScreen } = useApp();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [customInterests, setCustomInterests] = useState<string[]>([]);
  
  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      if (selectedInterests.length + customInterests.length >= 10) {
        toast.error('Maximum 10 interests allowed');
        return;
      }
      setSelectedInterests([...selectedInterests, interest]);
    }
  };
  
  const addCustomInterest = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    
    if (selectedInterests.length + customInterests.length >= 10) {
      toast.error('Maximum 10 interests allowed');
      return;
    }
    
    if (customInterests.includes(trimmed) || selectedInterests.includes(trimmed)) {
      toast.error('Interest already added');
      return;
    }
    
    setCustomInterests([...customInterests, trimmed]);
    setCustomInput('');
    toast.success('Custom interest added');
  };
  
  const removeCustomInterest = (interest: string) => {
    setCustomInterests(customInterests.filter(i => i !== interest));
  };
  
  const handleContinue = () => {
    if (selectedInterests.length + customInterests.length < 3) {
      toast.error('Please select at least 3 interests');
      return;
    }
    
    localStorage.setItem('connectProfile_interests', JSON.stringify({
      interests: selectedInterests,
      customInterests,
    }));
    
    setCurrentScreen('connect-profile-create-step4');
  };
  
  const totalSelected = selectedInterests.length + customInterests.length;
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step2')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm text-muted-foreground">Step 3 of 5</p>
          <div className="flex gap-1 justify-center mt-1">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
          </div>
        </div>
        <div className="w-12" />
      </div>
      
      {/* Content */}
      <div className="p-6 max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-2">Your Interests & Hobbies</h1>
          <p className="text-muted-foreground leading-relaxed">
            Select at least 3 interests to help find great matches
          </p>
          <div className="mt-3">
            <Badge variant={totalSelected >= 3 ? 'default' : 'secondary'} className="text-sm">
              {totalSelected} selected {totalSelected >= 3 ? '✓' : `(${3 - totalSelected} more needed)`}
            </Badge>
          </div>
        </div>
        
        {/* Selected Interests Summary */}
        {totalSelected > 0 && (
          <Card className="p-4 mb-6 bg-primary/5 border-primary/20">
            <p className="text-sm font-semibold mb-2">Your Interests:</p>
            <div className="flex flex-wrap gap-2">
              {selectedInterests.map(interest => (
                <Badge key={interest} variant="default" className="text-sm">
                  {interest}
                </Badge>
              ))}
              {customInterests.map(interest => (
                <Badge key={interest} variant="default" className="text-sm gap-1">
                  {interest}
                  <button onClick={() => removeCustomInterest(interest)}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </Card>
        )}
        
        {/* Popular Interests */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Popular Interests</h3>
          <div className="flex flex-wrap gap-2">
            {popularInterests.map(interest => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all min-h-[44px] ${
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-card border-2 border-border hover:border-primary hover:bg-accent'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Custom Interest */}
        <div>
          <h3 className="font-semibold mb-3">Add Your Own</h3>
          <div className="flex gap-2">
            <Input
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomInterest();
                }
              }}
              placeholder="Type your interest..."
              maxLength={30}
              className="flex-1 min-h-[48px]"
            />
            <Button
              onClick={addCustomInterest}
              disabled={!customInput.trim()}
              size="icon"
              className="min-w-[48px] min-h-[48px]"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        <Card className="mt-6 p-4 bg-accent/30 border-accent">
          <p className="text-sm text-muted-foreground">
            💡 Tip: Choose interests that truly excite you - they help you connect with like-minded people!
          </p>
        </Card>
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            disabled={totalSelected < 3}
            className="w-full min-h-[56px] text-lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
