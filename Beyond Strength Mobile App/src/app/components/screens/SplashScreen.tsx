import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function SplashScreen() {
  const { setCurrentScreen } = useApp();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScreen('welcome-1');
    }, 2500);
    
    return () => clearTimeout(timer);
  }, [setCurrentScreen]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D9488] to-[#14B8A6] flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6 shadow-2xl"
        >
          <Heart className="w-12 h-12 text-[#0D9488]" fill="currentColor" />
        </motion.div>
        
        <h1 className="text-4xl font-semibold text-white mb-2">
          Beyond Strength
        </h1>
        
        <p className="text-white/90 text-lg">
          Building meaningful connections
        </p>
      </motion.div>
    </div>
  );
}
