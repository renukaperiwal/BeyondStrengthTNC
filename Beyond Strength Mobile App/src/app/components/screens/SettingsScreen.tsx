import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Switch } from '@/app/components/ui/switch';
import { ChevronLeft, ChevronRight, User, Bell, Shield, HelpCircle, FileText, LogOut, Phone } from 'lucide-react';

export function SettingsScreen() {
  const { setCurrentScreen } = useApp();
  
  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', action: () => {} },
        { icon: Shield, label: 'Role & Preferences', action: () => {} },
      ],
    },
    {
      title: 'Privacy & Safety',
      items: [
        { icon: Shield, label: 'Privacy Settings', action: () => {} },
        { icon: Bell, label: 'Notifications', action: () => {} },
        { icon: Shield, label: 'Blocked Users', action: () => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: Phone, label: 'Emergency Resources', action: () => {}, badge: '24/7' },
        { icon: HelpCircle, label: 'Help & Support', action: () => {} },
        { icon: FileText, label: 'Privacy Policy', action: () => {} },
        { icon: FileText, label: 'Terms of Service', action: () => {} },
      ],
    },
  ];
  
  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentScreen('profile')}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-semibold">Settings</h1>
        </div>
      </div>
      
      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {settingsSections.map((section, index) => (
          <div key={index}>
            <h2 className="text-sm font-medium text-muted-foreground mb-3 px-2">
              {section.title}
            </h2>
            
            <Card className="divide-y divide-border">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIndex}
                    onClick={item.action}
                    className="w-full p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    <span className="flex-1 text-left font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  </button>
                );
              })}
            </Card>
          </div>
        ))}
        
        {/* Content Settings */}
        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-3 px-2">
            Accessibility
          </h2>
          
          <Card className="divide-y divide-border">
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium mb-0.5">Reduce animations</p>
                <p className="text-sm text-muted-foreground">Minimize motion effects</p>
              </div>
              <Switch />
            </div>
            
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium mb-0.5">High contrast mode</p>
                <p className="text-sm text-muted-foreground">Enhance visual clarity</p>
              </div>
              <Switch />
            </div>
            
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium mb-0.5">Larger text</p>
                <p className="text-sm text-muted-foreground">Increase font sizes</p>
              </div>
              <Switch />
            </div>
          </Card>
        </div>
        
        {/* Data & Privacy */}
        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-3 px-2">
            Data & Privacy
          </h2>
          
          <Card className="p-4">
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Your data is encrypted and never shared without your consent. You have full control over your information.
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Download My Data
            </Button>
          </Card>
        </div>
        
        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full min-h-[52px] text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => {
            // In real app, handle logout
            setCurrentScreen('auth');
          }}
        >
          <LogOut className="mr-2 h-5 w-5" />
          Log Out
        </Button>
        
        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">
            Beyond Strength v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
