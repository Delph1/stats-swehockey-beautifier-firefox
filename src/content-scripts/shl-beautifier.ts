/**
 * SHL.se specific beautifications
 * Converts the topone-container div into a proper table row
 */

let mutationObserver: MutationObserver | null = null;
let observerTimeout: NodeJS.Timeout | null = null;

export function initSHLBeautifications(): void {
  // Only run on shl.se
  if (!window.location.hostname.includes('shl.se')) {
    return;
  }

  // Convert topone-containers to table rows
  convertPlayerTopOneContainerToTableRow();
  convertTeamTopOneContainerToTableRow();
  
  // Remove annoying buttons from player names
  removePlayerNameButtons();
  
  // Also observe for dynamically added content
  observeForNewToponeContainers();
}

function convertPlayerTopOneContainerToTableRow(): void {
  // Find all topone-containers and process each one
  const toponeContainers = document.querySelectorAll('.topone-container:not([data-shl-player-converted])');
  
  if (toponeContainers.length === 0) {
    return;
  }

  toponeContainers.forEach((toponeContainer, index) => {
    try {
      // Check if this is a player container (has .player-name)
      if (!toponeContainer.querySelector('.player-name')) {
        return;
      }

      // Mark as being processed
      (toponeContainer as HTMLElement).setAttribute('data-shl-player-converted', 'true');
      
      // Find the parent div that contains both topone-container and table
      let parentDiv = toponeContainer.parentElement;
      let table: HTMLTableElement | null = null;

      // Look for table in parent or siblings
      if (parentDiv) {
        table = parentDiv.querySelector('table');
        if (!table && parentDiv.nextElementSibling) {
          table = (parentDiv.nextElementSibling as HTMLElement).querySelector('table');
        }
      }

      if (!table) {
        return;
      }

      // Extract data from topone-container
      const playerNameEl = toponeContainer.querySelector('.player-name');
      const playerName = playerNameEl?.textContent?.trim() || '';

      const statEl = toponeContainer.querySelector('.stat');
      const statValue = statEl?.textContent?.trim() || '0';

      // Find the list-label div by searching up the DOM tree from the table
      let listLabel = '';
      let searchElement: Element | null = table;
      while (searchElement && !listLabel) {
        const labelDiv = searchElement.querySelector('.list-label');
        if (labelDiv) {
          listLabel = labelDiv.textContent?.trim() || '';
          break;
        }
        searchElement = searchElement.parentElement;
      }

      const teamLogoLink = toponeContainer.querySelector('.player-team') as HTMLAnchorElement;
      const teamLogoImg = teamLogoLink?.querySelector('img') as HTMLImageElement;
      const teamLogoSrc = teamLogoImg?.src || '';
      const teamLogoAlt = teamLogoImg?.alt || 'Team logo';
      const teamLogoHref = teamLogoLink?.href || '';

      const rankText = toponeContainer.querySelector('.rank-one')?.textContent?.trim() || '1.';

      if (!playerName || !teamLogoSrc) {
        return;
      }

      // Extract team name from team code in URL
      const teamMatch = teamLogoHref.match(/\/team\/[^\/]+\/([^\/]+)/);
      const teamName = teamMatch ? decodeTeamCode(teamMatch[1]) : 'Team';

      injectTableRow(table, rankText, playerName, teamLogoHref, teamLogoSrc, teamLogoAlt, statValue, teamName, listLabel);
      (toponeContainer as HTMLElement).style.display = 'none';
      
      // Format all stat values in the table if this is a target column
      formatTableStatValues(table, listLabel);
    } catch (error) {
      // Silently handle errors
    }
  });
}

/**
 * Format all stat values in a table if it's a target column
 */
function formatTableStatValues(table: HTMLTableElement, listLabel: string): void {
  // Only format if this is a target column
  const shouldFormat = listLabel.includes('Räddningsprocent') || 
                       listLabel.includes('Powerplay') || 
                       listLabel.includes('Boxplay');
  
  if (!shouldFormat) {
    return;
  }

  // Find all stat-value divs in the table
  const statValueDivs = table.querySelectorAll('.stat-value');
  statValueDivs.forEach((div) => {
    const text = div.textContent?.trim() || '';
    
    // Only format if not already formatted (doesn't already end with %)
    if (text && !text.endsWith('%')) {
      // Replace . with , and add %
      const formatted = text.replace('.', ',') + '%';
      div.textContent = formatted;
    }
  });
}

/**
 * Remove annoying dropdown buttons from player names
 * Keep the text, but replace button with plain text span
 */
function removePlayerNameButtons(): void {
  // Find all buttons with class "ml-2 flex" that contain game-stats-type span
  const buttons = document.querySelectorAll('button.ml-2.flex');
  buttons.forEach((button) => {
    const gameStatsSpan = button.querySelector('.game-stats-type');
    if (gameStatsSpan) {
      // Extract the player name text
      const playerName = gameStatsSpan.textContent || '';
      
      // Create a plain span to replace the button
      const span = document.createElement('span');
      span.textContent = playerName;
      
      // Replace button with span
      button.replaceWith(span);
    }
  });
}

/**
 * Decode team codes to team names
 * Maps SHL team codes to proper names
 */
function decodeTeamCode(code: string): string {
  const teamMap: Record<string, string> = {
    // SHL teams - using team code from URL
    'bif1_bif': 'Brynäs IF',
    'dif1_dif': 'Djurgårdens IF',
    'fhc1_fhc': 'Frölunda HC',
    'hv711_hv71': 'HV71',
    'lif1_lif': 'Leksands IF',
    'lhc1_lhc': 'Linköping HC',
    'lhf1_lhf': 'Luleå HF',
    'mif1_mif': 'Malmö Redhawks',
    'fbk1_fbk': 'Färjestad BK',
    'rbk1_rbk': 'Rögle BK',
    'saik1_saik': 'Skellefteå AIK',
    'tik1_tik': 'Timrå IK',
    'vlh1_vlh': 'Växjö Lakers',
    'ohk1_ohk': 'Örebro HK',
  };

  return teamMap[code] || code;
}

function injectTableRow(
  table: HTMLTableElement,
  rankText: string,
  playerName: string,
  teamLogoHref: string,
  teamLogoSrc: string,
  teamLogoAlt: string,
  statValue: string,
  teamName: string,
  listLabel: string = ''
): void {
  // Create table row with proper structure
  const tr = document.createElement('tr');
  tr.setAttribute('data-v-9a8ce132', '');
  tr.className = 'text-left';

  // Create the cell
  const td = document.createElement('td');
  td.setAttribute('data-v-9a8ce132', '');
  td.className = 'team-player';

  // Rank div
  const rankDiv = document.createElement('div');
  rankDiv.setAttribute('data-v-9a8ce132', '');
  rankDiv.className = 'rank';
  rankDiv.textContent = rankText;

  // Container div
  const containerDiv = document.createElement('div');
  containerDiv.setAttribute('data-v-9a8ce132', '');
  containerDiv.className = 'team-player-container';

  // Team logo link
  const logoLink = document.createElement('a');
  logoLink.setAttribute('data-v-9a8ce132', '');
  logoLink.className = 'mr-5';
  logoLink.href = teamLogoHref;

  const img = document.createElement('img');
  img.setAttribute('data-v-9a8ce132', '');
  img.src = teamLogoSrc;
  img.alt = teamLogoAlt;
  img.width = 30;
  img.height = 32;
  logoLink.appendChild(img);

  // Text container
  const textDiv = document.createElement('div');
  textDiv.setAttribute('data-v-9a8ce132', '');
  textDiv.className = 'text-left profile flex-auto';

  // Player name link
  const nameLink = document.createElement('a');
  nameLink.setAttribute('data-v-9a8ce132', '');
  nameLink.className = 'name cursor-pointer';
  nameLink.textContent = playerName;

  // Team name link
  const teamNameLink = document.createElement('a');
  teamNameLink.setAttribute('data-v-9a8ce132', '');
  teamNameLink.className = 'player-team-name';
  teamNameLink.href = teamLogoHref;
  teamNameLink.textContent = teamName;

  textDiv.appendChild(nameLink);
  textDiv.appendChild(teamNameLink);

  containerDiv.appendChild(logoLink);
  containerDiv.appendChild(textDiv);

  // Stat value div
  const statDiv = document.createElement('div');
  statDiv.setAttribute('data-v-9a8ce132', '');
  statDiv.className = 'stat-value';
  statDiv.textContent = statValue;

  td.appendChild(rankDiv);
  td.appendChild(containerDiv);
  td.appendChild(statDiv);

  tr.appendChild(td);

  // Insert as first row in tbody
  const tbody = table.querySelector('tbody');
  if (tbody) {
    const firstRow = tbody.querySelector('tr');
    if (firstRow) {
      tbody.insertBefore(tr, firstRow);
    } else {
      tbody.appendChild(tr);
    }
  } else {
    // If no tbody, insert directly into table
    const firstRow = table.querySelector('tr');
    if (firstRow) {
      table.insertBefore(tr, firstRow);
    } else {
      table.appendChild(tr);
    }
  }
}

function convertTeamTopOneContainerToTableRow(): void {
  // Find all topone-containers in team stats (these have .team-name not .player-name)
  const toponeContainers = document.querySelectorAll('.topone-container:not([data-shl-team-converted])');
  
  toponeContainers.forEach((toponeContainer, index) => {
    try {
      // Check if this is a team stats container (has .team-name, not .player-name)
      const teamNameEl = toponeContainer.querySelector('.team-name');
      const playerNameEl = toponeContainer.querySelector('.player-name');
      
      if (!teamNameEl || playerNameEl) {
        // Not a team stats container, skip
        return;
      }
      
      // Mark as being processed
      (toponeContainer as HTMLElement).setAttribute('data-shl-team-converted', 'true');

      // Find the parent div that contains both topone-container and table
      let parentDiv = toponeContainer.parentElement;
      let table: HTMLTableElement | null = null;

      // Look for table in parent or siblings
      if (parentDiv) {
        table = parentDiv.querySelector('table');
        if (!table && parentDiv.nextElementSibling) {
          table = (parentDiv.nextElementSibling as HTMLElement).querySelector('table');
        }
      }

      if (!table) {
        return;
      }

      // Find the list-label div by searching up the DOM tree from the table
      let listLabel = '';
      let searchElement: Element | null = table;
      while (searchElement && !listLabel) {
        const labelDiv = searchElement.querySelector('.list-label');
        if (labelDiv) {
          listLabel = labelDiv.textContent?.trim() || '';
          break;
        }
        searchElement = searchElement.parentElement;
      }

      // Extract data from topone-container
      const teamName = teamNameEl?.textContent?.trim() || '';
      const teamLink = teamNameEl as HTMLAnchorElement;
      const teamHref = teamLink?.href || '';

      const statEl = toponeContainer.querySelector('.stat');
      const statValue = statEl?.textContent?.trim() || '0';

      const rankEl = toponeContainer.querySelector('.rank-one');
      const rankText = rankEl?.textContent?.trim() || '1.';

      const logoImg = toponeContainer.querySelector('.img-container img') as HTMLImageElement;
      const logoSrc = logoImg?.src || '';
      const logoAlt = logoImg?.alt || 'Team logo';

      if (!teamName || !logoSrc) {
        return;
      }

      injectTeamTableRow(table, rankText, teamName, teamHref, logoSrc, logoAlt, statValue, listLabel);
      (toponeContainer as HTMLElement).style.display = 'none';
      
      // Format all stat values in the table if this is a target column
      formatTableStatValues(table, listLabel);
    } catch (error) {
      // Silently handle errors
    }
  });
}

function injectTeamTableRow(
  table: HTMLTableElement,
  rankText: string,
  teamName: string,
  teamHref: string,
  logoSrc: string,
  logoAlt: string,
  statValue: string,
  listLabel: string = ''
): void {
  // Create table row with proper structure matching existing team stat rows
  const tr = document.createElement('tr');
  tr.setAttribute('data-v-9a8ce132', '');
  tr.className = 'text-left';

  // Create the cell
  const td = document.createElement('td');
  td.setAttribute('data-v-9a8ce132', '');
  td.className = 'team-player';

  // Rank div
  const rankDiv = document.createElement('div');
  rankDiv.setAttribute('data-v-9a8ce132', '');
  rankDiv.className = 'rank';
  rankDiv.textContent = rankText;

  // Container div
  const containerDiv = document.createElement('div');
  containerDiv.setAttribute('data-v-9a8ce132', '');
  containerDiv.className = 'team-player-container';

  // Team link with complex structure
  const teamLink = document.createElement('a');
  teamLink.setAttribute('data-v-9a8ce132', '');
  teamLink.className = 'py-4';
  teamLink.href = teamHref;

  // Team name icon container
  const teamNameIcon = document.createElement('div');
  teamNameIcon.setAttribute('data-v-1462caf2', '');
  teamNameIcon.className = 'team-name-icon';

  // Logo container
  const logoContainer = document.createElement('div');
  logoContainer.setAttribute('data-v-1462caf2', '');
  logoContainer.className = 'team-logo-container inline-flex mr-2 md:mr-8 lg:mr-4';
  logoContainer.style.width = '30px';

  const logoWrapperDiv = document.createElement('div');
  logoWrapperDiv.setAttribute('data-v-1462caf2', '');

  const img = document.createElement('img');
  img.setAttribute('data-v-1462caf2', '');
  img.src = logoSrc;
  img.className = 'team-logo icon-small';
  img.alt = logoAlt;

  logoWrapperDiv.appendChild(img);
  logoContainer.appendChild(logoWrapperDiv);

  // Heading container
  const headingDiv = document.createElement('div');
  headingDiv.setAttribute('data-v-412a4079', '');
  headingDiv.setAttribute('data-v-1462caf2', '');
  headingDiv.className = 'sy-heading';

  const teamNameP = document.createElement('p');
  teamNameP.setAttribute('data-v-412a4079', '');
  teamNameP.className = 'fontBold fontSubHeader heading-label-center generic-heading-6';
  teamNameP.textContent = teamName;

  headingDiv.appendChild(teamNameP);

  teamNameIcon.appendChild(logoContainer);
  teamNameIcon.appendChild(headingDiv);
  teamLink.appendChild(teamNameIcon);

  containerDiv.appendChild(teamLink);

  // Stat value div
  const statDiv = document.createElement('div');
  statDiv.setAttribute('data-v-9a8ce132', '');
  statDiv.className = 'stat-value';
  statDiv.textContent = statValue;

  td.appendChild(rankDiv);
  td.appendChild(containerDiv);
  td.appendChild(statDiv);

  tr.appendChild(td);

  // Insert as first row in tbody
  const tbody = table.querySelector('tbody');
  if (tbody) {
    const firstRow = tbody.querySelector('tr');
    if (firstRow) {
      tbody.insertBefore(tr, firstRow);
    } else {
      tbody.appendChild(tr);
    }
  } else {
    // If no tbody, insert directly into table
    const firstRow = table.querySelector('tr');
    if (firstRow) {
      table.insertBefore(tr, firstRow);
    } else {
      table.appendChild(tr);
    }
  }
}

/**
 * Observe for dynamically added topone-containers
 */
function observeForNewToponeContainers(): void {
  mutationObserver = new MutationObserver(() => {
    // Clear any pending timeout
    if (observerTimeout) {
      clearTimeout(observerTimeout);
    }
    
    // Debounce the conversion to prevent rapid re-triggering
    observerTimeout = setTimeout(() => {
      // Disconnect observer during processing to prevent infinite loops
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
      
      convertPlayerTopOneContainerToTableRow();
      convertTeamTopOneContainerToTableRow();
      
      // Remove player name buttons from dynamically loaded content
      removePlayerNameButtons();
      
      // Reconnect observer
      if (mutationObserver) {
        mutationObserver.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }
    }, 500); // 500ms debounce to avoid rapid re-triggering
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
