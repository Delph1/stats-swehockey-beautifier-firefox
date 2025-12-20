/**
 * Main content script injector for stats.swehockey.se
 * Handles CSS injection, theme management, table sorting, and favorite badge display
 */

import { initializeTableSorting, observeNewTables } from './table-sorter';
import { injectCSS } from '../utils/dom';
import { getThemePreference, getFavorites } from '../utils/storage';

/**
 * Initialize the beautifier on page load
 */
async function init(): Promise<void> {
  try {
    // Inject CSS stylesheets
    injectStylesheets();

    // Apply theme preference
    await applyThemePreference();

    // Initialize table sorting
    initializeTableSorting();
    observeNewTables();

    // Add favorite badges to league links (disabled)
    // await addFavoriteBadges();

    // Listen for theme changes from popup
    listenForThemeChanges();
  } catch (error) {
    // Silently handle initialization errors
  }
}

/**
 * Inject CSS stylesheets into the page
 */
function injectStylesheets(): void {
  // Inject all CSS at once to minimize reflows
  const styles = [
    'styles/injected.css',
    'styles/light-theme.css',
    'styles/dark-theme.css',
  ];

  // Create a container for all styles
  const fragment = document.createDocumentFragment();
  
  styles.forEach((stylePath) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = browser.runtime.getURL(stylePath);
    link.onload = () => {
      // Once all CSS is loaded, show the page
      const hideStyle = document.getElementById('sweh-hide-until-theme');
      if (hideStyle && hideStyle.parentNode) {
        hideStyle.remove();
      }
    };
    fragment.appendChild(link);
  });
  
  document.head.appendChild(fragment);
}

/**
 * Apply saved theme preference
 */
async function applyThemePreference(): Promise<void> {
  const preference = await getThemePreference();

  if (preference.theme === 'dark') {
    document.body.classList.add('sweh-dark-mode');
  } else {
    document.body.classList.remove('sweh-dark-mode');
  }
}

/**
 * Add favorite badges to league/tournament links
 */
async function addFavoriteBadges(): Promise<void> {
  const favorites = await getFavorites();
  const favoriteIds = new Set(favorites.map((fav) => fav.id));

  console.log('[Beautifier] Favorites loaded:', Array.from(favoriteIds));

  // Only look for league links in specific contexts:
  // Target both Live and Overview links, prefer Live (top-level)
  const leagueLinks = document.querySelectorAll(
    'a[href*="/ScheduleAndResults/"]'
  );

  console.log('[Beautifier] Found league links:', leagueLinks.length);

  // Only process the first match per league ID to avoid duplicates
  const processedLeagues = new Map<string, HTMLElement>();

  leagueLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const match = href.match(/\/(\d+)$/);

    if (match) {
      const leagueId = match[1];

      // Skip if we already found this league
      if (processedLeagues.has(leagueId)) {
        return;
      }

      console.log('[Beautifier] Checking league:', leagueId, 'is favorite?', favoriteIds.has(leagueId));

      if (favoriteIds.has(leagueId)) {
        // Store this link as the one we'll add the badge to
        processedLeagues.set(leagueId, link as HTMLElement);
      }
    }
  });

  console.log('[Beautifier] Will add stars to:', processedLeagues.size, 'leagues');

  // Now add badges to the stored links
  processedLeagues.forEach((link) => {
    // Add visual indicator for favorite leagues
    const badge = document.createElement('span');
    badge.className = 'sweh-favorite-badge active';
    badge.innerHTML = '★';
    badge.title = 'This is one of your favorite leagues';
    badge.style.marginLeft = '6px';

    // Insert inside the link, right after the text
    link.appendChild(badge);
    console.log('[Beautifier] Added star to:', link.textContent);
  });

  // Panel disabled - favorites only in popup dropdown
  // createFavoritesPanel(favorites);
}

/**
 * Create a favorites panel at the top of the page for quick access
 */
async function createFavoritesPanel(favorites: Array<any>): Promise<void> {
  const panel = document.createElement('div');
  panel.className = 'sweh-favorites-panel';
  
  if (favorites.length === 0) {
    panel.innerHTML = `
      <div class="sweh-favorites-header">
        <span class="sweh-favorites-title">⭐ Favorite Leagues</span>
        <button class="sweh-favorites-toggle" title="Toggle favorites panel">−</button>
      </div>
      <div class="sweh-favorites-list">
        <p class="sweh-favorites-empty">No favorites yet. Click the extension icon (📊) in your toolbar to manage favorites!</p>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div class="sweh-favorites-header">
        <span class="sweh-favorites-title">⭐ Your Favorites</span>
        <button class="sweh-favorites-toggle" title="Toggle favorites panel">−</button>
      </div>
      <div class="sweh-favorites-list">
        ${favorites
          .map(
            (league) => `
          <a href="${league.url}" class="sweh-favorite-link">
            ${league.name}
          </a>
        `
          )
          .join('')}
      </div>
    `;
  }

  // Add to page
  if (document.body) {
    document.body.insertBefore(panel, document.body.firstChild);
  }

  // Add toggle functionality
  const toggleBtn = panel.querySelector('.sweh-favorites-toggle');
  const list = panel.querySelector('.sweh-favorites-list');

  toggleBtn?.addEventListener('click', () => {
    const isHidden = list?.classList.toggle('hidden');
    (toggleBtn as HTMLElement).textContent = isHidden ? '+' : '−';
  });
}

/**
 * Listen for messages from popup about theme changes
 */
function listenForThemeChanges(): void {
  browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'themeChanged') {
      const theme = request.theme;

      if (theme === 'dark') {
        document.body.classList.add('sweh-dark-mode');
      } else {
        document.body.classList.remove('sweh-dark-mode');
      }

      sendResponse({ success: true });
    }

    if (request.action === 'favoritesChanged') {
      // Refresh favorite badges
      addFavoriteBadges();
      sendResponse({ success: true });
    }

    return true; // Keep channel open for async response
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
