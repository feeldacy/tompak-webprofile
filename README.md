# Village Profile Website

A high-performance, accessible village profile website built for rural communities with limited internet bandwidth. Features a classy, modern, minimalist design optimized for elderly users.

## 🎯 Project Overview

This single-page application promotes a rural village to tourists and external communities to stimulate economic growth. The website is extremely lightweight, loads instantly on poor 3G/EDGE connections, and features an intuitive interface for non-tech-savvy users.

## ✨ Features

- **Lightning Fast Performance**: Built with Vite for optimal bundle splitting and loading
- **Lazy Loading**: Heritage and Cacao pages only load when clicked
- **Accessibility First**: Large fonts (min 18px), high contrast, large touch targets (48px+ height)
- **Smooth Animations**: Subtle Framer Motion animations for a premium feel
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Count-up Animations**: Statistics animate when scrolled into view
- **Glassmorphism Effects**: Modern backdrop blur on navigation and cards

## 🛠️ Tech Stack

- **React.js** - Functional components with Hooks
- **Vite** - Ultra-fast build tool
- **Tailwind CSS** - Utility-first styling
- **React Router Dom** - Client-side routing
- **Framer Motion** - Smooth animations
- **React Intersection Observer** - Scroll animations

## 🎨 Design System

### Color Palette

- **Primary (Mint Green)**: `#A8E6CF` - Light backgrounds, borders
- **Secondary (Deep Mint)**: `#3B8B6E` - Headings, buttons, accents
- **Accent (Gold/Champagne)**: `#D4AF37` - Luxury highlights
- **Neutrals**: `#F9FAFB` (Background), `#1F2937` (Text), `#4B5563` (Subtext)

### Typography

- **Headings**: Playfair Display (classic, heritage feel)
- **Body**: Inter (modern readability)

## 📦 Installation & Usage

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Getting Started

The dev server will start at `http://localhost:5173/`

## 📄 Pages

1. **Home (/)** - Hero section, village story, photo gallery, and animated statistics
2. **Heritage (/heritage)** - Digital heritage showcase with the Sacred Stone monument
3. **Cacao (/cacao)** - Zero Waste Initiative explanation and impact metrics

## ⚡ Performance Targets

- Lighthouse Score: 95+ on Performance, Accessibility, and Best Practices
- Initial JS Bundle: Under 50KB (gzipped)
- Images: WebP format with lazy loading
- Fonts: Loaded with `display=swap` to prevent layout shift

## 🎯 Accessibility Features

- Minimum 18px font size for body text
- Large buttons (48px+ height) with generous padding
- WCAG AA compliant color contrast ratios
- Smooth scroll behavior
- Cursor pointer on all interactive elements
- Semantic HTML structure

## 📱 Mobile Optimization

- Responsive hamburger menu on small screens
- Touch-friendly tap targets
- Optimized images for mobile bandwidth
- Smooth scrolling and animations

## 🌐 Browser Support

Works on all modern browsers including:

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📝 License

Built with ❤️ for Tompak Village

---

**Note**: This project is optimized for rural communities with limited bandwidth. All performance optimizations should be maintained during development.
