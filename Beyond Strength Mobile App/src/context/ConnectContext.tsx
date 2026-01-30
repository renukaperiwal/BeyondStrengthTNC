import { createContext, useContext, useState, ReactNode } from 'react';

export interface ConnectPhoto {
  id: string;
  url: string;
  order: number;
}

export interface ConnectProfileData {
  // Step 1: Photos
  photos: ConnectPhoto[];
  
  // Step 2: Basic Info
  displayName: string;
  ageRange?: string;
  location: string;
  bio: string;
  
  // Step 3: Interests
  interests: string[];
  customInterests: string[];
  
  // Step 4: Connection Preferences
  lookingFor: string[];
  visibilityPreference: 'everyone' | 'verified' | 'my-communities';
  connectionPreference: 'everyone' | 'verified' | 'mutual-interests';
  
  // Step 5: Accessibility & Comfort
  comfortBoundaries?: string;
  communicationPreferences: string[];
  
  // Metadata
  isPublished: boolean;
  isPaused: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ConnectContextType {
  userProfile: ConnectProfileData | null;
  hasProfile: boolean;
  createProfile: (profile: ConnectProfileData) => void;
  updateProfile: (profile: Partial<ConnectProfileData>) => void;
  pauseProfile: () => void;
  resumeProfile: () => void;
  deleteProfile: () => void;
}

const ConnectContext = createContext<ConnectContextType | undefined>(undefined);

export function ConnectProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<ConnectProfileData | null>(null);
  
  const hasProfile = userProfile !== null && userProfile.isPublished;
  
  const createProfile = (profile: ConnectProfileData) => {
    setUserProfile({
      ...profile,
      isPublished: true,
      isPaused: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  };
  
  const updateProfile = (updates: Partial<ConnectProfileData>) => {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        ...updates,
        updatedAt: new Date(),
      });
    }
  };
  
  const pauseProfile = () => {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        isPaused: true,
        updatedAt: new Date(),
      });
    }
  };
  
  const resumeProfile = () => {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        isPaused: false,
        updatedAt: new Date(),
      });
    }
  };
  
  const deleteProfile = () => {
    setUserProfile(null);
  };
  
  return (
    <ConnectContext.Provider
      value={{
        userProfile,
        hasProfile,
        createProfile,
        updateProfile,
        pauseProfile,
        resumeProfile,
        deleteProfile,
      }}
    >
      {children}
    </ConnectContext.Provider>
  );
}

export function useConnect() {
  const context = useContext(ConnectContext);
  if (context === undefined) {
    throw new Error('useConnect must be used within a ConnectProvider');
  }
  return context;
}
