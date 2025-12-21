/**
 * Favorites storage management using Firefox storage API
 */

export interface League {
  id: string;
  name: string;
  url: string;
  category: 'men' | 'women' | 'university' | 'cup' | 'tournament' | 'international' | 'syd' | 'väst' | 'öst' | 'norr';
  tier: number;
  addedAt: number;
}

export interface ThemePreference {
  theme: 'light' | 'dark';
  auto: boolean;
}

const MAX_FAVORITES = 15;
const STORAGE_KEYS = {
  FAVORITES: 'favorites',
  THEME: 'theme-preference',
  SETTINGS: 'beautifier-settings',
};

/**
 * Settings interface
 */
export interface BeautifierSettings {
  enableSwehockey: boolean;
  enableShl: boolean;
}

/**
 * Default settings
 */
const DEFAULT_SETTINGS: BeautifierSettings = {
  enableSwehockey: true,
  enableShl: true,
};

/**
 * Get all favorite leagues
 */
export async function getFavorites(): Promise<League[]> {
  const result = await browser.storage.local.get(STORAGE_KEYS.FAVORITES);
  return result[STORAGE_KEYS.FAVORITES] || [];
}

/**
 * Add a league to favorites
 */
export async function addFavorite(league: League): Promise<boolean> {
  const favorites = await getFavorites();

  // Check if already favorited
  if (favorites.some((fav) => fav.id === league.id)) {
    return false;
  }

  // Check max limit
  if (favorites.length >= MAX_FAVORITES) {
    throw new Error(`Maximum ${MAX_FAVORITES} favorites allowed`);
  }

  favorites.push({
    ...league,
    addedAt: Date.now(),
  });

  await browser.storage.local.set({
    [STORAGE_KEYS.FAVORITES]: favorites,
  });

  return true;
}

/**
 * Remove a league from favorites
 */
export async function removeFavorite(leagueId: string): Promise<boolean> {
  const favorites = await getFavorites();
  const filtered = favorites.filter((fav) => fav.id !== leagueId);

  if (filtered.length === favorites.length) {
    return false; // Not found
  }

  await browser.storage.local.set({
    [STORAGE_KEYS.FAVORITES]: filtered,
  });

  return true;
}

/**
 * Check if a league is favorited
 */
export async function isFavorite(leagueId: string): Promise<boolean> {
  const favorites = await getFavorites();
  return favorites.some((fav) => fav.id === leagueId);
}

/**
 * Reorder favorites
 */
export async function reorderFavorites(leagueIds: string[]): Promise<void> {
  const favorites = await getFavorites();
  const idToLeague = new Map(favorites.map((fav) => [fav.id, fav]));

  const reordered = leagueIds
    .map((id) => idToLeague.get(id))
    .filter((league): league is League => league !== undefined);

  await browser.storage.local.set({
    [STORAGE_KEYS.FAVORITES]: reordered,
  });
}

/**
 * Get theme preference
 */
export async function getThemePreference(): Promise<ThemePreference> {
  const result = await browser.storage.local.get(STORAGE_KEYS.THEME);
  return (
    result[STORAGE_KEYS.THEME] || {
      theme: 'light',
      auto: false,
    }
  );
}

/**
 * Set theme preference
 */
export async function setThemePreference(
  preference: ThemePreference
): Promise<void> {
  await browser.storage.local.set({
    [STORAGE_KEYS.THEME]: preference,
  });
}

/**
 * Clear all stored data (for debugging/reset)
 */
export async function clearAllData(): Promise<void> {
  await browser.storage.local.clear();
}

/**
 * Get beautifier settings
 */
export async function getBeautifierSettings(): Promise<BeautifierSettings> {
  const result = await browser.storage.local.get(STORAGE_KEYS.SETTINGS);
  return result[STORAGE_KEYS.SETTINGS] || DEFAULT_SETTINGS;
}

/**
 * Update beautifier settings
 */
export async function updateBeautifierSettings(
  settings: Partial<BeautifierSettings>
): Promise<void> {
  const current = await getBeautifierSettings();
  const updated = { ...current, ...settings };
  await browser.storage.local.set({
    [STORAGE_KEYS.SETTINGS]: updated,
  });
}
