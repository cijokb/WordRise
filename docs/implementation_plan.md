# Oxford 3000 Daily Words App - Implementation Plan

## Goal

Create a modern, premium **Progressive Web App (PWA)** using React 19+ that displays a new word from the Oxford 3000 vocabulary list every day. The app features:
- **Offline Support**: Full functionality without internet connection
- **Mobile Installation**: Installable as a native-like app on mobile devices
- **Level Filtering**: Filter words by CEFR level (A1, A2, B1, B2)
- **Extensible Architecture**: Designed to accommodate additional word lists (MIT 10,000 Word List, etc.)
- **Word Details**: Display word, part of speech, definition, and usage examples

## User Review Required

> [!IMPORTANT]
> **PWA Offline Strategy**: The app will use:
> - **Service Worker** for caching app shell and assets
> - **IndexedDB** for storing word data offline
> - **Cache-first strategy** for instant loading
> This means the app will work completely offline after the first visit. First-time installation will require internet to download the data.

> [!IMPORTANT]
> **Extensibility Architecture**: The app is designed with a plugin-like word list system:
> - **Word List Registry**: Central registry managing multiple word lists (Oxford 3000, MIT 10K, etc.)
> - **Unified Data Schema**: Common interface for all word lists
> - **Dynamic Loading**: Future word lists can be added without code changes
> - **Independent Storage**: Each word list stored separately in IndexedDB
> Future additions will require only adding data files and a small configuration entry.

## Proposed Changes

### Project Setup

#### [NEW] Vite + React + TypeScript Project
- Initialize project using `npx create-vite@latest` with React TypeScript template
- **React 19+** with latest features
- Set up in `/Users/cijokb/oxford3000` directory
- Configure Vite for optimal development experience
- Install and configure **Vite PWA plugin** (`vite-plugin-pwa`)
- Configure service worker generation for offline support

---

### Data Layer

#### [NEW] [word-list-types.ts](file:///Users/cijokb/oxford3000/src/data/word-list-types.ts)
Core type definitions for extensible word list system:
```typescript
interface Word {
  word: string;
  pos: string; // part of speech
  level: string; // flexible for different categorization systems
  definition?: string;
  example?: string;
  pronunciation?: string;
  source?: string; // e.g., "oxford3000", "mit10k"
}

interface WordList {
  id: string; // e.g., "oxford3000", "mit10k"
  name: string; // display name
  description: string;
  levels: string[]; // e.g., ["A1", "A2", "B1", "B2"] or ["basic", "intermediate", "advanced"]
  words: Word[];
  version: number;
}

interface WordListRegistry {
  lists: WordList[];
  activeListId: string;
}
```

#### [NEW] [oxford3000-data.ts](file:///Users/cijokb/oxford3000/src/data/oxford3000-data.ts)
Oxford 3000 sample dataset:
- Contains ~200-400 words (~50-100 per level: A1, A2, B1, B2)
- Implements `WordList` interface
- Extracted from PDF with word, POS, level
- Basic definitions and examples for key words

#### [NEW] [word-service.ts](file:///Users/cijokb/oxford3000/src/services/word-service.ts)
Service module for word selection logic:
- `getDailyWord(listId: string, level: string): Word` - Returns deterministic word based on current date and level
- `getWordsByLevel(listId: string, level: string): Word[]` - Get all words for a level
- `getAllLevels(listId: string): string[]` - Get available levels for a word list
- Uses date-based seeding for consistency across users

#### [NEW] [word-list-registry.ts](file:///Users/cijokb/oxford3000/src/services/word-list-registry.ts)
Central registry for managing multiple word lists:
- `registerWordList(wordList: WordList): void` - Register a new word list
- `getWordList(id: string): WordList | null` - Retrieve word list by ID
- `getAllWordLists(): WordList[]` - Get all available word lists
- `setActiveWordList(id: string): void` - Set the currently active word list
- Pre-populated with Oxford 3000
- Designed for easy addition of MIT 10K and future lists

#### [NEW] [indexeddb-service.ts](file:///Users/cijokb/oxford3000/src/services/indexeddb-service.ts)
IndexedDB wrapper for offline data storage:
- `saveWordList(wordList: WordList): Promise<void>` - Store word list offline
- `getWordList(id: string): Promise<WordList | null>` - Retrieve from IndexedDB
- `getAllWordLists(): Promise<WordList[]>` - Get all cached word lists
- `clearCache(): Promise<void>` - Clear all stored data
- Automatic initialization on first app load

---

### Component Architecture

#### [NEW] [App.tsx](file:///Users/cijokb/oxford3000/src/App.tsx)
Main application component:
- Manages global state (selected CEFR level, theme)
- Renders layout structure
- Coordinates child components
- Handles local storage for user preferences

#### [NEW] [LevelSelector.tsx](file:///Users/cijokb/oxford3000/src/components/LevelSelector.tsx)
Level selection component:
- Displays four pill-shaped buttons (A1, A2, B1, B2)
- Highlights active level with gradient
- Emits level change events to parent
- Glassmorphism styling

#### [NEW] [WordCard.tsx](file:///Users/cijokb/oxford3000/src/components/WordCard.tsx)
Main word display card:
- Shows current daily word in large typography
- Displays part of speech below word
- Shows definition and example sentence
- Includes pronunciation guide
- Bookmark/favorite icon (optional for future enhancement)
- Premium card styling with shadow and rounded corners

#### [NEW] [Header.tsx](file:///Users/cijokb/oxford3000/src/components/Header.tsx)
Application header:
- "Oxford 3000" title with elegant typography
- "Learn a new word every day" subtitle
- Theme toggle button (light/dark mode)

#### [NEW] [Footer.tsx](file:///Users/cijokb/oxford3000/src/components/Footer.tsx)
Application footer:
- Day counter showing current day number
- Settings icon (for future expansion)
- Info/about icon

---

### Styling & Design

#### [NEW] [index.css](file:///Users/cijokb/oxford3000/src/index.css)
Global styles and CSS variables:
- Modern color palette with CSS custom properties
- Light and dark theme variables
- Gradient definitions for accents
- Typography scale using modern fonts (Inter or similar from Google Fonts)
- Glassmorphism utilities
- Smooth transitions and animations

#### [NEW] Component-specific CSS Modules
Individual CSS modules for each component:
- `LevelSelector.module.css` - Pill button styles, active states, hover effects
- `WordCard.module.css` - Card styling, shadows, layout
- `Header.module.css` - Header typography and spacing
- `Footer.module.css` - Footer layout and icons

**Design Principles:**
- Premium, modern aesthetic with vibrant gradients
- Glassmorphism effects for depth
- Smooth micro-animations (hover effects, transitions)
- Responsive design (mobile-first)
- Dark mode support
- Rich visual elements (NO plain, minimal designs)

---

### State Management & Persistence

#### [NEW] [localStorage-service.ts](file:///Users/cijokb/oxford3000/src/services/localStorage-service.ts)
Local storage utilities:
- Save/load active word list ID
- Save/load selected level
- Save/load theme preference
- Save/load last visit date for tracking daily words
- Save/load user favorites/bookmarks

---

### Configuration Files

#### [NEW] [vite.config.ts](file:///Users/cijokb/oxford3000/vite.config.ts)
Vite configuration with:
- React plugin
- **Vite PWA plugin** configuration
- Service worker generation strategy
- Manifest configuration
- Offline asset caching

#### [NEW] [tsconfig.json](file:///Users/cijokb/oxford3000/tsconfig.json)
TypeScript configuration for strict type checking

#### [NEW] [manifest.json](file:///Users/cijokb/oxford3000/public/manifest.json)
PWA manifest file:
- App name, description, icons
- Theme colors
- Display mode (standalone)
- Start URL and scope
- App icons in multiple sizes (192x192, 512x512)

#### [NEW] [package.json](file:///Users/cijokb/oxford3000/package.json)
Dependencies will include:
- **React 19+** (latest version)
- TypeScript
- Vite
- **vite-plugin-pwa** for PWA support
- **idb** (IndexedDB wrapper library)
- (Minimal dependencies, vanilla CSS approach)

## Verification Plan

### Automated Tests
Since this is a greenfield project without existing test infrastructure, I will focus on manual verification for the initial version. Future iterations can add:
- Vitest for unit tests of word service logic
- React Testing Library for component tests

### Manual Verification

**1. Development Server Test**
```bash
cd /Users/cijokb/oxford3000
npm install
npm run dev
```
- Verify server starts successfully
- Open browser at `http://localhost:5173` (or displayed port)
- Confirm app loads without errors
- Check browser console for service worker registration

**2. Level Selection Test**
- Click each level button (A1, A2, B1, B2)
- Verify active state updates visually
- Verify word content changes for each level
- Verify selection persists after page reload

**3. Daily Word Test**
- Note the current displayed word
- Reload the page
- Verify the same word appears (deterministic daily word)
- Change level and back
- Verify same word for same level on same day

**4. Visual Design Test**
- Verify gradients and glassmorphism effects render correctly
- Test hover states on buttons
- Verify smooth transitions
- Check responsive layout on different screen sizes (resize browser)
- Toggle dark/light theme (if implemented)
- Verify premium aesthetic matches mockups

**5. Data Integrity Test**
- Cycle through all levels multiple times
- Verify each level shows appropriate words
- Verify no errors in console
- Verify all word properties display correctly (word, POS, definition, example)

**6. PWA Installation Test**
- Click browser's install button/prompt
- Verify app installs correctly
- Launch installed PWA from home screen/app list
- Verify standalone mode (no browser UI)
- Test app icon and splash screen

**7. Offline Functionality Test**
- Load app with internet connection
- Open browser DevTools → Application → Service Workers
- Verify service worker is active
- Enable "Offline" mode in DevTools → Network tab
- Reload the app
- Verify app loads and functions normally
- Switch between levels
- Verify word data displays correctly
- Disable offline mode and verify sync (if applicable)

**8. IndexedDB Storage Test**
- Open DevTools → Application → IndexedDB
- Verify word list data is stored
- Verify data structure matches schema
- Clear IndexedDB and reload
- Verify data re-populates

**9. Browser Compatibility**
- Test in Chrome/Edge (primary)
- Test PWA installation on Android/iOS if available
- Note any visual differences

### User Manual Testing
After automated verification, I will request you to:
1. Review the live application in your browser
2. Test PWA installation on your mobile device
3. Verify offline functionality works on mobile
4. Provide feedback on the visual design and user experience
5. Confirm the daily word rotation behavior meets expectations
6. Verify the overall aesthetic meets the "premium, dynamic" requirements
7. Test the extensibility by verifying the architecture can support future word lists
