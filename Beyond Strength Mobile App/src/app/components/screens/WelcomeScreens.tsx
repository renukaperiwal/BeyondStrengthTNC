import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/app/components/ui/button';
import { Users, MapPin, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const welcomeData = [
  {
    id: 1,
    icon: Users,
    title: 'Build Meaningful Connections',
    description: 'Meet people who understand your journey. Find friends, allies, and a supportive community.',
    illustration: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
  },
  {
    id: 2,
    icon: MapPin,
    title: 'Find Accessible Spaces',
    description: 'Discover venues, workshops, and events designed with accessibility in mind.',
    illustration: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'Track Well-being & Grow',
    description: 'Monitor your mood, celebrate progress, and grow stronger together with gentle AI insights.',
    illustration: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800',
  },
];

export function WelcomeScreens() {
  const { currentScreen, setCurrentScreen } = useApp();
  const currentIndex = parseInt(currentScreen.split('-')[1]) - 1;
  const currentData = welcomeData[currentIndex];
  const Icon = currentData.icon;
  
  const handleNext = () => {
    if (currentIndex < 2) {
      setCurrentScreen(`welcome-${currentIndex + 2}` as any);
    } else {
      setCurrentScreen('auth');
    }
  };
  
  const handleSkip = () => {
    setCurrentScreen('auth');
  };
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Skip button */}
      <div className="flex justify-end p-5">
        <Button 
          variant="ghost" 
          onClick={handleSkip}
          size="sm"
        >
          Skip
        </Button>
      </div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-8">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md text-center"
        >
          {/* Illustration */}
          <div className="mb-8 relative">
            <div className="w-full h-72 rounded-3xl overflow-hidden mb-6 bg-muted/30 border-4 border-muted shadow-lg">
              <img 
                src={currentData.illustration} 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Icon className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          
          <h2 className="text-3xl font-semibold mb-4 mt-8">
            {currentData.title}
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            {currentData.description}
          </p>
        </motion.div>
      </div>
      
      {/* Progress & Navigation */}
      <div className="p-6 pt-0">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-6">
          {welcomeData.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 bg-primary' 
                  : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>
        
        {/* Next button */}
        <Button 
          onClick={handleNext}
          className="w-full min-h-[56px] text-lg"
          size="lg"
        >
          {currentIndex < 2 ? (
            <>
              Next
              <ChevronRight className="ml-2 h-5 w-5" />
            </>
          ) : (
            'Get Started'
          )}
        </Button>
      </div>
    </div>
  );
}