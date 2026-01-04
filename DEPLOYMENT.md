# 🚀 DEPLOYMENT GUIDE

Complete guide to deploying your premium portfolio to various platforms.

---

## ⚡ Quick Deploy (Vercel - Recommended)

Vercel is made by the Next.js team and offers the best performance.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! ✨

**Time**: ~2 minutes
**Cost**: Free
**Custom Domain**: Supported
**SSL**: Automatic

---

## 🌐 Alternative Platforms

### 1. Netlify

**Good for**: Simple deployment, form handling

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build project
npm run build

# Deploy
netlify deploy --prod
```

Or connect via Netlify dashboard:
1. Go to [netlify.com](https://netlify.com)
2. "Add new site" → "Import from Git"
3. Select repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy!

---

### 2. GitHub Pages (Static Export)

**Note**: Requires additional configuration for Next.js

1. **Update next.config.js**:
```js
module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. **Add deployment script to package.json**:
```json
{
  "scripts": {
    "deploy": "next build && next export && touch out/.nojekyll && git add out && git commit -m 'Deploy' && git subtree push --prefix out origin gh-pages"
  }
}
```

3. **Deploy**:
```bash
npm run deploy
```

---

### 3. AWS (S3 + CloudFront)

**Good for**: Full control, enterprise needs

1. **Build project**:
```bash
npm run build
```

2. **Create S3 bucket**:
   - Name: `your-portfolio-bucket`
   - Enable static website hosting
   - Make public

3. **Upload files**:
```bash
aws s3 sync out/ s3://your-portfolio-bucket
```

4. **Set up CloudFront** (CDN):
   - Create distribution
   - Point to S3 bucket
   - Enable HTTPS

---

### 4. DigitalOcean App Platform

1. Connect GitHub repository
2. Build command: `npm run build`
3. Run command: `npm start`
4. Deploy

---

### 5. Custom Server (VPS)

**Requirements**: Ubuntu/Debian server with Node.js

```bash
# On your server
git clone your-repo-url
cd portfolio
npm install
npm run build

# Install PM2 (process manager)
npm install -g pm2

# Start app
pm2 start npm --name "portfolio" -- start

# Make it persistent
pm2 startup
pm2 save
```

**Set up Nginx** (reverse proxy):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🔧 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All personal information is updated
- [ ] All placeholder text is replaced
- [ ] Images are optimized and uploaded
- [ ] Contact form is working (or connected)
- [ ] Social media links are correct
- [ ] Metadata (SEO) is updated
- [ ] Tested on mobile devices
- [ ] No console errors
- [ ] Build succeeds locally: `npm run build`
- [ ] Production preview works: `npm start`

---

## 🎯 Custom Domain Setup

### Vercel

1. Go to project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Netlify

1. Site settings → Domain management
2. Add custom domain
3. Update DNS:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5

   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

---

## 🔒 Environment Variables

If using environment variables (e.g., for contact form):

### Vercel
1. Project Settings → Environment Variables
2. Add variables:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - etc.

### Netlify
1. Site Settings → Build & Deploy → Environment
2. Add variables

---

## 📊 Analytics Setup (Optional)

### Google Analytics

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)

2. Get Measurement ID (G-XXXXXXXXXX)

3. **Add to layout.tsx**:
```tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

---

## 🚀 Performance Optimization

### 1. Image Optimization

```bash
# Install sharp for optimized images
npm install sharp
```

Use Next.js Image component (already implemented):
```tsx
import Image from 'next/image'

<Image 
  src="/image.jpg" 
  alt="Description" 
  width={800} 
  height={600}
  quality={90}
/>
```

### 2. Font Optimization

Already optimized with `next/font/google`

### 3. Bundle Analysis

```bash
# Install bundle analyzer
npm install @next/bundle-analyzer

# Analyze
ANALYZE=true npm run build
```

---

## 🐛 Troubleshooting

### Build Fails

**Error**: Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error**: TypeScript errors
```bash
npm run lint
# Fix reported errors
```

### Site Not Loading

1. Check build logs
2. Verify all environment variables
3. Test locally: `npm run build && npm start`
4. Check browser console for errors

### Images Not Showing

1. Ensure images are in `public` folder
2. Use correct paths: `/image.jpg` not `./image.jpg`
3. Check image file names (case-sensitive)
4. Verify image formats are supported

### Slow Performance

1. Optimize images (compress, use WebP)
2. Check bundle size
3. Lazy load components if needed
4. Use CDN (most platforms include this)

---

## 📈 Post-Deployment

### Monitor Performance

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### SEO Checklist

- [ ] Submit sitemap to Google Search Console
- [ ] Verify meta tags are correct
- [ ] Check Open Graph tags (social sharing)
- [ ] Test with [Open Graph Debugger](https://www.opengraph.xyz/)

### Maintenance

- Update content regularly
- Add new projects
- Keep dependencies updated: `npm update`
- Monitor analytics
- Backup your code

---

## 🎉 Success!

Your portfolio is now live! Share it:
- LinkedIn profile
- GitHub README
- Resume
- Email signature
- Social media

---

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Domain Setup Guide](https://vercel.com/docs/concepts/projects/custom-domains)

Need help? Check the README.md or open an issue!

🚀 Happy deploying!
