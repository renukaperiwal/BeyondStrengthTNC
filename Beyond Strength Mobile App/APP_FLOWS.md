# Beyond Strength - App Flow Documentation

## Overview
Beyond Strength is a mobile-only accessibility-focused app for people with accessibility needs and their support allies.

## Complete User Flows

### 1. App Entry & Authentication
- **Splash Screen** → Animated logo with calm transitions
- **Welcome Screens (3 screens)** → Value propositions with skip option
  - Build Meaningful Connections
  - Find Accessible Spaces
  - Track Well-being & Grow
- **Authentication** → Email/Google/Apple login (magic link flow)

### 2. Role Selection
- Choose between:
  - **Primary User** - seeking support and resources
  - **Support Ally** - here to help others

### 3. Multi-Step Onboarding (5 Steps)
1. **Condition Information** - Optional multi-select (mobility, neurodiversity, sensory, etc.)
2. **Location & Preferences** - City, distance radius, online/offline preference, language
3. **Emotional Well-being** - Mood baseline (emoji scale), stress frequency, optional journal
4. **Goals & Outcomes** - Multi-select goals (make friends, attend workshops, etc.)
5. **Privacy & Safety** - Connection privacy settings with safety notice

### 4. Home Dashboard
Dynamic AI-driven dashboard with sections:
- Welcome header with profile avatar
- Daily check-in prompt (mood tracking)
- Recommended Communities (horizontal scroll cards)
- People You May Connect With (profile cards)
- Upcoming Workshops (horizontal scroll cards)
- Accessible Venues Near You (list cards)
- Well-being Insights Preview

### 5. Communities Tab
**Discover & Joined Tabs:**
- Search functionality
- Community cards with:
  - Cover image
  - Name, category, member count
  - Description with tags
  
**Community Detail:**
- Join/Leave functionality
- Moderation notice
- Community feed with posts
- Like, comment, save functionality

**Post Detail:**
- Full post view
- Comments section
- Add comment functionality

### 6. Connect Tab (Tinder-style Matching)
**Discover:**
- Swipeable profile cards
- Like (heart) / Pass (X) / Info buttons
- Match animation when mutual interest
- Profile details: bio, interests, location, distance

**Matches:**
- List of matched connections
- Chat coming soon notice
- View profile anytime

**Profile Detail:**
- Full profile information
- Like and Message buttons

### 7. Explore Tab
**Workshops:**
- Browse with search
- Filter by category, date, accessibility, price
- Workshop cards showing:
  - Image, title, category
  - Date/time, duration
  - Price (Free badge for free workshops)
  - Rating and participants

**Workshop Detail:**
- Full description
- Instructor information
- Accessibility features (with checkmarks)
- Booking functionality (Stripe simulation)
- Reviews section

**Venues:**
- Browse accessible venues
- Venue cards with:
  - Image, name, type
  - Location and distance
  - Rating and reviews
  - Accessibility features (badges)

**Venue Detail:**
- Full description
- Accessibility features list
- Reviews with ratings
- Call/Website buttons
- Write review functionality

### 8. Well-being Tab
**Main View:**
- Daily check-in card (prominent CTA)
- Stats: Average mood, streak days
- Weekly mood calendar (emoji visualization)
- Recent insights (trend/suggestion/achievement)
- Journal entries

**Mood Check-in:**
- Mood selection (5-point emoji scale)
- Stress level (5-point scale with colors)
- Activities (optional multi-select)
- Journal entry (optional textarea)
- Save functionality with toast notification

**Insights:**
- Full list of AI-generated insights
- Categorized by type (trend, suggestion, achievement)
- Time-based display

### 9. Profile & Settings
**Profile:**
- Avatar, name, role badge
- Location
- Stats: Communities, Workshops, Connections
- About section (bio)
- My Needs (conditions)
- Interests
- Goals
- My Communities list
- Upcoming Workshops list

**Settings:**
- Account (Edit Profile, Role & Preferences)
- Privacy & Safety (Privacy Settings, Notifications, Blocked Users)
- Support (Emergency Resources 24/7, Help, Privacy Policy, Terms)
- Accessibility toggles:
  - Reduce animations
  - High contrast mode
  - Larger text
- Data & Privacy (Download My Data)
- Log Out

## Design Principles Implemented

### Accessibility-First UX
✅ Large touch targets (min 48px height)
✅ Clear, high-contrast colors (calming teal/blue palette)
✅ Simple, respectful language
✅ Optional animations (Motion can be reduced)
✅ Generous spacing and padding
✅ Clear visual hierarchy
✅ Accessible font (Inter) with good readability

### Emotional Design
✅ Calm color palette (teal primary, soft purple secondary)
✅ Supportive microcopy throughout
✅ Gentle animations and transitions
✅ Encouraging feedback (toasts, achievements)
✅ No overwhelming screens
✅ Privacy and safety emphasized

### Mobile-Only Optimized
✅ Max-width container (mobile viewport)
✅ Bottom navigation (5 tabs with icons + labels)
✅ Swipe interactions where appropriate
✅ Touch-friendly cards and buttons
✅ Optimized scrolling experiences

## Technical Stack
- **React** with TypeScript
- **Tailwind CSS v4** for styling
- **Context API** for state management
- **Motion (Framer Motion)** for animations
- **Lucide React** for icons
- **date-fns** for date formatting
- **Sonner** for toast notifications
- **Radix UI** components for accessibility

## Mock Data
All features use comprehensive mock data:
- Communities (6 diverse communities)
- Posts (with likes, comments, saves)
- Connection Profiles (4 diverse profiles)
- Workshops (5 workshops with different categories)
- Venues (4 accessible venues)
- Well-being Insights (trends, suggestions, achievements)

## Future Enhancements (Noted in UI)
- In-app chat functionality
- Stripe payment integration
- Real backend with Supabase
- Push notifications
- Advanced filtering
- Community post creation
- Profile editing
- Resource downloads from workshops
