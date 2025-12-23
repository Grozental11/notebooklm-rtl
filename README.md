# NotebookLM RTL Support

A Chrome extension that automatically enables RTL (Right-to-Left) text direction for Hebrew and other RTL languages in Google NotebookLM.

## Features

- 🔄 **Automatic RTL Detection**: Automatically detects Hebrew text and applies RTL formatting
- 💬 **Chat Support**: Works seamlessly in NotebookLM chat conversations
- 📝 **Note Editor**: Properly formats RTL text in notes
- 📊 **Table Support**: Handles RTL text in tables and data artifacts
- ⚡ **Dynamic Content**: Uses MutationObserver to handle dynamically loaded content
- 🎯 **Smart Input Handling**: Uses `dir="auto"` for input fields to support mixed content

## Installation

### From Chrome Web Store
*Coming soon*

### Manual Installation (Developer Mode)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/yourusername/notebooklm-rtl.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** (toggle in the top right)

4. Click **Load unpacked**

5. Select the `notebooklm-rtl` folder

6. The extension is now installed! Visit [NotebookLM](https://notebooklm.google.com) to see it in action

## Usage

Simply install the extension and visit NotebookLM. The extension works automatically:

- Type Hebrew text in chats, notes, or tables
- The text direction will automatically adjust to RTL
- Input fields support bidirectional text (Hebrew mixed with English)
- No configuration needed!

## How It Works

The extension:
1. Detects Hebrew characters using Unicode ranges (`\u0590-\u05FF`)
2. Applies `dir="rtl"` to content elements containing Hebrew
3. Uses `dir="auto"` for input fields to support mixed content
4. Monitors the page for dynamically loaded content
5. Targets specific NotebookLM components (chat panels, note editors, tables)

## Browser Compatibility

- ✅ Chrome (Manifest V3)
- ✅ Edge (Chromium-based)
- ✅ Brave
- ✅ Other Chromium-based browsers

## Development

### Project Structure

```
notebooklm-rtl/
├── manifest.json       # Extension configuration
├── content.js          # Main content script
├── icons/              # Extension icons (16x16, 48x48, 128x128)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md           # This file
└── LICENSE             # MIT License
```

### Adding Features

1. Edit `content.js` to modify the RTL detection logic
2. Update `CONFIG` object to add new selectors
3. Test on NotebookLM with various Hebrew content

### Building for Production

No build process required. The extension uses vanilla JavaScript.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Gabriel Rozental**

## Support

If you encounter any issues or have suggestions, please [open an issue](https://github.com/yourusername/notebooklm-rtl/issues) on GitHub.

## Acknowledgments

- Thanks to the NotebookLM team for creating an amazing tool
- Inspired by the need for better RTL language support in modern web applications

---

**Note**: This extension is not officially affiliated with or endorsed by Google or NotebookLM.
