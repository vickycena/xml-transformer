# XML Transformer

A React application that transforms XML according to specific rules and can be packaged as a Windows executable.

## Features

- **XML Transformation**: Apply custom rules to transform XML structure
- **Modern UI**: Clean, responsive interface with gradient design
- **Copy to Clipboard**: Easy copying of transformed output
- **Windows Executable**: Can be packaged as .exe for Windows users

## Transformation Rules

1. **Extract Component Names**: Removes `<cpn-id>` structure and extracts the `<cpn>` content
2. **Convert "as" to "assembly"**: Case-insensitive replacement
3. **Convert "gp" to "group"**: Case-insensitive replacement  
4. **Lowercase Second Word**: Makes the second word in component names lowercase

## Example

**Input:**
```xml
<callpara><callout>CE</callout>
<para><cpn-id><partno>288-6148</partno><cpn>Spacer</cpn></cpn-id></para>
</callpara><callpara><callout>CF</callout>
<para><cpn-id><partno>329-3536</partno><cpn>Plate Gp</cpn></cpn-id></para>
</callpara>
```

**Output:**
```xml
<callpara><callout>CE</callout><para>Spacer</para></callpara><callpara><callout>CF</callout><para>Plate group</para></callpara>
```

## Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Running the Application
```bash
# Start React development server
npm start

# Run as Electron app in development
npm run electron-dev
```

### Building for Production

#### Web Version
```bash
npm run build
```

#### Windows Executable
```bash
# Build and create Windows installer
npm run dist
```

The Windows executable will be created in the `dist` folder.

## Project Structure

```
xml-transformer/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main React component
│   ├── App.css         # Styles
│   ├── index.js        # React entry point
│   ├── index.css       # Global styles
│   └── main.js         # Electron main process
├── package.json
└── README.md
```

## Technologies Used

- **React**: Frontend framework
- **Electron**: Desktop app wrapper
- **electron-builder**: Package as Windows executable
- **CSS3**: Modern styling with gradients and animations

## License

MIT License
