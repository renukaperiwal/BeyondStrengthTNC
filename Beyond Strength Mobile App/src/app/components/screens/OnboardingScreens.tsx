import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Progress } from '@/app/components/ui/progress';
import { Card } from '@/app/components/ui/card';
import { Slider } from '@/app/components/ui/slider';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useState } from 'react';

const conditionOptions = [
  { id: 'mobility', label: 'Mobility needs', icon: '♿' },
  { id: 'neurodiversity', label: 'Neurodiversity', icon: '🧠' },
  { id: 'sensory', label: 'Sensory sensitivity', icon: '👂' },
  { id: 'chronic', label: 'Chronic conditions', icon: '💊' },
  { id: 'mental', label: 'Mental health', icon: '💚' },
  { id: 'visual', label: 'Visual needs', icon: '👁️' },
  { id: 'hearing', label: 'Hearing needs', icon: '🦻' },
  { id: 'prefer-not', label: 'Prefer not to say', icon: '🔒' },
];

const goalOptions = [
  { id: 'friends', label: 'Make friends', icon: '👥' },
  { id: 'isolation', label: 'Feel less isolated', icon: '🤝' },
  { id: 'workshops', label: 'Attend workshops', icon: '📚' },
  { id: 'wellbeing', label: 'Improve mental well-being', icon: '🌟' },
  { id: 'places', label: 'Discover accessible places', icon: '📍' },
  { id: 'support', label: 'Find support', icon: '💙' },
];

export function OnboardingScreens() {
  const { currentScreen, setCurrentScreen, onboardingData, setOnboardingData, setUser } = useApp();
  const step = parseInt(currentScreen.split('-')[1]);
  
  // Local state for each step
  const [selectedConditions, setSelectedConditions] = useState<string[]>(onboardingData.conditions || []);
  const [location, setLocation] = useState(onboardingData.location || '');
  const [radius, setRadius] = useState(onboardingData.preferredRadius || 10);
  const [preference, setPreference] = useState(onboardingData.onlineOfflinePreference || 'both');
  const [language, setLanguage] = useState(onboardingData.language || 'English');
  const [mood, setMood] = useState(onboardingData.moodBaseline || 3);
  const [stress, setStress] = useState(onboardingData.stressFrequency || 'medium');
  const [journal, setJournal] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>(onboardingData.goals || []);
  const [privacy, setPrivacy] = useState(onboardingData.connectionPrivacy || 'everyone');
  
  const progress = (step / 5) * 100;
  
  const handleNext = () => {
    // Save current step data
    const updatedData = { ...onboardingData, step: step + 1 };
    
    if (step === 1) {
      updatedData.conditions = selectedConditions;
    } else if (step === 2) {
      updatedData.location = location;
      updatedData.preferredRadius = radius;
      updatedData.onlineOfflinePreference = preference as any;
      updatedData.language = language;
    } else if (step === 3) {
      updatedData.moodBaseline = mood;
      updatedData.stressFrequency = stress as any;
    } else if (step === 4) {
      updatedData.goals = selectedGoals;
    } else if (step === 5) {
      updatedData.connectionPrivacy = privacy as any;
      // Onboarding complete - create user
      setUser({
        id: 'user-1',
        name: 'You',
        email: 'user@example.com',
        role: 'primary',
        conditions: selectedConditions,
        location,
        preferredRadius: radius,
        onlineOfflinePreference: preference as any,
        language,
        goals: selectedGoals,
        contentSensitivity: [],
        connectionPrivacy: privacy as any,
        onboardingComplete: true,
      });
      setCurrentScreen('home');
      return;
    }
    
    setOnboardingData(updatedData);
    setCurrentScreen(`onboarding-${step + 1}` as any);
  };
  
  const handleBack = () => {
    if (step > 1) {
      setCurrentScreen(`onboarding-${step - 1}` as any);
    } else {
      setCurrentScreen('role-selection');
    }
  };
  
  const toggleCondition = (id: string) => {
    setSelectedConditions(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };
  
  const toggleGoal = (id: string) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };
  
  const canProceed = () => {
    if (step === 1) return true; // Conditions are optional
    if (step === 2) return location.length > 0;
    if (step === 3) return true;
    if (step === 4) return selectedGoals.length > 0;
    if (step === 5) return true;
    return false;
  };
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with progress */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="flex-shrink-0 min-w-[48px] min-h-[48px]"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <div className="flex-1">
            <Progress value={progress} className="h-2" />
          </div>
          
          <span className="text-sm text-muted-foreground flex-shrink-0">
            {step} of 5
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {step === 1 && (
          <div>
            <h1 className="text-3xl font-semibold mb-3">
              Tell us about your needs
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              This is optional and helps us personalize your experience
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              {conditionOptions.map(option => (
                <Card
                  key={option.id}
                  onClick={() => toggleCondition(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedConditions.includes(option.id)
                      ? 'border-primary border-2 bg-primary/5'
                      : 'border-2 border-transparent hover:border-muted'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{option.icon}</div>
                    <div className="text-sm font-medium">{option.label}</div>
                    {selectedConditions.includes(option.id) && (
                      <div className="mt-2">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mx-auto">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {step === 2 && (
          <div>
            <h1 className="text-3xl font-semibold mb-3">
              Location & Preferences
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Help us find communities and events near you
            </p>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="location" className="block mb-2">
                  City or area
                </label>
                <Input
                  id="location"
                  placeholder="e.g., San Francisco, CA"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="min-h-[52px]"
                />
              </div>
              
              <div>
                <label className="block mb-3">
                  Preferred distance: {radius} miles
                </label>
                <Slider
                  value={[radius]}
                  onValueChange={(value) => setRadius(value[0])}
                  min={1}
                  max={50}
                  step={1}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>1 mi</span>
                  <span>50 mi</span>
                </div>
              </div>
              
              <div>
                <label className="block mb-2">
                  Activity preference
                </label>
                <Select value={preference} onValueChange={setPreference}>
                  <SelectTrigger className="min-h-[52px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="both">Both online & in-person</SelectItem>
                    <SelectItem value="online">Online only</SelectItem>
                    <SelectItem value="offline">In-person only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block mb-2">
                  Preferred language
                </label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="min-h-[52px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="German">German</SelectItem>
                    <SelectItem value="Mandarin">Mandarin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}
        
        {step === 3 && (
          <div>
            <h1 className="text-3xl font-semibold mb-3">
              Emotional Well-being
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Help us understand your starting point
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block mb-3">
                  How are you feeling today?
                </label>
                <div className="flex justify-between mb-4">
                  {['😢', '😕', '😐', '🙂', '😊'].map((emoji, index) => (
                    <button
                      key={index}
                      onClick={() => setMood(index + 1)}
                      className={`text-5xl transition-all ${
                        mood === index + 1 ? 'scale-125' : 'opacity-40 hover:opacity-70'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Not great</span>
                  <span>Amazing</span>
                </div>
              </div>
              
              <div>
                <label className="block mb-2">
                  How often do you feel stressed?
                </label>
                <Select value={stress} onValueChange={setStress}>
                  <SelectTrigger className="min-h-[52px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Rarely</SelectItem>
                    <SelectItem value="medium">Sometimes</SelectItem>
                    <SelectItem value="high">Often</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label htmlFor="journal" className="block mb-2">
                  Anything you'd like to share? (optional)
                </label>
                <Textarea
                  id="journal"
                  placeholder="Take a moment to express how you're feeling..."
                  value={journal}
                  onChange={(e) => setJournal(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          </div>
        )}
        
        {step === 4 && (
          <div>
            <h1 className="text-3xl font-semibold mb-3">
              What are your goals?
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Select all that apply
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              {goalOptions.map(option => (
                <Card
                  key={option.id}
                  onClick={() => toggleGoal(option.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedGoals.includes(option.id)
                      ? 'border-primary border-2 bg-primary/5'
                      : 'border-2 border-transparent hover:border-muted'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{option.icon}</div>
                    <div className="text-sm font-medium">{option.label}</div>
                    {selectedGoals.includes(option.id) && (
                      <div className="mt-2">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mx-auto">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {step === 5 && (
          <div>
            <h1 className="text-3xl font-semibold mb-3">
              Privacy & Safety
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              You're in control of your connections
            </p>
            
            <div className="space-y-4 mb-8">
              <Card
                onClick={() => setPrivacy('everyone')}
                className={`p-5 cursor-pointer transition-all ${
                  privacy === 'everyone'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    privacy === 'everyone' ? 'border-primary bg-primary' : 'border-muted'
                  }`}>
                    {privacy === 'everyone' && (
                      <Check className="w-4 h-4 text-primary-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">Open to everyone</div>
                    <div className="text-sm text-muted-foreground">
                      Anyone can send you connection requests
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card
                onClick={() => setPrivacy('allies-only')}
                className={`p-5 cursor-pointer transition-all ${
                  privacy === 'allies-only'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    privacy === 'allies-only' ? 'border-primary bg-primary' : 'border-muted'
                  }`}>
                    {privacy === 'allies-only' && (
                      <Check className="w-4 h-4 text-primary-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">Verified allies only</div>
                    <div className="text-sm text-muted-foreground">
                      Only support allies can connect with you
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card
                onClick={() => setPrivacy('verified-only')}
                className={`p-5 cursor-pointer transition-all ${
                  privacy === 'verified-only'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    privacy === 'verified-only' ? 'border-primary bg-primary' : 'border-muted'
                  }`}>
                    {privacy === 'verified-only' && (
                      <Check className="w-4 h-4 text-primary-foreground" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">Most private</div>
                    <div className="text-sm text-muted-foreground">
                      You choose who can see your profile
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            <Card className="p-4 bg-accent/30 border-accent">
              <div className="flex gap-3">
                <span className="text-2xl">🛡️</span>
                <div className="text-sm">
                  <p className="font-medium text-accent-foreground mb-1">
                    Your safety matters
                  </p>
                  <p className="text-muted-foreground">
                    You can always block, report, or adjust your privacy settings. 
                    Emergency resources are available 24/7 in settings.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="p-6 pt-0">
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          className="w-full min-h-[56px] text-lg"
          size="lg"
        >
          {step < 5 ? (
            <>
              Continue
              <ChevronRight className="ml-2 h-5 w-5" />
            </>
          ) : (
            'Complete Setup'
          )}
        </Button>
      </div>
    </div>
  );
}
