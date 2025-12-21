# Hockey Stats Beautifier - Firefox Extension

A modern, feature-rich Firefox extension that enhances the experience of Swedish hockey statistics sites ([stats.swehockey.se](https://stats.swehockey.se) and [shl.se](https://www.shl.se)) with a beautiful redesign, dark mode support, sortable tables, and favorite league management.

## Sites supported
- **stats.swehockey.se** - Complete stats site with sortable tables and favorites
- **shl.se** - SHL game statistics with enhanced player/team tables

## Features

### stats.swehockey.se
 **Sortable Tables**
- Click table headers to sort columns
- Toggle between ascending/descending order
- Smart sorting (numeric and alphabetic)
- Visual sort indicators

 **Favorite Leagues**
- Mark your favorite leagues for quick access
- Organized popup with favorites list
- Support for up to 15 favorites
- Categorized by league type (Men's, Women's, University, Cups, Tournaments, International, Regional)
- Visual indicators on favorited leagues
- 121+ Swedish hockey leagues to choose from

### SHL.se
 **Enhancements**
- Converts top player/team containers into clean tables
- Better formatting of stat columns:
  - Räddningsprocent (Save percentage with %)
  - Powerplay (with %)
  - Boxplay (with %)
- Removes unnecessary button elements from player names for cleaner appearance
- Dynamic content support for real-time updates

 **Individual Site Control**
- Enable/disable beautifications per site via extension settings
- Real-time activation (immediate effect on enable)

## Installation

### Build from Source

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hockey-stats-beautifier-firefox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```

4. **Load in Firefox**
   - Open Firefox
   - Go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Select the `dist/manifest.json` file

### Development Mode

For live reloading during development:

```bash
npm run dev
```

This will watch for file changes and rebuild automatically.

## Directory Structure

```
src/
├── content-scripts/       # Scripts injected into pages
│   ├── injector.ts        # Main injection and initialization
│   ├── shl-beautifier.ts  # Injection file for SHL.se
│   ├── table-sorter.ts    # Table sorting functionality for stats.swehockey.se
│   └── theme-loader.ts    # Handles the theme loading ...
├── popup/                 # Extension popup UI
│   ├── popup.css          # Popup styling
│   ├── popup.html         # Popup interface (with Favorites and Settings tabs)
│   └── popup.ts           # Popup logic
├── types/                 # Firefox stuff
│   └── browser.d.ts       # Type definitions for Firefox WebExtensions API
└── utils/                 # Utility modules
    ├── storage.ts         # Browser storage API wrapper
    └── dom.ts             # DOM manipulation helpers
```

## Usage

### Managing Favorite Leagues

1. Click the extension icon in Firefox toolbar
2. In the "Favoritligor" (Favorite Leagues) tab, click "Manage Leagues" button
3. Search for and select your favorite leagues
4. Click "Done" to save

Your favorite leagues will now appear in the popup for quick navigation.

### Controlling Site Beautifications

1. Click the extension icon in Firefox toolbar
2. Click the "Inställningar" (Settings) tab
3. Toggle individual site beautifications on/off:
   - **Swehockey Stats** - Controls table sorting on stats.swehockey.se
   - **SHL Stats** - Controls table beautification on shl.se
4. Changes take effect immediately:
   - **Enabling**: Beautifications appear instantly without page reload
   - **Disabling**: Page automatically reloads to restore original appearance

### Sorting Tables

Simply click any table header on stats.swehockey.se to sort by that column:
- **First click**: Sort ascending (↑)
- **Second click**: Sort descending (↓)
- **Click another header**: Sort by new column

## Supported Leagues

The extension supports **121+ Swedish hockey leagues** across all levels:

### National Leagues
- **Men**: SHL, HockeyAllsvenskan, Hockeyettan, Svenska Universitetshockeyligan, Swedish Cup (U20), U20 Nationell, U18 Nationell, U16 SM-slutspel, TV-pucken (Pojkar)
- **Women**: SDHL, U19 Nationell, Hockeyallsvenskan Dam, TV-pucken (Flickor)

### Tournaments
- Preseason Games (Men, HockeyEttan, U20)
- Camps
- Preseason Games (Women)

### International
- Tre Kronor (Men's National Team)
- Damkronorna (Women's National Team)
- U20, U18, U19, U17, U16 (Men)
- U18, U16 (Women)
- Tre Kronor Legends

### Regional Leagues
- **Region Syd** (24 leagues) - Men's, Women's, and District leagues
- **Region Väst** (22 leagues) - Men's, Women's, and District leagues
- **Region Öst** (24 leagues) - Men's, Women's, and District leagues
- **Region Norr** (22 leagues) - Men's, Youth, Women's, and District leagues

All leagues are fully integrated into the favorites system for quick access.

## Configuration

Theme and favorites are automatically saved to Firefox's `browser.storage.local`, persisting across browser sessions.

## Browser Support

- Firefox 88+ (supports Manifest V3 and Storage API)

## Support

If you encounter any issues or have feature requests, please open an issue on the repository.

---

Made with ❤️ for hockey stats nerds
