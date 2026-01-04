# 🚀 Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Code editor (VS Code recommended)

## Installation Steps

### 1. Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

This will install:
- Next.js
- React
- TypeScript
- TailwindCSS
- Framer Motion
- Lucide Icons
- Other required packages

### 2. Start Development Server

```bash
npm run dev
```

Open your browser to: **http://localhost:3000**

You should see your portfolio running!

### 3. Customize Your Content

Follow the **CUSTOMIZATION.md** guide to:
- Update your personal information
- Add your projects
- Customize colors and styles
- Add your images

### 4. Build for Production

When ready to deploy:

```bash
npm run build
```

Test the production build:

```bash
npm start
```

## 🔧 Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Run production server |
| `npm run lint` | Check for code issues |

## 📱 Testing Responsiveness

Test your site on different screen sizes:

1. **Chrome DevTools**: Press F12, click device toolbar
2. **Test these widths**:
   - 320px (small mobile)
   - 375px (iPhone)
   - 768px (tablet)
   - 1024px (iPad)
   - 1366px (laptop)
   - 1920px (desktop)

## 🎨 Making Changes

### Update Text Content
Edit the TypeScript files in `components/sections/`

### Change Colors
Edit `tailwind.config.ts`

### Modify Animations
Edit individual component files with Framer Motion settings

### Add New Sections
1. Create new component in `components/sections/`
2. Import and add to `app/page.tsx`

## 🖼️ Adding Images

1. Place images in the `public` folder
2. Reference them with `/image-name.jpg`
3. Example:
   ```jsx
   <Image src="/portrait.jpg" alt="Portrait" />
   ```

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Cache
```bash
rm -rf .next
npm run dev
```

### Module Not Found
```bash
npm install
```

### TypeScript Errors
Check `tsconfig.json` is present and valid

## 📤 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

Done! Your site will be live in ~2 minutes.

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```
2. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```
3. Deploy:
   ```bash
   netlify deploy --prod
   ```

### Deploy to Your Own Server

1. Build:
   ```bash
   npm run build
   ```
2. Upload the entire folder to your server
3. Run:
   ```bash
   npm start
   ```

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Run dev server
3. 📝 Customize content (CUSTOMIZATION.md)
4. 🖼️ Add your images
5. 🎨 Adjust colors if needed
6. 📱 Test on mobile
7. 🚀 Deploy to production

## 💡 Pro Tips

- Keep animations subtle and professional
- Use high-quality images (but optimized for web)
- Test on real devices, not just browser
- Update projects regularly
- Keep the design minimal and clean

## Need Help?

- Check CUSTOMIZATION.md for detailed instructions
- Review README.md for project overview
- Check Next.js docs: [nextjs.org](https://nextjs.org)
- Check Tailwind docs: [tailwindcss.com](https://tailwindcss.com)

Happy building! 🎉
