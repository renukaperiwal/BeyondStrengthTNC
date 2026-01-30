import { useApp } from '@/context/AppContext';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Smile, TrendingUp, Calendar, Award, ChevronRight } from 'lucide-react';
import { mockWellbeingInsights } from '@/data/mockData';
import { format, subDays } from 'date-fns';

export function WellbeingScreen() {
  const { setCurrentScreen, moodEntries } = useApp();
  
  // Calculate simple stats
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i));
  const recentEntries = moodEntries.slice(-7);
  const avgMood = recentEntries.length > 0 
    ? (recentEntries.reduce((sum, e) => sum + e.mood, 0) / recentEntries.length).toFixed(1)
    : 'N/A';
  const streakDays = recentEntries.length;
  
  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-[#14B8A6] text-primary-foreground p-6 pb-8">
        <h1 className="text-2xl font-semibold mb-2">Well-being</h1>
        <p className="text-primary-foreground/90">
          Track your journey and celebrate progress
        </p>
      </div>
      
      {/* Content */}
      <div className="px-6 -mt-4 relative z-10 space-y-4">
        {/* Daily check-in */}
        <Card 
          onClick={() => setCurrentScreen('mood-checkin')}
          className="p-6 shadow-lg cursor-pointer hover:shadow-xl transition-shadow bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <Smile className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">Daily Check-in</h3>
              <p className="text-sm text-muted-foreground">
                How are you feeling today?
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>
        
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
            </div>
            <p className="text-2xl font-semibold mb-1">{avgMood}</p>
            <p className="text-sm text-muted-foreground">Avg Mood (7d)</p>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-secondary/50 rounded-full flex items-center justify-center">
                <Award className="w-4 h-4 text-secondary-foreground" />
              </div>
            </div>
            <p className="text-2xl font-semibold mb-1">{streakDays}</p>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </Card>
        </div>
        
        {/* Mood calendar */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">This Week</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentScreen('wellbeing-insights')}
            >
              View insights
            </Button>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {last7Days.map((date, i) => {
              const entry = recentEntries.find(e => 
                format(e.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
              );
              
              return (
                <div key={i} className="text-center">
                  <p className="text-xs text-muted-foreground mb-2">
                    {format(date, 'EEE')[0]}
                  </p>
                  <div 
                    className={`w-full aspect-square rounded-lg flex items-center justify-center text-xl ${
                      entry 
                        ? entry.mood >= 4 
                          ? 'bg-primary/20' 
                          : entry.mood >= 3 
                          ? 'bg-secondary/30' 
                          : 'bg-muted'
                        : 'bg-muted/50'
                    }`}
                  >
                    {entry ? (
                      ['😢', '😕', '😐', '🙂', '😊'][entry.mood - 1]
                    ) : (
                      <div className="w-2 h-2 bg-muted-foreground/30 rounded-full"></div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(date, 'd')}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
        
        {/* Insights */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Insights</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentScreen('wellbeing-insights')}
            >
              View all
            </Button>
          </div>
          
          <div className="space-y-3">
            {mockWellbeingInsights.slice(0, 3).map(insight => (
              <div 
                key={insight.id}
                className="flex gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                onClick={() => setCurrentScreen('wellbeing-insights')}
              >
                <span className="text-2xl flex-shrink-0">{insight.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium mb-1">{insight.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {insight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Journal entries */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Journal Entries</h3>
            <Calendar className="w-5 h-5 text-muted-foreground" />
          </div>
          
          {moodEntries.filter(e => e.journal).length > 0 ? (
            <div className="space-y-3">
              {moodEntries
                .filter(e => e.journal)
                .slice(-3)
                .reverse()
                .map(entry => (
                  <div key={entry.id} className="pb-3 border-b border-border last:border-0">
                    <p className="text-sm text-muted-foreground mb-1">
                      {format(entry.date, 'MMM d, yyyy')}
                    </p>
                    <p className="text-sm">{entry.journal}</p>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              Start journaling to reflect on your feelings
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
