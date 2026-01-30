// User types
export type UserRole = 'primary' | 'ally';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  interests?: string[];
  conditions?: string[];
  location?: string;
  preferredRadius?: number;
  onlineOfflinePreference?: 'online' | 'offline' | 'both';
  language?: string;
  goals?: string[];
  contentSensitivity?: string[];
  connectionPrivacy?: 'everyone' | 'allies-only' | 'verified-only';
  onboardingComplete?: boolean;
}

export interface OnboardingData {
  step: number;
  conditions?: string[];
  location?: string;
  preferredRadius?: number;
  onlineOfflinePreference?: 'online' | 'offline' | 'both';
  language?: string;
  moodBaseline?: number;
  stressFrequency?: 'low' | 'medium' | 'high';
  goals?: string[];
  contentSensitivity?: string[];
  connectionPrivacy?: 'everyone' | 'allies-only' | 'verified-only';
}

// Community types
export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  memberCount: number;
  imageUrl: string;
  isJoined: boolean;
  tags?: string[];
}

export interface Post {
  id: string;
  communityId: string;
  communityName: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
    role: UserRole;
  };
  content: string;
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked: boolean;
  isSaved: boolean;
  imageUrl?: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  timestamp: Date;
  likes: number;
}

// Connection types
export interface ConnectionProfile {
  id: string;
  name: string;
  age?: number;
  location?: string;
  bio: string;
  interests: string[];
  avatar?: string;
  role: UserRole;
  distance?: string;
}

export interface Match {
  id: string;
  profile: ConnectionProfile;
  matchedAt: Date;
}

// Workshop types
export interface Workshop {
  id: string;
  title: string;
  category: string;
  description: string;
  instructor: string;
  date: Date;
  duration: string;
  price: number;
  isFree: boolean;
  accessibilityTags: string[];
  imageUrl: string;
  rating: number;
  reviewCount: number;
  maxParticipants?: number;
  currentParticipants?: number;
  isBooked?: boolean;
}

export interface WorkshopBooking {
  id: string;
  workshopId: string;
  userId: string;
  bookedAt: Date;
  status: 'upcoming' | 'completed' | 'cancelled';
}

// Venue types
export interface Venue {
  id: string;
  name: string;
  type: string;
  description: string;
  location: string;
  distance?: string;
  accessibilityFeatures: string[];
  imageUrl: string;
  rating: number;
  reviewCount: number;
  priceRange?: string;
}

export interface VenueReview {
  id: string;
  venueId: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  rating: number;
  content: string;
  timestamp: Date;
  helpful: number;
}

// Well-being types
export interface MoodEntry {
  id: string;
  userId: string;
  date: Date;
  mood: number; // 1-5 scale
  stress: number; // 1-5 scale
  journal?: string;
  activities?: string[];
}

export interface WellbeingInsight {
  id: string;
  type: 'trend' | 'suggestion' | 'achievement';
  title: string;
  description: string;
  icon?: string;
  createdAt: Date;
}

// Marketplace types
export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  categoryName: string;
  images: string[];
  accessibilityNotes?: string;
  rating: number;
  reviewCount: number;
  stock: number;
  featured?: boolean;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: {
    fullName: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

// Navigation types
export type Screen = 
  | 'splash'
  | 'welcome-1'
  | 'welcome-2'
  | 'welcome-3'
  | 'auth'
  | 'role-selection'
  | 'onboarding-1'
  | 'onboarding-2'
  | 'onboarding-3'
  | 'onboarding-4'
  | 'onboarding-5'
  | 'home'
  | 'communities'
  | 'community-detail'
  | 'post-detail'
  | 'connect'
  | 'connect-profile-setup'
  | 'connect-profile-create-step1'
  | 'connect-profile-create-step2'
  | 'connect-profile-create-step3'
  | 'connect-profile-create-step4'
  | 'connect-profile-create-step5'
  | 'connect-profile-preview'
  | 'connect-profile-management'
  | 'matches'
  | 'profile-detail'
  | 'explore'
  | 'workshops'
  | 'workshop-detail'
  | 'venues'
  | 'venue-detail'
  | 'marketplace-home'
  | 'category-listing'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'order-history'
  | 'wellbeing'
  | 'mood-checkin'
  | 'wellbeing-insights'
  | 'profile'
  | 'settings';

export type BottomTab = 'home' | 'communities' | 'connect' | 'explore' | 'wellbeing';