const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {
    'content-script': './src/content-scripts/injector.ts',
    'theme-loader': './src/content-scripts/theme-loader.ts',
    'popup/popup': './src/popup/popup.ts',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: [/node_modules/, /popup-old\.ts/],
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'manifest.json', to: 'manifest.json' },
        { from: 'src/popup/popup.html', to: 'popup/popup.html' },
        { from: 'src/popup/popup.css', to: 'popup/popup.css' },
        { from: 'src/styles/injected.css', to: 'styles/injected.css' },
        { from: 'src/styles/swehockey-light-theme.css', to: 'styles/swehockey-light-theme.css' },
        { from: 'src/styles/swehockey-dark-theme.css', to: 'styles/swehockey-dark-theme.css' },
        { from: 'src/styles/shl-light-theme.css', to: 'styles/shl-light-theme.css' },
        { from: 'src/styles/shl-dark-theme.css', to: 'styles/shl-dark-theme.css' },
        { from: 'public/icons', to: 'icons', noErrorOnMissing: true },
      ],
    }),
  ],
};
