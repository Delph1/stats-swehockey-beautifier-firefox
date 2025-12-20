/**
 * DOM manipulation utility helpers
 */

/**
 * Find all table elements on the page
 */
export function getTables(): HTMLTableElement[] {
  return Array.from(document.querySelectorAll('table'));
}

/**
 * Check if an element is a table header
 */
export function isTableHeader(element: HTMLElement): boolean {
  return (
    element.tagName === 'TH' ||
    element.parentElement?.tagName === 'THEAD'
  );
}

/**
 * Get all rows from a table
 */
export function getTableRows(table: HTMLTableElement): HTMLTableRowElement[] {
  return Array.from(table.querySelectorAll('tbody tr'));
}

/**
 * Get cell content as sortable value
 */
export function getCellSortValue(cell: HTMLTableCellElement): string {
  const text = cell.textContent?.trim() || '';

  // Handle "+/-" format (e.g., "36:15 (21)" means 36 for, 15 against, difference of 21)
  // Also handle "GF:GA (GD)" format
  if (text.includes(':')) {
    const parts = text.split(':');
    if (parts.length === 2) {
      const for_val = parseFloat(parts[0].trim());
      // Extract just the number before any space or paren
      const against_str = parts[1].split(/[\s()]/)[0];
      const against_val = parseFloat(against_str);
      
      if (!isNaN(for_val) && !isNaN(against_val)) {
        const differential = for_val - against_val;
        // Return numeric differential, will be compared as number
        return differential.toString();
      }
    }
  }

  // Return raw text - sorting will handle numeric vs string comparison
  return text;
}

/**
 * Create and inject CSS into the page
 */
export function injectCSS(css: string, id?: string): HTMLStyleElement {
  const style = document.createElement('style');
  if (id) {
    style.id = id;
  }
  style.textContent = css;
  document.head.appendChild(style);
  return style;
}

/**
 * Check if an element or its parents match a selector
 */
export function matchesOrHasParent(
  element: HTMLElement,
  selector: string
): boolean {
  if (element.matches(selector)) {
    return true;
  }

  let parent = element.parentElement;
  while (parent) {
    if (parent.matches(selector)) {
      return true;
    }
    parent = parent.parentElement;
  }

  return false;
}

/**
 * Add class to element and remove from siblings
 */
export function setActiveClass(
  element: HTMLElement,
  className: string = 'active'
): void {
  element.parentElement?.querySelectorAll(`.${className}`).forEach((el) => {
    el.classList.remove(className);
  });
  element.classList.add(className);
}

/**
 * Create a button element
 */
export function createButton(
  text: string,
  onClick: (e: MouseEvent) => void,
  className?: string
): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.textContent = text;
  btn.className = className || '';
  btn.addEventListener('click', onClick);
  return btn;
}

/**
 * Query all elements and perform operation
 */
export function querySelectorAllAndExecute(
  selector: string,
  callback: (el: HTMLElement) => void
): void {
  document.querySelectorAll(selector).forEach((el) => {
    callback(el as HTMLElement);
  });
}

/**
 * Wait for element to appear in DOM
 */
export async function waitForElement(
  selector: string,
  timeout: number = 5000
): Promise<HTMLElement | null> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    const element = document.querySelector(selector);
    if (element) {
      return element as HTMLElement;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  return null;
}
