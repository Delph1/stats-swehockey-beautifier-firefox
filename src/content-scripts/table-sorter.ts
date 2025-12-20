/**
 * Table sorting functionality for stats.swehockey.se
 * Makes table headers clickable for sorting
 */

import { getTables, getTableRows, getCellSortValue } from '../utils/dom';

interface SortState {
  columnIndex: number;
  direction: 'asc' | 'desc';
}

const sortStates = new Map<HTMLTableElement, SortState>();

/**
 * Check if a table is a schedule/results table (should not be sortable)
 */
function isScheduleTable(table: HTMLTableElement): boolean {
  const pageUrl = window.location.href;
  
  // Exclude Teams pages (team info, roster, etc) - they are never schedule tables
  if (pageUrl.includes('/Teams/')) {
    return false;
  }
  
  // Schedule and Results pages contain ONLY schedule tables - skip all tables
  if (pageUrl.includes('/ScheduleAndResults/Schedule/') ||
      pageUrl.includes('/ScheduleAndResults/Results/')) {
    return true;
  }
  
  // Overview pages may have both schedule tables and standings tables
  // Check for schedule-related headers to distinguish them
  // Exclude title headers to avoid matching "Games" in "52 Rounds (364 Games)"
  const headerElements = Array.from(
    table.querySelectorAll('[class*="tdHeader"]:not([class*="tdTitle"]), th:not([class*="tdTitle"])')
  );
  const headerText = headerElements
    .map(h => h.textContent?.toLowerCase().trim() || '')
    .join(' ');
  
  // Common schedule column headers (Swedish and English)
  const scheduleIndicators = [
    'datum', // Swedish: date
    'tid', // Swedish: time
    'motståndare', // Swedish: opponent
    'resultat', // Swedish: result
    'hemma', // Swedish: home
    'borta', // Swedish: away
    'date', // English
    'game', // English
    'result', // English
    'spectators', // English
    'venue', // English
  ];
  
  const hasScheduleHeaders = scheduleIndicators.some(indicator => headerText.includes(indicator));
  
  if (hasScheduleHeaders) {
    return true;
  }
  
  return false;
}

/**
 * Initialize table sorting for all tables on the page
 */
export function initializeTableSorting(): void {
  const tables = getTables();

  tables.forEach((table) => {
    // Skip schedule tables
    if (isScheduleTable(table)) {
      return;
    }
    addSortingToTable(table);
  });
}

/**
 * Add sorting capability to a specific table
 */
function addSortingToTable(table: HTMLTableElement): void {
  const tbody = table.querySelector(':scope > tbody');
  if (!tbody) {
    return;
  }

  const directRows = Array.from(tbody.querySelectorAll(':scope > tr')) as HTMLTableRowElement[];
  
  // Strategy: Look for rows with cells that have "tdHeader" class (most specific)
  let headerRow: HTMLTableRowElement | null = null;
  let headers: NodeListOf<Element> | null = null;
  
  // Find the row with the MOST tdHeader cells that also have content (not summary/empty rows)
  let maxHeaderCount = 0;
  
  for (let rowIdx = 0; rowIdx < directRows.length; rowIdx++) {
    const row = directRows[rowIdx];
    const rowHeaders = row.querySelectorAll('th.tdHeader, td.tdHeader');
    
    if (rowHeaders.length > maxHeaderCount) {
      // Check if this row has actual header content (not empty or just "Avg.")
      const hasContent = Array.from(rowHeaders).some(h => {
        const text = (h.textContent || '').trim();
        return text.length > 0 && text !== 'Avg.' && text !== 'Avg' && !text.match(/^&nbsp;$/i);
      });
      
      if (hasContent) {
        maxHeaderCount = rowHeaders.length;
        headers = rowHeaders;
        headerRow = row;
      }
    }
  }
  
  if (headers && headers.length > 0 && maxHeaderCount > 2) {
    // Found headers with tdHeader class
  } else if (!headers || headers.length === 0) {
    // Fallback: Look for thead th elements
    const theadHeaders = table.querySelectorAll('thead th');
    if (theadHeaders.length > 0) {
      headers = theadHeaders;
      headerRow = table.querySelector('thead tr') as HTMLTableRowElement;
    } else {
      // Last resort: Look for the first tr that contains mostly th elements
      for (const row of directRows) {
        const cells = Array.from(row.children) as HTMLElement[];
        const thCount = cells.filter(c => c.tagName === 'TH').length;
        const tdCount = cells.filter(c => c.tagName === 'TD').length;
        
        // If this row has more th than td, it's likely a header row
        if (thCount > 0 && thCount >= tdCount) {
          headers = row.querySelectorAll('th, td');
          headerRow = row;
          break;
        }
      }
    }
  }

  if (!headers || headers.length === 0 || !headerRow) {
    return;
  }

  // Check if this table actually has rows to sort
  const rows = getTableRows(table);
  if (rows.length === 0) {
    return;
  }

  // Only add click handlers to the headers we actually found
  headers.forEach((header) => {
    const headerElement = header as HTMLElement;
    
    // Find the actual cell index in the row (not just index in headers array)
    const row = headerElement.closest('tr');
    let cellIndex = -1;
    if (row) {
      const cells = Array.from(row.cells);
      cellIndex = cells.indexOf(headerElement as HTMLTableCellElement);
    }
    
    if (cellIndex === -1) {
      return;
    }
    
    // Add cursor pointer to indicate sortability
    headerElement.style.cursor = 'pointer';
    headerElement.style.userSelect = 'none';

    // Add data attribute for sorting
    headerElement.dataset.sortIndex = cellIndex.toString();

    // Add click handler
    headerElement.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleHeaderClick(table, cellIndex);
    });
  });

  // Initialize sort state
  sortStates.set(table, {
    columnIndex: -1,
    direction: 'asc',
  });
}

/**
 * Handle header click for sorting
 */
function handleHeaderClick(
  table: HTMLTableElement,
  columnIndex: number
): void {
  const state = sortStates.get(table) || {
    columnIndex: -1,
    direction: 'asc',
  };

  // Toggle direction if clicking same column, otherwise reset to ascending
  if (state.columnIndex === columnIndex) {
    state.direction = state.direction === 'asc' ? 'desc' : 'asc';
  } else {
    state.columnIndex = columnIndex;
    state.direction = 'asc';
  }

  sortStates.set(table, state);
  sortTable(table, columnIndex, state.direction);
  updateSortIndicators(table, columnIndex, state.direction);
}

/**
 * Check if a row is a separator row (contains only an hr element)
 */
function isSeparatorRow(row: HTMLTableRowElement): boolean {
  // Check for rows that contain only an hr element
  // The row should have exactly 1 cell with colspan that contains an hr
  if (row.cells.length === 1) {
    const cell = row.cells[0];
    // Check if the cell contains an hr and almost no text
    const hasHr = cell.querySelector('hr') !== null;
    const textContent = cell.textContent?.trim() || '';
    
    if (hasHr && textContent === '') {
      return true;
    }
  }
  return false;
}

/**
 * Fill empty player name cells from previous row
 * (handles players who changed teams mid-season)
 */
function fillEmptyNameCells(rows: HTMLTableRowElement[]): void {
  let lastPlayerName = '';
  
  rows.forEach(row => {
    const firstCell = row.cells[0];
    if (!firstCell) return;
    
    const cellText = firstCell.textContent?.trim() || '';
    
    if (cellText === '' && lastPlayerName !== '') {
      // Empty name cell - fill it with the last player name
      firstCell.textContent = lastPlayerName;
    } else if (cellText !== '') {
      // Update the last player name
      lastPlayerName = cellText;
    }
  });
}

/**
 * Check if a row is a summary/trailing row (average age, height, weight, etc.)
 */
function isSummaryRow(row: HTMLTableRowElement): boolean {
  // Check for rows that don't have header classes - these are data rows
  const hasHeaderClass = row.querySelector('.tdHeader, .tdTitle') !== null;
  if (hasHeaderClass) {
    return false; // Header rows are handled separately
  }

  // Summary rows have empty cells[0,1] but a numeric value in cell[2]
  // This distinguishes them from orphan rows which have empty cells[0,1,2]
  if (row.cells.length >= 3) {
    const cell0 = row.cells[0].textContent?.trim() || '';
    const cell1 = row.cells[1].textContent?.trim() || '';
    const cell2 = row.cells[2].textContent?.trim() || '';
    
    // If cells 0 and 1 are empty AND cell 2 has a numeric value, it's a summary row
    if (cell0 === '' && cell1 === '' && cell2 !== '' && /^\d+[\.,]?\d*$/.test(cell2)) {
      return true;
    }
  }

  return false;
}

/**
 * Check if a row is an orphan/team total row (belongs to previous player)
 */
function isOrphanRow(row: HTMLTableRowElement): boolean {
  // Orphan rows have empty cells in columns 0, 1, and 2 (Rk, No, Name)
  if (row.cells.length >= 3) {
    const cell0 = row.cells[0].textContent?.trim() || '';
    const cell1 = row.cells[1].textContent?.trim() || '';
    const cell2 = row.cells[2].textContent?.trim() || '';
    
    // If first 3 cells are empty, this row belongs to the previous player
    return cell0 === '' && cell1 === '' && cell2 === '';
  }
  return false;
}

/**
 * Group data rows with their orphan rows (team totals)
 */
function groupRowsWithOrphans(dataRows: HTMLTableRowElement[]): Array<{ main: HTMLTableRowElement; orphans: HTMLTableRowElement[] }> {
  const groups: Array<{ main: HTMLTableRowElement; orphans: HTMLTableRowElement[] }> = [];
  let currentOrphans: HTMLTableRowElement[] = [];
  
  dataRows.forEach(row => {
    if (isOrphanRow(row)) {
      // This row belongs to the previous main row
      currentOrphans.push(row);
    } else {
      // This is a main player row
      if (groups.length > 0) {
        // Attach collected orphans to previous group
        groups[groups.length - 1].orphans = currentOrphans;
      }
      groups.push({ main: row, orphans: [] });
      currentOrphans = [];
    }
  });
  
  // Attach any remaining orphans to the last group
  if (groups.length > 0 && currentOrphans.length > 0) {
    groups[groups.length - 1].orphans = currentOrphans;
  }
  
  return groups;
}

/**
 * Sort table by column
 */
function sortTable(
  table: HTMLTableElement,
  columnIndex: number,
  direction: 'asc' | 'desc'
): void {
  // Find the tbody that belongs to THIS specific table (not nested tables)
  const tbody = table.querySelector(':scope > tbody') as HTMLTableSectionElement;
  if (!tbody) {
    return;
  }

  // Get all rows from this specific tbody only
  const allRows = Array.from(tbody.querySelectorAll(':scope > tr')) as HTMLTableRowElement[];
  
  // Separate header, data, summary, and static rows
  // Key: Header rows that appear BEFORE data rows stay at top
  //      Header rows that appear AFTER data rows stay at bottom
  //      Separator rows stay in their original position
  const headerRows: HTMLTableRowElement[] = [];
  const dataRows: HTMLTableRowElement[] = [];
  const trailingRows: HTMLTableRowElement[] = [];
  const separatorRows: HTMLTableRowElement[] = [];
  
  let hasSeenDataRow = false;
  
  allRows.forEach(row => {
    // Check for separator rows first - these never get sorted
    if (isSeparatorRow(row)) {
      separatorRows.push(row);
      // Continue processing - don't return, as there may be more data rows after
    } else {
      const hasHeaderClass = row.querySelector('.tdHeader, .tdTitle') !== null;
      const hasSubtitleClass = row.querySelector('.tdSubTitle') !== null;
      
      if (hasSubtitleClass) {
        // Subtitle rows always stay at top
        headerRows.push(row);
      } else if (hasHeaderClass && !hasSeenDataRow) {
        // Header rows before any data rows stay at top
        headerRows.push(row);
      } else if (hasHeaderClass && hasSeenDataRow) {
        // Header rows that appear after data rows stay at bottom (with trailing rows)
        trailingRows.push(row);
      } else if (isSummaryRow(row)) {
        // Summary rows (averages) stay at bottom
        trailingRows.push(row);
      } else {
        // All other rows are data rows (including orphan rows)
        dataRows.push(row);
        hasSeenDataRow = true;
      }
    }
  });
  
  if (dataRows.length === 0) {
    return;
  }

  // Group rows with their orphans (team total rows)
  const rowGroups = groupRowsWithOrphans(dataRows);
  
  // Only fill empty names if we don't have orphan rows (don't fill if using grouping)
  const hasOrphans = rowGroups.some(g => g.orphans.length > 0);
  if (!hasOrphans) {
    fillEmptyNameCells(dataRows);
  }

  // Create array of groups with their original order
  const groupsWithData = rowGroups.map((group) => {
    const cell = group.main.cells[columnIndex];
    const sortValue = cell ? getCellSortValue(cell) : '';
    return { group, sortValue };
  });

  // Sort the groups by their main row
  groupsWithData.sort((a, b) => {
    const aVal = a.sortValue;
    const bVal = b.sortValue;

    // Try numeric comparison
    const aNum = parseFloat(aVal);
    const bNum = parseFloat(bVal);

    if (!isNaN(aNum) && !isNaN(bNum)) {
      // Both are numbers - compare numerically
      return direction === 'asc' ? aNum - bNum : bNum - aNum;
    }

    // Fall back to string comparison
    const comparison = aVal.localeCompare(bVal, 'sv-SE', {
      numeric: true,
      sensitivity: 'base',
    });

    return direction === 'asc' ? comparison : -comparison;
  });

  // Remove all data rows from DOM temporarily
  dataRows.forEach(row => row.remove());
  
  // Remove separator rows from DOM permanently
  separatorRows.forEach(row => {
    row.remove();
  });

  // Re-insert sorted row groups back into the SAME tbody
  groupsWithData.forEach(({ group }) => {
    tbody.appendChild(group.main);
    // Re-insert orphan rows right after their main row
    group.orphans.forEach(orphanRow => {
      tbody.appendChild(orphanRow);
    });
  });

  // Re-insert trailing rows at the end (after all data rows)
  trailingRows.forEach(row => {
    tbody.appendChild(row);
  });
}

/**
 * Update visual indicators for current sort state
 */
function updateSortIndicators(
  table: HTMLTableElement,
  columnIndex: number,
  direction: 'asc' | 'desc'
): void {
  // Try to find headers - use same logic as addSortingToTable
  let headers = table.querySelectorAll('thead th');
  
  // If no thead, try to find headers in the first row
  if (headers.length === 0) {
    const firstRow = table.querySelector('tr');
    if (firstRow) {
      headers = firstRow.querySelectorAll('th, td');
    }
  }

  headers.forEach((header, index) => {
    const el = header as HTMLElement;

    // Remove all sort classes
    el.classList.remove('sweh-sort-asc', 'sweh-sort-desc');

    // Remove old indicator if it exists
    const oldIndicator = el.querySelector('.sweh-sort-indicator');
    if (oldIndicator) {
      oldIndicator.remove();
    }

    // Add new indicator to current sort column
    if (index === columnIndex) {
      el.classList.add(direction === 'asc' ? 'sweh-sort-asc' : 'sweh-sort-desc');
      el.setAttribute('aria-sort', direction === 'asc' ? 'ascending' : 'descending');
    } else {
      el.setAttribute('aria-sort', 'none');
    }
  });
}

/**
 * Reinitialize sorting when new tables are added dynamically
 */
export function observeNewTables(): void {
  const observer = new MutationObserver(() => {
    const tables = getTables();
    tables.forEach((table) => {
      // Only initialize if not already initialized
      if (!sortStates.has(table)) {
        // Skip schedule tables
        if (isScheduleTable(table)) {
          return;
        }
        addSortingToTable(table);
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
