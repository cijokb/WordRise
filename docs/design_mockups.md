# Oxford 3000 Daily Words - Design Mockups

## Overview

The Oxford 3000 Daily Words app features a modern, premium design with vibrant gradients, glassmorphism effects, and smooth animations. The app supports both light and dark themes.

## Light Mode Design

![Light Mode Mockup](images/app_mockup_main_1770974961596.png)

### Key Features:
- **Clean Background**: Soft white/light gray with subtle rainbow gradient accents
- **Level Selector**: Four pill-shaped buttons (A1, A2, B1, B2) with glassmorphism effect
  - Active state: Vibrant blue gradient with glow
  - Inactive state: Subtle gray with rounded borders
- **Word Card**: Premium card design with:
  - Large, bold typography for the word
  - Subtle part of speech label
  - Definition and example sentence
  - Pronunciation guide with audio button
  - Bookmark icon for favorites (future feature)
  - Soft shadows and rounded corners
- **Footer**: Day counter with settings and info icons
- **Typography**: Modern sans-serif (Inter-style) fonts
- **Color Palette**: Blues, purples, soft pastels

## Dark Mode Design

![Dark Mode Mockup](images/app_mockup_dark_1770975033614.png)

### Key Features:
- **Dark Background**: Deep navy/black (#0a0a0f) with purple/pink gradient mesh
- **Enhanced Glow Effects**: Vibrant glowing accents around active elements
- **Level Selector**: 
  - Active state: Purple/pink gradient with pronounced glow
  - Inactive state: Dark translucent background
- **Word Card**: 
  - Dark card with gradient border
  - White text with gradient accent for part of speech
  - Soft glow effect around the card
  - Floating geometric elements in background
- **Premium Feel**: Depth, dimension, and dynamic visual elements
- **Color Palette**: Purple, pink, blue gradients with white text

## Design Principles

### Visual Excellence
✅ **Rich, vibrant color palettes** - NO plain red/blue/green  
✅ **Modern typography** from Google Fonts (Inter, Outfit, or similar)  
✅ **Smooth gradients** and glassmorphism effects  
✅ **Micro-animations** for enhanced UX (hover states, transitions)  
✅ **Premium aesthetic** - NOT minimal or plain  

### Interactive Elements
- **Hover Effects**: Smooth transitions on all interactive elements
- **Active States**: Clear visual feedback for selected level
- **Smooth Transitions**: All state changes animated
- **Glassmorphism**: Modern translucent effects with backdrop blur

### Responsive Design
- **Mobile-First**: Optimized for mobile viewing
- **Adaptive Layout**: Scales gracefully to tablet and desktop
- **Touch-Friendly**: Large, easy-to-tap buttons and cards

## Component Breakdown

### Header
- **Title**: "Oxford 3000" in elegant, bold typography
- **Subtitle**: "Learn a new word every day" in smaller, muted text
- **Theme Toggle**: Icon button for light/dark mode switching

### Level Selector
- **Layout**: Horizontal row of 4 pill buttons
- **Spacing**: Even distribution with comfortable gaps
- **States**: 
  - Default: Subtle background, clear borders
  - Hover: Slight scale and brightness increase
  - Active: Gradient fill with glow effect

### Word Card
- **Layout**: Centered, prominent card
- **Sections**:
  1. **Word Header**: Large word + part of speech
  2. **Definition**: Clear, readable text
  3. **Example**: Italic sentence showing usage
  4. **Pronunciation**: Phonetic spelling + audio button
- **Decoration**: Bookmark icon, subtle background pattern

### Footer
- **Left**: Day counter badge
- **Right**: Settings and info icons
- **Layout**: Flexbox with space-between alignment

## Technical Implementation Notes

- **CSS Variables**: Use for theme switching (light/dark)
- **CSS Modules**: Component-specific styling to avoid conflicts
- **Google Fonts**: Import modern font family (Inter recommended)
- **Gradients**: CSS linear-gradient and radial-gradient
- **Glassmorphism**: `backdrop-filter: blur()` with semi-transparent backgrounds
- **Animations**: CSS transitions and keyframe animations
- **Responsive Units**: rem, vh, vw for scalability

## Accessibility Considerations

- **Color Contrast**: Ensure WCAG AA compliance for text
- **Focus States**: Visible focus indicators for keyboard navigation
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Theme Preference**: Respect system dark mode preference by default
