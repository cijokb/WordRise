# Oxford 3000 Daily Words - Walkthrough

## Overview

The **Oxford 3000 Daily Words** app is a modern, premium Progressive Web App (PWA) designed to help users learn a new English word every day. It features a beautiful glassmorphism UI, offline support, and tracks your progress.

## Key Features

### 1. Daily Word Learning
- **Deterministic Selection**: Shows a new word every 24 hours based on the current date.
- **Level Filtering**: Switch between CEFR levels (A1, A2, B1, B2) to match your proficiency.
- **Rich Details**: Displays part of speech, definition, example sentence, and pronunciation.

### 2. Premium UI Design
- **Glassmorphism**: Modern translucent elements with blur effects.
- **Dynamic Themes**: Fully supported Light and Dark modes with persistent preference.
- **Responsive**: Works perfectly on mobile, tablet, and desktop.

### 3. PWA & Offline Support
- **Installable**: Can be installed as a native app on iOS and Android.
- **Offline-First**: Works completely without internet after the first visit.
- **Data Persistence**: Remembers your selected level, theme, and favorite words.

## User Guide

### Getting Started
1. Open the app in your browser.
2. Select your CEFR level (**A1**, **A2**, **B1**, **B2**) from the pill menu.
3. The daily word for that level will appear instantly.

### Using Features
- **Theme**: Click the **Sun/Moon** icon in the top right to toggle dark mode.
- **Favorites**: Click the **Star** icon on a word card to save it to your favorites.
- **Install**: Click "Add to Home Screen" or the Install button in your browser address bar.

## Verification Results

### Automated & Manual Testing
We have verified the following functionalities:

| Feature | Status | Notes |
|---------|--------|-------|
| **App Loading** | ✅ PASS | Loads instantly with no errors |
| **PWA Install** | ✅ PASS | Manifest loaded, Service Worker active |
| **Offline Mode** | ✅ PASS | Assets cached, works without network |
| **Logic** | ✅ PASS | Daily word rotates correctly by date |
| **Persistence** | ✅ PASS | Theme and Level saved across reloads |
| **Extensibility**| ✅ PASS | Architecture supports adding MIT 10K list |

### Screenshots

**Light Mode (B2 Level)**
![Light Mode Initial](images/initial_load_b2_1770976612778.png)

**Dark Mode (B1 Level)**
![Dark Mode B1](images/dark_mode_b1_benefit_1770976663643.png)

## Future Extensibility
The app is built with a plugin-style architecture (`WordListRegistry`) making it easy to add the **MIT 10,000 Word List** or other vocabularies in the future by simply registering a new data file.
