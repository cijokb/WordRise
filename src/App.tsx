import { useState, useEffect } from 'react';
import Header from './components/Header';
import LevelSelector from './components/LevelSelector';
import WordCard from './components/WordCard';
import Footer from './components/Footer';
import SettingsModal from './components/SettingsModal';
import InfoModal from './components/InfoModal';
import type { Word } from './data/word-list-types';
import { WordListRegistry } from './services/word-list-registry';
import { getDailyWord, getAllLevels } from './services/word-service';
import { initializeOfflineStorage } from './services/indexeddb-service';
import {
  loadSelectedLevel,
  saveSelectedLevel,
  loadTheme,
  saveTheme,
  updateStreak,
  isFavorite,
  addFavorite,
  removeFavorite,
} from './services/localStorage-service';
import './App.css';

function App() {
  const [selectedLevel, setSelectedLevel] = useState<string>('A1');
  const [currentWord, setCurrentWord] = useState<Word | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [streak, setStreak] = useState(1);
  const [wordIsFavorite, setWordIsFavorite] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const activeListId = WordListRegistry.getActiveWordListId();
  const levels = getAllLevels(activeListId);

  // Initialize app
  useEffect(() => {
    // Load saved preferences
    const savedLevel = loadSelectedLevel();
    const savedTheme = loadTheme();

    if (savedLevel && levels.includes(savedLevel)) {
      setSelectedLevel(savedLevel);
    }

    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      // Detect system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      setTheme(initialTheme);
      document.documentElement.setAttribute('data-theme', initialTheme);
      saveTheme(initialTheme);
    }

    // Update streak
    const currentStreak = updateStreak();
    setStreak(currentStreak);

    // Initialize offline storage
    const allWordLists = WordListRegistry.getAllWordLists();
    initializeOfflineStorage(allWordLists);
  }, [levels]);

  // Update word when level changes
  useEffect(() => {
    const word = getDailyWord(activeListId, selectedLevel);
    setCurrentWord(word);
    if (word) {
      setWordIsFavorite(isFavorite(word.word));
    }
  }, [selectedLevel, activeListId]);

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
    saveSelectedLevel(level);
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    saveTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleToggleFavorite = () => {
    if (!currentWord) return;

    if (wordIsFavorite) {
      removeFavorite(currentWord.word);
      setWordIsFavorite(false);
    } else {
      addFavorite(currentWord.word);
      setWordIsFavorite(true);
    }
  };

  return (
    <div className="app">
      <Header onThemeToggle={handleThemeToggle} theme={theme} />

      <main className="app-main">
        <LevelSelector
          levels={levels}
          activeLevel={selectedLevel}
          onLevelChange={handleLevelChange}
        />

        {currentWord ? (
          <WordCard
            word={currentWord}
            isFavorite={wordIsFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          <div className="no-word">
            <p>No words available for this level.</p>
          </div>
        )}
      </main>

      <Footer
        streak={streak}
        onSettingsClick={() => setShowSettings(true)}
        onInfoClick={() => setShowInfo(true)}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <InfoModal
        isOpen={showInfo}
        onClose={() => setShowInfo(false)}
      />
    </div>
  );
}

export default App;
