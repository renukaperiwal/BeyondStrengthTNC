import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { ChevronLeft } from 'lucide-react';
import { mockWellbeingInsights } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';

export function WellbeingInsightsScreen() {
  const { setCurrentScreen } = useApp();
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('wellbeing')}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-semibold">Insights</h1>
        </div>
      </div>
      
      {/* Content */}
      <div className="px-6 py-6 space-y-4">
        {mockWellbeingInsights.map(insight => (
          <Card 
            key={insight.id}
            className={`p-6 ${
              insight.type === 'achievement' 
                ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20' 
                : ''
            }`}
          >
            <div className="flex gap-4">
              <span className="text-4xl flex-shrink-0">{insight.icon}</span>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold">{insight.title}</h3>
                  {insight.type === 'achievement' && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded">
                      Achievement
                    </span>
                  )}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-2">
                  {insight.description}
                </p>
                
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(insight.createdAt, { addSuffix: true })}
                </p>
              </div>
            </div>
          </Card>
        ))}
        
        <Card className="p-6 bg-accent/30 border-accent">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              💡 Keep checking in daily to unlock more personalized insights and track your growth journey.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
