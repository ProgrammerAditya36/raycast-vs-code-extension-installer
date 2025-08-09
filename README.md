# VS Code Extension Installer for Raycast

A powerful Raycast extension that automatically downloads and installs VS Code extensions directly from marketplace URLs. Perfect for quickly installing extensions without manually downloading VSIX files or copying extension IDs.

![Extension Icon](assets/extension-icon.png)

## ✨ Features

- **🚀 One-Click Installation**: Directly install VS Code extensions with a single action
- **🔗 URL-Based**: Simply paste the marketplace URL and specify the version
- **🎯 Smart Detection**: Automatically extracts publisher and extension name from URLs
- **💻 Multi-Editor Support**: Works with both VS Code (`code`) and Cursor (`cursor`) commands
- **📊 Real-Time Progress**: Visual feedback during download and installation
- **🛡️ Error Handling**: Comprehensive error handling with helpful messages
- **🧹 Auto-Cleanup**: Automatically removes downloaded files after installation
- **⌨️ Keyboard Shortcuts**: Quick access with customizable shortcuts

## 🚀 Usage

### Primary Workflow (Direct Installation)

1. **Launch the Extension**: Open Raycast and search for "Install VS Code Extension"
2. **Enter Details**:
   - **Marketplace URL**: Paste the VS Code marketplace URL (e.g., `https://marketplace.visualstudio.com/items?itemName=ms-python.python`)
   - **Version**: Specify the exact version (e.g., `2024.0.1`)
3. **Install**: Press `Enter` or click "Install Extension" - the extension will be automatically downloaded and installed!

### Alternative Actions

- **Generate Info Only** (`Cmd+G`): Extract extension information without installing
- **Open Download Link** (`Cmd+O`): Open the VSIX download URL in browser
- **Show Manual Command** (`Cmd+M`): Display the manual installation command

## 📋 Requirements

- **Raycast**: Latest version recommended
- **VS Code or Cursor**: Must be installed and accessible via command line
- **Command Line Access**: Ensure `code` or `cursor` commands are available in PATH

### Setting up VS Code/Cursor CLI

**For VS Code:**
1. Open VS Code
2. Press `Cmd+Shift+P` (macOS) or `Ctrl+Shift+P` (Windows/Linux)
3. Type "Shell Command: Install 'code' command in PATH"
4. Select and execute the command

**For Cursor:**
1. Open Cursor
2. Press `Cmd+Shift+P` (macOS) or `Ctrl+Shift+P` (Windows/Linux)
3. Type "Shell Command: Install 'cursor' command in PATH"
4. Select and execute the command

## 🛠️ Installation

### From Raycast Store (Recommended)
*Coming soon - submit to Raycast Store*

### Manual Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/vs-code-extensions-install-cursor.git
   cd vs-code-extensions-install-cursor
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Build the extension**:
   ```bash
   npm run build
   # or
   pnpm build
   ```

4. **Import into Raycast**:
   - Open Raycast Preferences
   - Go to Extensions tab
   - Click "Add Extension" and select the built extension

## 🔧 Development

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/vs-code-extensions-install-cursor.git
cd vs-code-extensions-install-cursor

# Install dependencies
pnpm install

# Start development mode
pnpm dev
```

### Available Scripts

```bash
pnpm dev          # Start development mode with hot reload
pnpm build        # Build the extension for production
pnpm lint         # Run ESLint
pnpm fix-lint     # Fix linting issues automatically
pnpm publish      # Publish to Raycast Store
```

### Project Structure

```
├── src/
│   ├── index.tsx                    # Main extension component
│   └── vs-code-extension-install.ts # Utility functions (future use)
├── assets/
│   └── extension-icon.png          # Extension icon
├── package.json                    # Extension manifest and dependencies
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## 🎯 How It Works

1. **URL Parsing**: Extracts the `itemName` parameter from VS Code marketplace URLs
2. **Info Extraction**: Splits the itemName into publisher and extension name
3. **VSIX URL Generation**: Constructs the direct download URL using the VS Code marketplace API
4. **Download**: Fetches the VSIX file to a temporary directory
5. **Installation**: Executes the appropriate CLI command (`code --install-extension` or `cursor --install-extension`)
6. **Cleanup**: Removes the temporary VSIX file

## 🔗 Supported URL Formats

The extension supports standard VS Code marketplace URLs:

```
https://marketplace.visualstudio.com/items?itemName=PUBLISHER.EXTENSION-NAME
```

**Examples:**
- `https://marketplace.visualstudio.com/items?itemName=ms-python.python`
- `https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss`
- `https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode`

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Install Extension (Primary Action) |
| `Cmd+G` | Generate Info Only |
| `Cmd+O` | Open VSIX Download Link |
| `Cmd+M` | Show Manual Install Command |

## 🐛 Troubleshooting

### Common Issues

**"Command not found: code/cursor"**
- Ensure VS Code or Cursor CLI is installed and in PATH
- See [Requirements](#requirements) section for setup instructions

**"Failed to download VSIX file"**
- Check your internet connection
- Verify the marketplace URL is correct
- Ensure the specified version exists

**"Invalid marketplace URL"**
- URL must contain `itemName` parameter
- Use the format: `https://marketplace.visualstudio.com/items?itemName=publisher.extension`

**"Extension already installed"**
- VS Code/Cursor will typically update to the specified version
- Check the output for specific details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines

1. Follow the existing code style
2. Add appropriate error handling
3. Test your changes thoroughly
4. Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Raycast](https://raycast.com/) for the excellent platform and API
- [VS Code Marketplace](https://marketplace.visualstudio.com/) for the extension ecosystem
- The open-source community for inspiration and tools

---

**Made with ❤️ for the developer community**

*If you find this extension helpful, please consider giving it a ⭐ on GitHub!*