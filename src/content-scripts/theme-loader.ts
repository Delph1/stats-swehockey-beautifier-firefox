/**
 * Dark Reader's exact strategy for injection
 * Uses createNodeAsap() pattern with mutation observation and retry logic
 */

interface CreateNodeAsapParams {
  selectNode: () => HTMLElement | null;
  createNode: (target: HTMLElement) => HTMLElement;
  updateNode?: (node: HTMLElement) => void;
  selectTarget: () => HTMLElement | null;
  createTarget?: () => HTMLElement;
  isTargetMutation?: (mutation: MutationRecord) => boolean;
}

// Copied from Dark Reader's dom.ts - waits for DOM to be ready before injecting
function createNodeAsap(params: CreateNodeAsapParams): void {
  const {
    selectNode,
    createNode,
    updateNode,
    selectTarget,
    createTarget,
    isTargetMutation,
  } = params;

  let node = selectNode();
  let prevTarget = selectTarget();
  let timeoutId: NodeJS.Timeout | null = null;

  const ensureNode = () => {
    node = selectNode();
    if (!node) {
      prevTarget = selectTarget();
      if (prevTarget) {
        node = createNode(prevTarget);
      } else if (createTarget) {
        const target = createTarget();
        prevTarget = target;
        node = createNode(target);
      }
    }
    if (node && updateNode) {
      updateNode(node);
    }
  };

  // Debounced check
  const handleMutation = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(ensureNode, 50);
  };

  // Watch mutations to detect if style got removed or moved
  const observer = new MutationObserver((mutations) => {
    if (mutations.some((m) => isTargetMutation ? isTargetMutation(m) : true)) {
      handleMutation();
    }
  });

  // Start watching as soon as possible
  observer.observe(document, {
    childList: true,
    subtree: true,
  });

  // Ensure node exists immediately
  ensureNode();

  // Also try to ensure it when readyState changes
  const readyStateHandler = () => {
    ensureNode();
    if (document.readyState === 'complete') {
      document.removeEventListener('readystatechange', readyStateHandler);
    }
  };
  document.addEventListener('readystatechange', readyStateHandler);
}

// Get theme from cache synchronously
function getThemeFromCache(): string {
  try {
    return sessionStorage.getItem('sweh-theme') || 'dark';
  } catch {
    return 'dark'; // Default to dark
  }
}

// Load theme from storage asynchronously
function loadThemeFromStorage(): void {
  try {
    browser.storage.local.get('themePreference').then((result: Record<string, any>) => {
      const preference = result.themePreference || { theme: 'dark' };
      const theme = preference.theme;

      try {
        sessionStorage.setItem('sweh-theme', theme);
      } catch {
        // Ignore
      }

      // Update the style if needed
      const style = document.getElementById('sweh-theme-style');
      if (style && theme === 'light') {
        style.remove();
        document.documentElement.classList.remove('sweh-dark-mode');
      }
    });
  } catch (e) {
    // Ignore
  }
}

// Initialize using Dark Reader's createNodeAsap pattern
function init(): void {
  const isDark = getThemeFromCache() === 'dark';

  // Use Dark Reader's createNodeAsap to ensure the style stays in place
  createNodeAsap({
    selectNode: () => document.getElementById('sweh-theme-style') as HTMLElement | null,
    selectTarget: () => document.head || document.documentElement,
    createNode: (target: HTMLElement) => {
      const style = document.createElement('style');
      style.id = 'sweh-theme-style';
      // Aggressive dark background to prevent flash, BUT with exceptions for inline elements
      style.textContent = isDark
        ? `html, html body, html * { background-color: #1e1e1e !important; color: #e8e8e8 !important; border-color: #404040 !important; }
           /* Override: transparent backgrounds for inline/text elements */
           html span, html a, html strong, html b, html em, html i, html code, html label, html button, html input, html select, html textarea { background-color: transparent !important; }
           html td, html th { background-color: inherit !important; }
           /* Override Bootstrap's bg-white class */
           html .bg-white { background-color: #1e1e1e !important; }`
        : '';

      if (target === document.head) {
        target.insertBefore(style, target.firstChild);
      } else {
        target.appendChild(style);
      }

      if (isDark) {
        document.documentElement.classList.add('sweh-dark-mode');
      }

      return style;
    },
    updateNode: (node: HTMLElement) => {
      // Keep the style up to date
      if (node instanceof HTMLStyleElement) {
        const theme = getThemeFromCache();
        if (theme === 'dark' && !node.textContent?.includes('#1e1e1e')) {
          node.textContent = `html, html body, html * { background-color: #1e1e1e !important; color: #e8e8e8 !important; border-color: #404040 !important; }`;
          document.documentElement.classList.add('sweh-dark-mode');
        }
      }
    },
    isTargetMutation: (mutation: MutationRecord) => {
      // Watch for changes to head/documentElement
      return mutation.type === 'childList' &&
        (mutation.target === document.head || mutation.target === document.documentElement);
    },
  });

  // Load full theme preference from storage
  loadThemeFromStorage();
}

// Run immediately
init();
