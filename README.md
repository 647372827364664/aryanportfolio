# Premium Portfolio Website

An **ultra-premium, cinematic portfolio** website built with modern web technologies. Features a sleek black theme, smooth animations, custom cursor, and fully responsive design.

## 🚀 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## ✨ Features

### 🎨 **Ultra-Premium Design**
- Pure black theme with grayscale palette
- Grain texture overlay for cinematic feel
- Frosted-glass effects and matte surfaces
- Ambient background lighting effects
- Gradient text treatments
- Custom smooth cursor (desktop)

### ⚡ **Advanced Animations**
- Scroll progress indicator
- Cinematic hero reveal with letter-spacing
- Scroll-triggered section animations
- Magnetic hover effects
- Spring-based physics animations
- Testimonial carousel with auto-play
- Counter and progress bar animations
- Smooth page transitions

### 📱 **Fully Responsive**
- Perfect on all devices (320px to 4K)
- Fluid typography with clamp()
- Adaptive grids and layouts
- Mobile-optimized navigation
- No horizontal overflow

### 🏗️ **Complete Sections**
1. **Navigation Bar** - Sticky header with scroll effects
2. **Hero** - Fullscreen with animated name reveal
3. **About** - Portrait, bio, stats, timeline
4. **Experience** - Professional work history with details
5. **Projects** - Grid with modal details
6. **Skills** - Categorized with animated progress bars
7. **Achievements** - Certificates and awards
8. **Testimonials** - Auto-playing carousel
9. **Contact** - Form with frosted-glass effect
10. **Footer** - Clean layout with links

### 🎯 **Unique Features**
- ✅ Custom animated cursor
- ✅ Scroll progress bar
- ✅ Professional navigation
- ✅ Work experience timeline
- ✅ Client testimonials carousel
- ✅ Magnetic button effects
- ✅ Ambient lighting effects
- ✅ Gradient text treatments

## 📦 Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd aboutme
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Customization

### Personal Information

Update the following files with your information:

- **Hero Section**: Edit `components/sections/Hero.tsx`
  - Change name and title
  
- **About Section**: Edit `components/sections/About.tsx`
  - Add your portrait image
  - Update bio text
  - Modify stats counters
  - Update timeline items

- **Projects**: Edit `components/sections/Projects.tsx`
  - Add your projects to the `projects` array
  - Add project images
  - Update links

- **Skills**: Edit `components/sections/Skills.tsx`
  - Modify the `skills` array with your skills

- **Achievements**: Edit `components/sections/Achievements.tsx`
  - Update the `achievements` array

- **Contact**: Edit `components/sections/Contact.tsx`
  - Change contact information
  - Update social media links

### Design System

Modify colors and styles in `tailwind.config.ts`:

- Colors
- Typography scale
- Shadows
- Animations

### Content

Update metadata in `app/layout.tsx`:
- Page title
- Description
- Favicon

## 📁 Project Structure

\`\`\`
aboutme/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   └── ui/
│       ├── Button.tsx
│       └── Utilities.tsx
├── public/
├── package.json
├── tailwind.config.ts
└── tsconfig.json
\`\`\`

## 🎨 Design Principles

- **Minimalist**: Clean, uncluttered design
- **Professional**: High-end agency quality
- **Responsive**: Perfect on all screen sizes
- **Performant**: Optimized animations and loading
- **Accessible**: Semantic HTML and ARIA labels

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

Build the project:
\`\`\`bash
npm run build
\`\`\`

Start production server:
\`\`\`bash
npm start
\`\`\`

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

Give a ⭐️ if you like this project!
