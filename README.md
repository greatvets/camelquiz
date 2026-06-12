# CamelQuiz

A modern web application for camel veterinary quiz and education, built with React and Vite.

## Overview

CamelQuiz is a web-based platform developed in collaboration with **GreatVets** and **IVSA** (International Veterinary Students' Association) to provide interactive learning resources about camel health and veterinary care.

## Features

- 🚀 **Fast & Modern**: Built with React 18 and Vite for optimal performance
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Beautiful UI**: Modern gradient design with smooth interactions
- ⚡ **Quick Development**: Hot module replacement for instant feedback
- 🔧 **Easy Deployment**: Pre-configured for Netlify deployment

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 4
- **Styling**: CSS with modern features
- **Hosting**: Netlify
- **Node.js**: v16 or higher

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/greatvets/camelquiz.git
   cd camelquiz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

Start the development server:

```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

## Build

Create a production build:

```bash
npm run build
```

The build output will be in the `dist/client` directory.

## Preview

Preview the production build locally:

```bash
npm run preview
```

## Deployment

### Deploy to Netlify (Recommended)

1. **Connect your GitHub repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub and authorize Netlify
   - Choose the `greatvets/camelquiz` repository

2. **Netlify auto-detects your settings**
   - Build command: `vite build`
   - Publish directory: `dist/client`
   - Deploy command will run automatically

3. **Your site is live!**
   - Access your app at the provided Netlify URL
   - Optionally add a custom domain in Site settings

### Manual Build & Deploy

```bash
# Build the application
npm run build

# Deploy the dist/client folder to your hosting provider
```

## Project Structure

```
camelquiz/
├── src/
│   ├── App.jsx          # Main app component
│   ├── App.css          # App styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── public/              # Static assets
│   ├── favicon.ico
│   ├── greatvets-logo.png
│   └── ivsa-logo.png
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
├── netlify.toml         # Netlify deployment config
└── README.md            # This file
```

## Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Create production build in `dist/client`
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Environment Variables

Create a `.env` file in the root directory if you need environment-specific configuration:

```
VITE_API_URL=https://api.example.com
```

Access in code with `import.meta.env.VITE_API_URL`

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please use the GitHub Issues page.

## Credits

- **GreatVets** - Project maintainer
- **IVSA** - International Veterinary Students' Association
- **Vite** - Build tool and dev server
- **React** - UI framework

---

**Made with ❤️ for veterinary education**
