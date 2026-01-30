import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Textarea } from '@/app/components/ui/textarea';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, Check } from 'lucide-react';
import { toast } from 'sonner';

const moodEmojis = ['😢', '😕', '😐', '🙂', '😊'];
const moodLabels = ['Struggling', 'Not great', 'Okay', 'Good', 'Great'];

const stressLevels = [
  { value: 1, label: 'Very low', color: 'bg-green-500' },
  { value: 2, label: 'Low', color: 'bg-green-400' },
  { value: 3, label: 'Moderate', color: 'bg-yellow-500' },
  { value: 4, label: 'High', color: 'bg-orange-500' },
  { value: 5, label: 'Very high', color: 'bg-red-500' },
];

const activities = [
  'Exercise', 'Social time', 'Work/Study', 'Hobbies', 
  'Rest', 'Nature', 'Creative activity', 'Self-care'
];

export function MoodCheckinScreen() {
  const { setCurrentScreen, addMoodEntry } = useApp();
  const [mood, setMood] = useState<number | null>(null);
  const [stress, setStress] = useState<number | null>(null);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const [journal, setJournal] = useState('');
  
  const toggleActivity = (activity: string) => {
    setSelectedActivities(prev => 
      prev.includes(activity) 
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    );
  };
  
  const handleSubmit = () => {
    if (mood === null || stress === null) {
      toast.error('Please select your mood and stress level');
      return;
    }
    
    addMoodEntry({
      id: `mood-${Date.now()}`,
      userId: 'user-1',
      date: new Date(),
      mood,
      stress,
      journal: journal || undefined,
      activities: selectedActivities.length > 0 ? selectedActivities : undefined,
    });
    
    toast.success('Check-in saved! Keep building your healthy habit.');
    setCurrentScreen('wellbeing');
  };
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-[#14B8A6] text-primary-foreground p-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen('wellbeing')}
          className="mb-4 text-primary-foreground hover:bg-white/10 -ml-2"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        <h1 className="text-2xl font-semibold mb-2">Daily Check-in</h1>
        <p className="text-primary-foreground/90">
          Take a moment to reflect on how you're feeling
        </p>
      </div>
      
      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Mood selection */}
        <Card className="p-6">
          <label className="block text-lg font-semibold mb-4">
            How are you feeling?
          </label>
          
          <div className="flex justify-between mb-6">
            {moodEmojis.map((emoji, index) => (
              <button
                key={index}
                onClick={() => setMood(index + 1)}
                className={`flex flex-col items-center gap-2 transition-all ${
                  mood === index + 1 
                    ? 'scale-110' 
                    : 'opacity-40 hover:opacity-70'
                }`}
              >
                <span className="text-5xl">{emoji}</span>
                {mood === index + 1 && (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-primary-foreground" />
                  </div>
                )}
              </button>
            ))}
          </div>
          
          {mood !== null && (
            <p className="text-center text-muted-foreground">
              {moodLabels[mood - 1]}
            </p>
          )}
        </Card>
        
        {/* Stress level */}
        <Card className="p-6">
          <label className="block text-lg font-semibold mb-4">
            How stressed do you feel?
          </label>
          
          <div className="space-y-2">
            {stressLevels.map((level) => (
              <button
                key={level.value}
                onClick={() => setStress(level.value)}
                className={`w-full p-4 rounded-lg border-2 transition-all flex items-center justify-between ${
                  stress === level.value
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent bg-muted/50 hover:bg-muted'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${level.color}`}></div>
                  <span className="font-medium">{level.label}</span>
                </div>
                {stress === level.value && (
                  <Check className="w-5 h-5 text-primary" />
                )}
              </button>
            ))}
          </div>
        </Card>
        
        {/* Activities */}
        <Card className="p-6">
          <label className="block text-lg font-semibold mb-4">
            What did you do today? (optional)
          </label>
          
          <div className="flex flex-wrap gap-2">
            {activities.map(activity => (
              <Badge
                key={activity}
                variant={selectedActivities.includes(activity) ? 'default' : 'outline'}
                className="px-4 py-2 cursor-pointer text-sm"
                onClick={() => toggleActivity(activity)}
              >
                {selectedActivities.includes(activity) && (
                  <Check className="w-3 h-3 mr-1" />
                )}
                {activity}
              </Badge>
            ))}
          </div>
        </Card>
        
        {/* Journal */}
        <Card className="p-6">
          <label htmlFor="journal" className="block text-lg font-semibold mb-4">
            Anything you'd like to share? (optional)
          </label>
          
          <Textarea
            id="journal"
            placeholder="Write about your day, your thoughts, or anything on your mind..."
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            rows={5}
            className="resize-none"
          />
        </Card>
        
        {/* Submit */}
        <Button
          onClick={handleSubmit}
          className="w-full min-h-[56px] text-lg"
          size="lg"
        >
          Save Check-in
        </Button>
        
        <p className="text-sm text-muted-foreground text-center">
          Your check-ins are private and help you track patterns over time
        </p>
      </div>
    </div>
  );
}
