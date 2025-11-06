# Impossible Car Stunt 🏎️

Experience the ultimate impossible car stunt racing game! Drive on sky-high tracks, perform gravity-defying stunts, and master challenging impossible tracks. Play free now in your browser!

[![Next.js](https://img.shields.io/badge/Next.js-13.5.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## 🎮 Features

### Game Features
- **Multiple Racing Games**: Collection of exciting car stunt games
- **Instant Play**: No download required - play directly in your browser
- **HD Graphics**: High-quality 3D graphics and smooth gameplay
- **100% Free**: All games are completely free to play
- **Fullscreen Mode**: Immersive gaming experience with fullscreen support
- **Social Sharing**: Share your favorite games on social media platforms

### Technical Features
- **Modern UI/UX**: Beautiful, responsive design with dark/light theme support
- **PWA Support**: Progressive Web App capabilities for offline access
- **SEO Optimized**: Complete SEO setup with meta tags, sitemap, and structured data
- **Fast Loading**: Optimized performance with lazy loading and code splitting
- **Mobile Friendly**: Fully responsive design for all devices
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/lingxiaofeng01/Impossible-Car-Stunt.git
cd Impossible-Car-Stunt
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
Impossible-Car-Stunt/
├── app/                      # Next.js app directory
│   ├── games/               # Game pages
│   │   ├── crazy-stunts-3d/
│   │   ├── mega-ramp-stunt-cars/
│   │   └── stunt-extreme-car-simulator/
│   ├── layout.tsx           # Root layout with SEO meta tags
│   ├── page.tsx             # Homepage
│   └── not-found.tsx        # Custom 404 page
├── components/              # React components
│   └── GamePlayer.tsx       # Reusable game player component
├── lib/                     # Utility functions and data
│   └── games-data.ts        # Game metadata
├── public/                  # Static assets
│   ├── favicon.svg          # SVG favicon
│   ├── site.webmanifest     # PWA manifest
│   ├── sitemap.xml          # SEO sitemap
│   └── robots.txt           # Search engine rules
├── scripts/                 # Build and utility scripts
│   └── generate-icons.js    # Icon generation script
└── styles/                  # Global styles
```

## 🎨 Available Games

1. **Impossible Car Stunt 2022**
   - Real impossible tracks car racing in the sky
   - Extreme stunts and challenging tracks

2. **Mega Ramp Stunt Cars**
   - Massive ramps and incredible jumps
   - High-speed racing action

3. **Crazy Stunts 3D**
   - 3D stunt racing with realistic physics
   - Multiple challenging levels

4. **Stunt Extreme Car Simulator**
   - Realistic car simulation
   - Extreme stunt challenges

## 🛠️ Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run generate-icons` - Generate favicon and app icons

## 🎯 SEO Features

### Meta Tags
- Complete Open Graph tags for social media sharing
- Twitter Card support
- Mobile-optimized meta tags
- Canonical URLs

### Sitemap & Robots
- XML sitemap with image metadata
- Optimized robots.txt for search engines
- Structured data for better search results

### Performance
- Server-side rendering (SSR)
- Static site generation (SSG)
- Image optimization with Next.js Image
- Code splitting and lazy loading

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 PWA Support

The website can be installed as a Progressive Web App:
- Add to home screen on mobile devices
- Offline support
- App-like experience
- Custom app icons and splash screens

## 🎨 Customization

### Adding New Games

1. Add game data to `lib/games-data.ts`:
```typescript
{
  id: 'your-game-id',
  title: 'Your Game Title',
  slug: 'your-game-slug',
  description: 'Game description',
  category: 'Racing',
  image: '/your-game-image.jpg',
  gameUrl: 'https://game-url.com',
  featured: true,
  isNew: true
}
```

2. Create a new page in `app/games/your-game-slug/page.tsx`

3. Update sitemap.xml with the new game URL

### Changing Theme Colors

Edit `tailwind.config.js` to customize colors:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#ea580c',  // Orange
      secondary: '#dc2626', // Red
      // Add your custom colors
    }
  }
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific settings:
```env
NEXT_PUBLIC_SITE_URL=https://www.impossiblecarstunt.net
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 📊 Analytics

The site is ready for analytics integration:
- Google Analytics 4
- Google Tag Manager
- Facebook Pixel
- Custom event tracking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- UI components from [Radix UI](https://www.radix-ui.com/)

## 📧 Contact

- Website: [https://www.impossiblecarstunt.net](https://www.impossiblecarstunt.net)
- GitHub: [@lingxiaofeng01](https://github.com/lingxiaofeng01)

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/lingxiaofeng01/Impossible-Car-Stunt)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Your site will be live in minutes!

### Other Platforms

The site can also be deployed to:
- Netlify
- AWS Amplify
- Google Cloud Platform
- Azure Static Web Apps

## 📈 Performance

- Lighthouse Score: 90+ (Performance, SEO, Accessibility, Best Practices)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

---

**Made with ❤️ for car stunt racing enthusiasts**

