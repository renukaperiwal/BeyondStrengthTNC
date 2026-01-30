import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, OnboardingData, Screen, BottomTab, Community, Post, Workshop, Venue, MoodEntry, ConnectionProfile, Match } from '@/types';

interface AppContextType {
  // Navigation
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  activeTab: BottomTab;
  setActiveTab: (tab: BottomTab) => void;
  
  // User & Auth
  user: User | null;
  setUser: (user: User | null) => void;
  userRole: 'primary' | 'ally' | null;
  setUserRole: (role: 'primary' | 'ally' | null) => void;
  
  // Onboarding
  onboardingData: OnboardingData;
  setOnboardingData: (data: OnboardingData) => void;
  
  // Communities
  joinedCommunities: string[];
  toggleCommunityJoin: (communityId: string) => void;
  likedPosts: string[];
  togglePostLike: (postId: string) => void;
  savedPosts: string[];
  togglePostSave: (postId: string) => void;
  
  // Connections
  swipedProfiles: string[];
  addSwipedProfile: (profileId: string) => void;
  matches: Match[];
  addMatch: (match: Match) => void;
  
  // Workshops
  bookedWorkshops: string[];
  toggleWorkshopBooking: (workshopId: string) => void;
  
  // Well-being
  moodEntries: MoodEntry[];
  addMoodEntry: (entry: MoodEntry) => void;
  
  // Detail views
  selectedCommunity: Community | null;
  setSelectedCommunity: (community: Community | null) => void;
  selectedPost: Post | null;
  setSelectedPost: (post: Post | null) => void;
  selectedWorkshop: Workshop | null;
  setSelectedWorkshop: (workshop: Workshop | null) => void;
  selectedVenue: Venue | null;
  setSelectedVenue: (venue: Venue | null) => void;
  selectedProfile: ConnectionProfile | null;
  setSelectedProfile: (profile: ConnectionProfile | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<BottomTab>('home');
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<'primary' | 'ally' | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({ step: 1 });
  
  // Communities
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>([]);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  
  // Connections
  const [swipedProfiles, setSwipedProfiles] = useState<string[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  
  // Workshops
  const [bookedWorkshops, setBookedWorkshops] = useState<string[]>([]);
  
  // Well-being
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  
  // Detail views
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<ConnectionProfile | null>(null);
  
  const toggleCommunityJoin = (communityId: string) => {
    setJoinedCommunities(prev => 
      prev.includes(communityId) 
        ? prev.filter(id => id !== communityId)
        : [...prev, communityId]
    );
  };
  
  const togglePostLike = (postId: string) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };
  
  const togglePostSave = (postId: string) => {
    setSavedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };
  
  const addSwipedProfile = (profileId: string) => {
    setSwipedProfiles(prev => [...prev, profileId]);
  };
  
  const addMatch = (match: Match) => {
    setMatches(prev => [...prev, match]);
  };
  
  const toggleWorkshopBooking = (workshopId: string) => {
    setBookedWorkshops(prev => 
      prev.includes(workshopId) 
        ? prev.filter(id => id !== workshopId)
        : [...prev, workshopId]
    );
  };
  
  const addMoodEntry = (entry: MoodEntry) => {
    setMoodEntries(prev => [...prev, entry]);
  };
  
  return (
    <AppContext.Provider value={{
      currentScreen,
      setCurrentScreen,
      activeTab,
      setActiveTab,
      user,
      setUser,
      userRole,
      setUserRole,
      onboardingData,
      setOnboardingData,
      joinedCommunities,
      toggleCommunityJoin,
      likedPosts,
      togglePostLike,
      savedPosts,
      togglePostSave,
      swipedProfiles,
      addSwipedProfile,
      matches,
      addMatch,
      bookedWorkshops,
      toggleWorkshopBooking,
      moodEntries,
      addMoodEntry,
      selectedCommunity,
      setSelectedCommunity,
      selectedPost,
      setSelectedPost,
      selectedWorkshop,
      setSelectedWorkshop,
      selectedVenue,
      setSelectedVenue,
      selectedProfile,
      setSelectedProfile,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
