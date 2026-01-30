import { AppProvider, useApp } from '@/context/AppContext';
import { CartProvider } from '@/context/CartContext';
import { ConnectProvider } from '@/context/ConnectContext';
import { Toaster } from '@/app/components/ui/sonner';

// Import all screens
import { SplashScreen } from '@/app/components/screens/SplashScreen';
import { WelcomeScreens } from '@/app/components/screens/WelcomeScreens';
import { AuthScreen } from '@/app/components/screens/AuthScreen';
import { RoleSelectionScreen } from '@/app/components/screens/RoleSelectionScreen';
import { OnboardingScreens } from '@/app/components/screens/OnboardingScreens';
import { HomeScreen } from '@/app/components/screens/HomeScreen';
import { CommunitiesScreen } from '@/app/components/screens/CommunitiesScreen';
import { CommunityDetailScreen } from '@/app/components/screens/CommunityDetailScreen';
import { PostDetailScreen } from '@/app/components/screens/PostDetailScreen';
import { ConnectScreen } from '@/app/components/screens/ConnectScreen';
import { ConnectProfileSetup } from '@/app/components/screens/ConnectProfileSetup';
import { ConnectProfileCreateStep1 } from '@/app/components/screens/ConnectProfileCreateStep1';
import { ConnectProfileCreateStep2 } from '@/app/components/screens/ConnectProfileCreateStep2';
import { ConnectProfileCreateStep3 } from '@/app/components/screens/ConnectProfileCreateStep3';
import { ConnectProfileCreateStep4 } from '@/app/components/screens/ConnectProfileCreateStep4';
import { ConnectProfileCreateStep5 } from '@/app/components/screens/ConnectProfileCreateStep5';
import { ConnectProfilePreview } from '@/app/components/screens/ConnectProfilePreview';
import { ConnectProfileManagement } from '@/app/components/screens/ConnectProfileManagement';
import { ProfileDetailScreen } from '@/app/components/screens/ProfileDetailScreen';
import { ExploreScreen } from '@/app/components/screens/ExploreScreen';
import { WorkshopDetailScreen } from '@/app/components/screens/WorkshopDetailScreen';
import { VenueDetailScreen } from '@/app/components/screens/VenueDetailScreen';
import { MarketplaceHomeScreen } from '@/app/components/screens/MarketplaceHomeScreen';
import { CategoryListingScreen } from '@/app/components/screens/CategoryListingScreen';
import { ProductDetailScreen } from '@/app/components/screens/ProductDetailScreen';
import { CartScreen } from '@/app/components/screens/CartScreen';
import { CheckoutScreen } from '@/app/components/screens/CheckoutScreen';
import { OrderConfirmationScreen } from '@/app/components/screens/OrderConfirmationScreen';
import { OrderHistoryScreen } from '@/app/components/screens/OrderHistoryScreen';
import { WellbeingScreen } from '@/app/components/screens/WellbeingScreen';
import { MoodCheckinScreen } from '@/app/components/screens/MoodCheckinScreen';
import { WellbeingInsightsScreen } from '@/app/components/screens/WellbeingInsightsScreen';
import { ProfileScreen } from '@/app/components/screens/ProfileScreen';
import { SettingsScreen } from '@/app/components/screens/SettingsScreen';
import { BottomNavigation } from '@/app/components/BottomNavigation';

function AppContent() {
  const { currentScreen } = useApp();
  
  // Screens without bottom navigation
  const screensWithoutNav = [
    'splash',
    'welcome-1',
    'welcome-2',
    'welcome-3',
    'auth',
    'role-selection',
    'onboarding-1',
    'onboarding-2',
    'onboarding-3',
    'onboarding-4',
    'onboarding-5',
    'community-detail',
    'post-detail',
    'workshop-detail',
    'venue-detail',
    'profile',
    'settings',
    'mood-checkin',
    'wellbeing-insights',
    'profile-detail',
    'matches',
    'connect-profile-setup',
    'connect-profile-create-step1',
    'connect-profile-create-step2',
    'connect-profile-create-step3',
    'connect-profile-create-step4',
    'connect-profile-create-step5',
    'connect-profile-preview',
    'connect-profile-management',
    'marketplace-home',
    'category-listing',
    'product-detail',
    'cart',
    'checkout',
    'order-confirmation',
    'order-history',
  ];
  
  const showBottomNav = !screensWithoutNav.includes(currentScreen);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Mobile container - max width for mobile-only app */}
      <div className="max-w-md mx-auto bg-background min-h-screen shadow-xl relative">
        {/* Render current screen */}
        {currentScreen === 'splash' && <SplashScreen />}
        {(currentScreen === 'welcome-1' || currentScreen === 'welcome-2' || currentScreen === 'welcome-3') && <WelcomeScreens />}
        {currentScreen === 'auth' && <AuthScreen />}
        {currentScreen === 'role-selection' && <RoleSelectionScreen />}
        {(currentScreen === 'onboarding-1' || currentScreen === 'onboarding-2' || currentScreen === 'onboarding-3' || currentScreen === 'onboarding-4' || currentScreen === 'onboarding-5') && <OnboardingScreens />}
        
        {/* Main app screens */}
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'communities' && <CommunitiesScreen />}
        {currentScreen === 'community-detail' && <CommunityDetailScreen />}
        {currentScreen === 'post-detail' && <PostDetailScreen />}
        {currentScreen === 'connect' && <ConnectScreen />}
        {currentScreen === 'connect-profile-setup' && <ConnectProfileSetup />}
        {currentScreen === 'connect-profile-create-step1' && <ConnectProfileCreateStep1 />}
        {currentScreen === 'connect-profile-create-step2' && <ConnectProfileCreateStep2 />}
        {currentScreen === 'connect-profile-create-step3' && <ConnectProfileCreateStep3 />}
        {currentScreen === 'connect-profile-create-step4' && <ConnectProfileCreateStep4 />}
        {currentScreen === 'connect-profile-create-step5' && <ConnectProfileCreateStep5 />}
        {currentScreen === 'connect-profile-preview' && <ConnectProfilePreview />}
        {currentScreen === 'connect-profile-management' && <ConnectProfileManagement />}
        {currentScreen === 'profile-detail' && <ProfileDetailScreen />}
        {currentScreen === 'explore' && <ExploreScreen />}
        {currentScreen === 'workshop-detail' && <WorkshopDetailScreen />}
        {currentScreen === 'venue-detail' && <VenueDetailScreen />}
        {currentScreen === 'wellbeing' && <WellbeingScreen />}
        {currentScreen === 'mood-checkin' && <MoodCheckinScreen />}
        {currentScreen === 'wellbeing-insights' && <WellbeingInsightsScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}
        {currentScreen === 'settings' && <SettingsScreen />}
        
        {/* Marketplace screens */}
        {currentScreen === 'marketplace-home' && <MarketplaceHomeScreen />}
        {currentScreen === 'category-listing' && <CategoryListingScreen />}
        {currentScreen === 'product-detail' && <ProductDetailScreen />}
        {currentScreen === 'cart' && <CartScreen />}
        {currentScreen === 'checkout' && <CheckoutScreen />}
        {currentScreen === 'order-confirmation' && <OrderConfirmationScreen />}
        {currentScreen === 'order-history' && <OrderHistoryScreen />}
        
        {/* Bottom Navigation */}
        {showBottomNav && (
          <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto">
            <BottomNavigation />
          </div>
        )}
      </div>
      
      {/* Toast notifications */}
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <CartProvider>
        <ConnectProvider>
          <AppContent />
        </ConnectProvider>
      </CartProvider>
    </AppProvider>
  );
}