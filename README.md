# UPSC Platform - RiseWithJeet

A responsive Next.js platform for UPSC exam preparation with AI-powered learning features.

## Features

- 🎯 Responsive design that adapts to all desktop screen sizes
- 🎨 Modern UI with gradient effects and smooth animations
- ⚡ Built with Next.js 14 and TypeScript
- 🎭 Tailwind CSS for utility-first styling
- 📱 Fluid typography using CSS clamp()
- 🖼️ Optimized images with Next.js Image component

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your images:**
   - Place your logo image as `public/logo.png`
   - Place your hero background as `public/hero-bg.png`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Responsive Design Approach

This project uses several techniques to ensure responsive design across different desktop sizes:

### 1. **Fluid Typography with clamp()**
   - Uses CSS `clamp()` function for font sizes
   - Example: `clamp(2rem, 3.333vw, 4rem)` scales from 32px to 64px
   - Automatically adjusts based on viewport width

### 2. **Viewport-Relative Units**
   - Uses `vw` (viewport width) for proportional scaling
   - Spacing, padding, and margins scale with screen size

### 3. **Max-Width Containers**
   - Container max-width set to 1920px (120rem)
   - Content centers and maintains proportions on larger screens

### 4. **Responsive Images**
   - Next.js Image component for optimized loading
   - Images scale proportionally with containers

### 5. **Flexible Layout**
   - Flexbox for adaptive layouts
   - Grid systems that reflow based on available space

## Project Structure

```
upsc-final/
├── app/
│   ├── globals.css       # Global styles and utilities
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Header.tsx        # Navigation header
│   └── Hero.tsx          # Hero section
├── public/               # Static assets (images)
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Key Responsive Features

- **Header**: Scales from 88px to 149px height based on screen size
- **Heading**: Font size scales from 32px to 64px
- **Navigation**: Font size scales from 24px to 40px
- **Buttons**: Padding and font size scale proportionally
- **Spacing**: All gaps and margins use fluid units

## Customization

Edit the `clamp()` values in:
- `tailwind.config.ts` for theme-level changes
- Component files for specific element adjustments

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- PostCSS
- Autoprefixer
