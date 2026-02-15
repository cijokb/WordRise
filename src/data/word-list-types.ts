// Core type definitions for extensible word list system

export interface Word {
    word: string;
    pos: string; // part of speech (n., v., adj., adv., etc.)
    level: string; // flexible for different categorization systems
    definition?: string;
    example?: string;
    pronunciation?: string;
    source?: string; // e.g., "oxford3000", "mit10k"
}

export interface WordList {
    id: string; // e.g., "oxford3000", "mit10k"
    name: string; // display name
    description: string;
    levels: string[]; // e.g., ["A1", "A2", "B1", "B2"] or ["basic", "intermediate", "advanced"]
    words: Word[];
    version: number;
}

export interface WordListRegistry {
    lists: WordList[];
    activeListId: string;
}

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2';
