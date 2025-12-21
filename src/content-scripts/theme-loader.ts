/**
 * Theme loader - runs at document_start
 * Injects dark fallback CSS immediately to prevent white flash
 */

// Synchronously check if dark mode was previously active
function shouldStartInDarkMode(): boolean {
  try {
    // Check localStorage first (faster)
    const stored = localStorage.getItem('sweh-dark-mode-active');
    if (stored === 'true') {
      return true;
    }
  } catch {
    // Ignore localStorage errors
  }
  return false;
}

// Inject fallback dark style immediately at document_start
function injectDarkFallback(): void {
  if (shouldStartInDarkMode()) {
    const style = document.createElement('style');
    style.id = 'sweh-dark-fallback';
    style.textContent = `
      html { 
        background-color: #252525 !important; 
        color: #e8e8e8 !important;
      }
      body {
        background-color: #252525 !important;
        color: #e8e8e8 !important;
      }
    `;
    document.documentElement.appendChild(style);
    document.documentElement.classList.add('sweh-dark-mode');
  }
}

// Get theme from cache
function getThemeFromCache(): string {
  try {
    return sessionStorage.getItem('sweh-theme') || 'light';
  } catch {
    return 'light';
  }
}

// Load theme from storage asynchronously and update localStorage for next load
function loadThemeFromStorage(): void {
  try {
    browser.storage.local.get('themePreference').then((result: Record<string, any>) => {
      const preference = result.themePreference || { theme: 'light' };
      const theme = preference.theme;

      try {
        sessionStorage.setItem('sweh-theme', theme);
        // Persist to localStorage for synchronous access on next page load
        localStorage.setItem('sweh-dark-mode-active', theme === 'dark' ? 'true' : 'false');
      } catch {
        // Ignore
      }

      // Update the class
      if (theme === 'dark') {
        document.documentElement.classList.add('sweh-dark-mode');
      } else {
        document.documentElement.classList.remove('sweh-dark-mode');
        // Remove fallback if switching to light
        const fallback = document.getElementById('sweh-dark-fallback');
        if (fallback) {
          fallback.remove();
        }
      }
    });
  } catch (e) {
    // Ignore
  }
}

// Initialize
function init(): void {
  // Inject dark fallback immediately if previously in dark mode
  injectDarkFallback();
  
  // Load actual preference from storage asynchronously
  loadThemeFromStorage();
}

// Run immediately at document_start
init();
