# MJ PG Commodities - Steel Trading Excellence

A professional, single-page presentation website for MJ PG Commodities, a steel trading company operating in the North-West European corridor.

## Features

- **Internationalization**: Full support for English (EN) and Dutch (NL) locales using next-intl
- **Modern Design**: Industrial professional aesthetic with charcoal gray, steel blue, and white color palette
- **Responsive Layout**: Mobile-first design that works on all devices
- **Static Export**: Configured for easy deployment to static hosting platforms
- **Professional Sections**:
  - Hero section with compelling steel trading messaging
  - Origin story highlighting company founders
  - Founder profiles for Markus Jansen (MJ) and Pieter Groenveld (PG)
  - Contact information and location

## Technical Stack

- **Framework**: Next.js 16.1.1 with App Router
- **Styling**: Tailwind CSS for modern, responsive design
- **Internationalization**: next-intl for seamless language switching
- **Typography**: Inter font for clean, professional appearance
- **TypeScript**: Full type safety throughout the application

## Project Structure

```
├── app/
│   ├── [locale]/           # Dynamic locale routes
│   │   ├── layout.tsx      # Locale-specific layout
│   │   └── page.tsx        # Main page component
│   ├── components/         # Reusable components
│   │   └── Navigation.tsx  # Navigation with language switcher
│   ├── layout.tsx          # Root layout
│   ├── routing.ts          # Routing configuration
│   └── globals.css         # Global styles
├── messages/               # Translation files
│   ├── en.json            # English translations
│   └── nl.json            # Dutch translations
├── i18n.ts                # Internationalization configuration
├── middleware.ts          # Next.js middleware for routing
└── next.config.ts         # Next.js configuration
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   - Visit [http://localhost:3000](http://localhost:3000)
   - The app will redirect to `/en/` (English) by default
   - Switch to Dutch at `/nl/`

## Available Routes

- `/en/` - English version of the website
- `/nl/` - Dutch version of the website
- Language switcher in navigation allows seamless switching

## Building for Production

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Static Export**: The application is configured for static export, generating static HTML files in the `out/` directory.

## Deployment

The website is configured for static hosting with:
- Static export enabled (`output: 'export'`)
- Unoptimized images for static hosting compatibility
- Proper base path configuration for subdirectory deployment

## Content Sections

### Hero Section
Bold headline about steel trading excellence in the North-West European corridor with compelling messaging about the company's expertise.

### Origin Story
Professional narrative about the founding of MJ PG Commodities by industry veterans Markus Jansen and Pieter Groenveld.

### The Founders
Clean, professional cards showcasing:
- **Markus Jansen (MJ)**: Co-Founder & Managing Director with 20+ years in steel trading
- **Pieter Groenveld (PG)**: Co-Founder & Operations Director with logistics expertise

### Contact
Simple footer with email contact and Amsterdam location information.

## Design Philosophy

The website follows an "Industrial Professional" aesthetic:
- **Colors**: Charcoal Gray (#333333), Steel Blue (#4682B4), White
- **Typography**: Bold, clean sans-serif (Inter font)
- **Layout**: Clean, modern sections with proper spacing
- **Responsive**: Mobile-first approach ensuring great experience on all devices

## Language Support

Full bilingual support with professional translations:
- **English**: Primary language for international business
- **Dutch**: Local language for Netherlands market
- Easy language switching via navigation toggle

## Browser Compatibility

The website is built with modern web standards and supports all current browsers with JavaScript enabled.

## License

This project is proprietary to MJ PG Commodities.
