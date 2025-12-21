/**
 * Main content script for stats.swehockey.se and shl.se
 * Focuses on sortable tables functionality and shl beautification
 */

import { initializeTableSorting, observeNewTables } from './table-sorter';
import { initSHLBeautifications } from './shl-beautifier';

let shlInitialized = false;
let swehockeyInitialized = false;

/**
 * Get beautifier settings
 */
async function getSettings(): Promise<{ enableSwehockey: boolean; enableShl: boolean }> {
  const result = await browser.storage.local.get('beautifier-settings');
  return (
    result['beautifier-settings'] || {
      enableSwehockey: true,
      enableShl: true,
    }
  );
}

/**
 * Initialize the beautifier on page load
 */
async function init(): Promise<void> {
  try {
    const pageUrl = window.location.href;
    const settings = await getSettings();
    
    if (pageUrl.includes('shl.se')) {
      // Initialize SHL beautifier for shl.se if enabled
      if (settings.enableShl && !shlInitialized) {
        initSHLBeautifications();
        shlInitialized = true;
      }
    } else if (pageUrl.includes('stats.swehockey.se')) {
      // Initialize table sorting for stats.swehockey.se if enabled
      if (settings.enableSwehockey && !swehockeyInitialized) {
        initializeTableSorting();
        observeNewTables();
        swehockeyInitialized = true;
      }
    }
  } catch (error) {
    // Silently handle errors
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  console.log('[Hockey Stats Beautifier] DOM still loading, waiting for DOMContentLoaded');
  document.addEventListener('DOMContentLoaded', init);
} else {
  console.log('[Hockey Stats Beautifier] DOM ready, initializing immediately');
  init();
}

/**
 * Listen for settings changes and reinitialize if needed
 */
(browser as any).storage.onChanged.addListener(
  async (changes: Record<string, any>, areaName: string) => {
    if (areaName !== 'local' || !changes['beautifier-settings']) {
      return;
    }

    const oldSettings = changes['beautifier-settings'].oldValue || {
      enableSwehockey: true,
      enableShl: true,
    };

    const newSettings = changes['beautifier-settings'].newValue || {
      enableSwehockey: true,
      enableShl: true,
    };

    const pageUrl = window.location.href;

    // If a setting was disabled, reload the page to clean up
    if (pageUrl.includes('shl.se') && oldSettings.enableShl && !newSettings.enableShl) {
      console.log('[Hockey Stats Beautifier] SHL beautifications disabled, reloading page');
      location.reload();
      return;
    } else if (pageUrl.includes('stats.swehockey.se') && oldSettings.enableSwehockey && !newSettings.enableSwehockey) {
      console.log('[Hockey Stats Beautifier] Swehockey beautifications disabled, reloading page');
      location.reload();
      return;
    }

    // If a setting was enabled, reinitialize if not already done
    if (pageUrl.includes('shl.se')) {
      if (newSettings.enableShl && !shlInitialized) {
        console.log('[Hockey Stats Beautifier] Reinitializing SHL beautifications (setting enabled)');
        initSHLBeautifications();
        shlInitialized = true;
      }
    } else if (pageUrl.includes('stats.swehockey.se')) {
      if (newSettings.enableSwehockey && !swehockeyInitialized) {
        console.log('[Hockey Stats Beautifier] Reinitializing table sorting (setting enabled)');
        initializeTableSorting();
        observeNewTables();
        swehockeyInitialized = true;
      }
    }
  }
);
