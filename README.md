# Hockey Stats Beautifier - Firefox Extension

A modern, feature-rich Firefox extension that enhances the experience of Swedish hockey statistics sites ([stats.swehockey.se](https://stats.swehockey.se) and [shl.se](https://www.shl.se)) with a beautiful redesign, dark mode support, sortable tables, and favorite league management.

## Features

✨ **Modern Redesign**
- Clean, professional styling with plain, optimized colors
- Improved typography and spacing
- Better visual hierarchy
- Responsive design

🌙 **Dark Mode**
- Easy-on-the-eyes dark theme
- Automatic theme persistence across sessions
- Smooth theme switching
- Works on stats.swehockey.se and shl.se

📊 **Sortable Tables**
- Click table headers to sort columns
- Toggle between ascending/descending order
- Smart sorting (numeric and alphabetic)
- Visual sort indicators
- Works on stats.swehockey.se

⭐ **Favorite Leagues**
- Mark your favorite leagues for quick access
- Organized popup with favorites list
- Support for up to 15 favorites
- Categorized by league type (Men's, Women's, University, Cups, Tournaments, International, Regional)
- Visual indicators on favorited leagues
- 121+ Swedish hockey leagues to choose from

🏒 **Multi-Site Support**
- **stats.swehockey.se** - Complete stats site with sortable tables and favorites
- **shl.se** - SHL game statistics with enhanced player/team tables

📈 **SHL.se Enhancements**
- Converts player/team topone-containers into clean, sortable tables
- Automatic formatting of stat columns:
  - Räddningsprocent (Save percentage with %)
  - Powerplay (with %)
  - Boxplay (with %)
- Removes unnecessary button elements from player names for cleaner appearance
- Dynamic content support for real-time updates

⚙️ **Individual Site Control**
- Enable/disable beautifications per site via extension settings
- Real-time activation (immediate effect on enable)
- Automatic page reload on disable for clean restoration
- Easy toggle buttons in the Settings tab

## Regional Leagues

Regional leagues are now organized into four geographic regions:

- **Region Syd** (24 leagues) - Men's, Women's, and District leagues
- **Region Väst** (22 leagues) - Men's, Women's, and District leagues
- **Region Öst** (24 leagues) - Men's, Women's, and District leagues
- **Region Norr** (22 leagues) - Men's, Youth, Women's, and District leagues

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
├── content-scripts/        # Scripts injected into pages
│   ├── injector.ts        # Main injection and initialization
│   ├── table-sorter.ts    # Table sorting functionality
│   └── shl-beautifier.ts  # SHL.se specific beautifications
├── styles/                 # CSS stylesheets
│   ├── injected.css       # Base styles
│   ├── light-theme.css    # Light mode theme
│   └── dark-theme.css     # Dark mode theme
├── popup/                  # Extension popup UI
│   ├── popup.html         # Popup interface (with Favorites and Settings tabs)
│   ├── popup.ts           # Popup logic
│   └── popup.css          # Popup styling
└── utils/                  # Utility modules
    ├── storage.ts         # Browser storage API wrapper
    └── dom.ts             # DOM manipulation helpers
```

## Usage

### Enabling Dark Mode

1. Click the extension icon in Firefox toolbar
2. Click the theme toggle button (☀️ / 🌙)
3. Dark mode is automatically saved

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

## Development

### Technology Stack

- **Language**: TypeScript
- **Module System**: ES Modules
- **Bundler**: Webpack 5
- **Storage**: Firefox Storage API
- **CSS**: Plain CSS with CSS Variables

### Scripts

- `npm run build` - Build for production
- `npm run dev` - Build in watch mode for development
- `npm run type-check` - Run TypeScript compiler check

### Building for Distribution

To create a distributable ZIP file:

```bash
npm run build
cd dist
zip -r ../hockey-stats-beautifier.zip *
```

## Configuration

Theme and favorites are automatically saved to Firefox's `browser.storage.local`, persisting across browser sessions.

## Browser Support

- Firefox 88+ (supports Manifest V3 and Storage API)

## Known Limitations

- Currently optimized for desktop view
- Mobile responsiveness could be enhanced
- Very large tables (1000+ rows) may have slight performance impact
- Disabling beautifications on shl.se requires a page reload

## Future Enhancements

- [ ] Custom color schemes
- [ ] Column hiding/reordering
- [ ] Data export functionality
- [ ] League statistics caching
- [ ] Keyboard shortcuts
- [ ] Sync favorites across devices
- [ ] Performance optimizations for very large datasets
- [ ] Support for additional hockey statistics sites

## License

See [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have feature requests, please open an issue on the repository.

---

Made with ❤️ for stats nerds
