import type { Word } from '../data/word-list-types';
import { WordListRegistry } from './word-list-registry';

/**
 * Get daily word based on current date and level (deterministic)
 * Same word will be shown to all users on the same day for the same level
 */
export function getDailyWord(listId: string, level: string): Word | null {
    const wordList = WordListRegistry.getWordList(listId);
    if (!wordList) return null;

    const wordsAtLevel = wordList.words.filter(w => w.level === level);
    if (wordsAtLevel.length === 0) return null;

    // Use current date as seed for deterministic selection
    const today = new Date();
    const daysSinceEpoch = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
    const index = daysSinceEpoch % wordsAtLevel.length;

    return wordsAtLevel[index];
}

/**
 * Get all words for a specific level
 */
export function getWordsByLevel(listId: string, level: string): Word[] {
    const wordList = WordListRegistry.getWordList(listId);
    if (!wordList) return [];

    return wordList.words.filter(w => w.level === level);
}

/**
 * Get all available levels for a word list
 */
export function getAllLevels(listId: string): string[] {
    const wordList = WordListRegistry.getWordList(listId);
    if (!wordList) return [];

    return wordList.levels;
}

/**
 * Get random word for a level (alternative to daily word)
 */
export function getRandomWord(listId: string, level: string): Word | null {
    const wordsAtLevel = getWordsByLevel(listId, level);
    if (wordsAtLevel.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * wordsAtLevel.length);
    return wordsAtLevel[randomIndex];
}
