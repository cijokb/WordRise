import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { WordList } from '../data/word-list-types';

// IndexedDB schema
interface WordListDB extends DBSchema {
    wordLists: {
        key: string;
        value: WordList;
    };
}

const DB_NAME = 'oxford-words-db';
const DB_VERSION = 1;
const STORE_NAME = 'wordLists';

let dbPromise: Promise<IDBPDatabase<WordListDB>> | null = null;

/**
 * Initialize IndexedDB connection
 */
async function getDB(): Promise<IDBPDatabase<WordListDB>> {
    if (!dbPromise) {
        dbPromise = openDB<WordListDB>(DB_NAME, DB_VERSION, {
            upgrade(db) {
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            },
        });
    }
    return dbPromise;
}

/**
 * Save a word list to IndexedDB for offline access
 */
export async function saveWordList(wordList: WordList): Promise<void> {
    const db = await getDB();
    await db.put(STORE_NAME, wordList);
}

/**
 * Retrieve a word list from IndexedDB
 */
export async function getWordList(id: string): Promise<WordList | null> {
    try {
        const db = await getDB();
        const wordList = await db.get(STORE_NAME, id);
        return wordList || null;
    } catch (error) {
        console.error('Error retrieving word list from IndexedDB:', error);
        return null;
    }
}

/**
 * Get all word lists from IndexedDB
 */
export async function getAllWordLists(): Promise<WordList[]> {
    try {
        const db = await getDB();
        return await db.getAll(STORE_NAME);
    } catch (error) {
        console.error('Error retrieving all word lists:', error);
        return [];
    }
}

/**
 * Clear all cached data
 */
export async function clearCache(): Promise<void> {
    const db = await getDB();
    await db.clear(STORE_NAME);
}

/**
 * Initialize offline storage with default word lists
 */
export async function initializeOfflineStorage(wordLists: WordList[]): Promise<void> {
    try {
        for (const wordList of wordLists) {
            await saveWordList(wordList);
        }
        console.log('Offline storage initialized successfully');
    } catch (error) {
        console.error('Error initializing offline storage:', error);
    }
}
