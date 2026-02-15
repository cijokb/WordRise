const STORAGE_KEYS = {
    ACTIVE_LIST_ID: 'activeWordListId',
    SELECTED_LEVEL: 'selectedLevel',
    THEME: 'theme',
    LAST_VISIT: 'lastVisit',
    FAVORITES: 'favorites',
} as const;

/**
 * Save active word list ID
 */
export function saveActiveListId(listId: string): void {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_LIST_ID, listId);
}

/**
 * Load active word list ID
 */
export function loadActiveListId(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_LIST_ID);
}

/**
 * Save selected level
 */
export function saveSelectedLevel(level: string): void {
    localStorage.setItem(STORAGE_KEYS.SELECTED_LEVEL, level);
}

/**
 * Load selected level
 */
export function loadSelectedLevel(): string | null {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_LEVEL);
}

/**
 * Save theme preference
 */
export function saveTheme(theme: 'light' | 'dark'): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

/**
 * Load theme preference
 */
export function loadTheme(): 'light' | 'dark' | null {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (theme === 'light' || theme === 'dark') {
        return theme;
    }
    return null;
}

/**
 * Save last visit date
 */
export function saveLastVisit(): void {
    localStorage.setItem(STORAGE_KEYS.LAST_VISIT, new Date().toISOString());
}

/**
 * Load last visit date
 */
export function loadLastVisit(): Date | null {
    const dateString = localStorage.getItem(STORAGE_KEYS.LAST_VISIT);
    return dateString ? new Date(dateString) : null;
}

/**
 * Save favorite words
 */
export function saveFavorites(favorites: string[]): void {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
}

/**
 * Load favorite words
 */
export function loadFavorites(): string[] {
    const favoritesString = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    if (!favoritesString) return [];

    try {
        return JSON.parse(favoritesString);
    } catch {
        return [];
    }
}

/**
 * Add word to favorites
 */
export function addFavorite(word: string): void {
    const favorites = loadFavorites();
    if (!favorites.includes(word)) {
        favorites.push(word);
        saveFavorites(favorites);
    }
}

/**
 * Remove word from favorites
 */
export function removeFavorite(word: string): void {
    const favorites = loadFavorites();
    const filtered = favorites.filter(w => w !== word);
    saveFavorites(filtered);
}

/**
 * Check if word is favorited
 */
export function isFavorite(word: string): boolean {
    const favorites = loadFavorites();
    return favorites.includes(word);
}
