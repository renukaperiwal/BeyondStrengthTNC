import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Card } from '@/app/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function ConnectProfileCreateStep2() {
  const { setCurrentScreen } = useApp();
  const [displayName, setDisplayName] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');
  const [bio, setBio] = useState('');
  
  const maxBioLength = 300;
  const remainingChars = maxBioLength - bio.length;
  
  const isValid = displayName.trim().length >= 2 && bio.trim().length >= 20;
  
  const handleContinue = () => {
    if (!isValid) {
      toast.error('Please complete all required fields');
      return;
    }
    
    localStorage.setItem('connectProfile_basic', JSON.stringify({
      displayName,
      ageRange,
      location,
      bio,
    }));
    
    setCurrentScreen('connect-profile-create-step3');
  };
  
  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border p-5 flex items-center justify-between sticky top-0 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('connect-profile-create-step1')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 text-center">
          <p className="text-sm text-muted-foreground">Step 2 of 5</p>
          <div className="flex gap-1 justify-center mt-1">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-primary rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
            <div className="h-1 w-8 bg-muted rounded-full" />
          </div>
        </div>
        <div className="w-12" />
      </div>
      
      {/* Content */}
      <div className="p-6 max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-2">Tell Us About Yourself</h1>
          <p className="text-muted-foreground leading-relaxed">
            Share the basics so others can get to know you
          </p>
        </div>
        
        <div className="space-y-6">
          {/* Display Name */}
          <div>
            <label htmlFor="displayName" className="block font-semibold mb-2">
              Display Name <span className="text-destructive">*</span>
            </label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="What should we call you?"
              maxLength={50}
              className="min-h-[48px]"
            />
            <p className="text-sm text-muted-foreground mt-1">
              This is how you'll appear to others
            </p>
          </div>
          
          {/* Age Range */}
          <div>
            <label htmlFor="ageRange" className="block font-semibold mb-2">
              Age Range <span className="text-muted-foreground text-sm font-normal">(Optional)</span>
            </label>
            <select
              id="ageRange"
              value={ageRange}
              onChange={(e) => setAgeRange(e.target.value)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground font-medium focus:outline-none focus:ring-4 focus:ring-ring/20 focus:border-primary"
            >
              <option value="">Prefer not to say</option>
              <option value="18-24">18-24</option>
              <option value="25-34">25-34</option>
              <option value="35-44">35-44</option>
              <option value="45-54">45-54</option>
              <option value="55-64">55-64</option>
              <option value="65+">65+</option>
            </select>
          </div>
          
          {/* Location */}
          <div>
            <label htmlFor="location" className="block font-semibold mb-2">
              Location
            </label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, State"
              className="min-h-[48px]"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Your city helps find nearby connections
            </p>
          </div>
          
          {/* Bio */}
          <div>
            <label htmlFor="bio" className="block font-semibold mb-2">
              About You <span className="text-destructive">*</span>
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Share a bit about yourself, your interests, or what you're looking for in connections..."
              maxLength={maxBioLength}
              rows={5}
              className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground font-medium focus:outline-none focus:ring-4 focus:ring-ring/20 focus:border-primary resize-none"
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-sm text-muted-foreground">
                At least 20 characters
              </p>
              <p className={`text-sm ${remainingChars < 50 ? 'text-orange-500' : 'text-muted-foreground'}`}>
                {remainingChars} remaining
              </p>
            </div>
          </div>
        </div>
        
        <Card className="mt-6 p-4 bg-accent/30 border-accent">
          <p className="text-sm text-muted-foreground">
            💡 Tip: Be authentic! Share what makes you unique and what you're passionate about.
          </p>
        </Card>
      </div>
      
      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleContinue}
            disabled={!isValid}
            className="w-full min-h-[56px] text-lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
