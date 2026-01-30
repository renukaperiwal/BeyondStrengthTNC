import { useApp } from '@/context/AppContext';
import type { BottomTab } from '@/types';
import { Home, Users, Heart, Compass, TrendingUp } from 'lucide-react';

const tabs: { id: BottomTab; icon: any; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'communities', icon: Users, label: 'Communities' },
  { id: 'connect', icon: Heart, label: 'Connect' },
  { id: 'explore', icon: Compass, label: 'Explore' },
  { id: 'wellbeing', icon: TrendingUp, label: 'Well-being' },
];

export function BottomNavigation() {
  const { activeTab, setActiveTab, setCurrentScreen } = useApp();
  
  const handleTabClick = (tabId: BottomTab) => {
    setActiveTab(tabId);
    setCurrentScreen(tabId);
  };
  
  return (
    <nav className="bg-card border-t border-border shadow-lg">
      <div className="flex items-center justify-around px-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center py-3 min-h-[72px] transition-all relative ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground'
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-b-full" />
              )}
              
              <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all ${
                isActive ? 'bg-primary/10' : ''
              }`}>
                <Icon 
                  className="w-6 h-6" 
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-xs mt-1 font-${isActive ? 'semibold' : 'medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}