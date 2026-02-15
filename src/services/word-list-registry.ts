import type { WordList } from '../data/word-list-types';
import { oxford3000WordList } from '../data/oxford3000-data';

// Central registry for managing multiple word lists
class WordListRegistryClass {
    private lists: Map<string, WordList> = new Map();
    private activeListId: string = 'oxford3000';

    constructor() {
        // Pre-register Oxford 3000
        this.registerWordList(oxford3000WordList);
    }

    registerWordList(wordList: WordList): void {
        this.lists.set(wordList.id, wordList);
    }

    getWordList(id: string): WordList | null {
        return this.lists.get(id) || null;
    }

    getAllWordLists(): WordList[] {
        return Array.from(this.lists.values());
    }

    setActiveWordList(id: string): void {
        if (this.lists.has(id)) {
            this.activeListId = id;
        }
    }

    getActiveWordList(): WordList | null {
        return this.getWordList(this.activeListId);
    }

    getActiveWordListId(): string {
        return this.activeListId;
    }
}

// Export singleton instance
export const WordListRegistry = new WordListRegistryClass();
