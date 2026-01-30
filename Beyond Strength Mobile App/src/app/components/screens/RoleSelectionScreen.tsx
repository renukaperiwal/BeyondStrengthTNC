import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { User, Users, ChevronRight } from 'lucide-react';

export function RoleSelectionScreen() {
  const { setUserRole, setCurrentScreen } = useApp();
  
  const handleRoleSelect = (role: 'primary' | 'ally') => {
    setUserRole(role);
    setCurrentScreen('onboarding-1');
  };
  
  return (
    <div className="min-h-screen bg-background flex flex-col p-6">
      <div className="pt-12 pb-8">
        <h1 className="text-3xl font-semibold mb-3">
          How will you use Beyond Strength?
        </h1>
        <p className="text-lg text-muted-foreground">
          Help us personalize your experience
        </p>
      </div>
      
      <div className="flex-1 flex flex-col justify-center gap-4 max-w-md mx-auto w-full">
        <Card 
          className="p-6 border-2 hover:border-primary transition-colors cursor-pointer"
          onClick={() => handleRoleSelect('primary')}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Primary User</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm looking for support, connection, and accessible resources for my own needs
              </p>
            </div>
            
            <ChevronRight className="flex-shrink-0 w-6 h-6 text-muted-foreground" />
          </div>
        </Card>
        
        <Card 
          className="p-6 border-2 hover:border-primary transition-colors cursor-pointer"
          onClick={() => handleRoleSelect('ally')}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-secondary-foreground" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Support Ally</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm here to support, volunteer, or help others in the community
              </p>
            </div>
            
            <ChevronRight className="flex-shrink-0 w-6 h-6 text-muted-foreground" />
          </div>
        </Card>
      </div>
      
      <div className="pt-4 text-center">
        <p className="text-sm text-muted-foreground">
          You can change this later in settings
        </p>
      </div>
    </div>
  );
}
