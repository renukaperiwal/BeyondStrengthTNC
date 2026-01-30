import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Heart, Users, Shield, Sparkles } from 'lucide-react';

export function ConnectProfileSetup() {
  const { setCurrentScreen } = useApp();
  
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <Heart className="w-10 h-10 text-primary" fill="currentColor" />
          </div>
          <h1 className="text-3xl font-semibold mb-3">Welcome to Connect</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Create your Connect Profile to start matching with friends who understand
          </p>
        </div>
      </div>
      
      {/* Benefits */}
      <div className="p-6 max-w-md mx-auto space-y-4 mt-6">
        <Card className="p-5 border-primary/20">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Find Your People</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Match with others who share your interests and experiences
              </p>
            </div>
          </div>
        </Card>
        
        <Card className="p-5 border-primary/20">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Safe & Supportive</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Set your own boundaries and connection preferences
              </p>
            </div>
          </div>
        </Card>
        
        <Card className="p-5 border-primary/20">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Be Yourself</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Share as much or as little as you're comfortable with
              </p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* CTA */}
      <div className="fixed bottom-20 left-0 right-0 p-6 bg-card border-t border-border">
        <div className="max-w-md mx-auto space-y-3">
          <Button
            onClick={() => setCurrentScreen('connect-profile-create-step1')}
            className="w-full min-h-[56px] text-lg"
          >
            Create Profile
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Takes about 5 minutes • You can edit anytime
          </p>
        </div>
      </div>
    </div>
  );
}
