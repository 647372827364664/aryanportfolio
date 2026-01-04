# 🎯 CUSTOMIZATION GUIDE

This guide will help you personalize your premium portfolio website.

## 1. Personal Information

### Update Your Name & Title

**File**: `components/sections/Hero.tsx`

```typescript
// Line 18 - Change your name
<motion.h1>
  Your Name Here
</motion.h1>

// Line 30 - Change your title
<motion.p>
  Your Title Here
</motion.p>

// Line 37 - Change your subtitle
<motion.p>
  Your tagline or description
</motion.p>
```

### Update About Section

**File**: `components/sections/About.tsx`

1. **Add Your Portrait**:
   - Place your image in the `public` folder (e.g., `public/portrait.jpg`)
   - Replace the placeholder div (around line 92-96) with:
   ```jsx
   <Image 
     src="/portrait.jpg" 
     alt="Your Name" 
     fill 
     className="object-cover"
   />
   ```

2. **Update Bio Text** (Lines 104-119):
   ```typescript
   <p>Your first paragraph...</p>
   <p>Your second paragraph...</p>
   <p>Your third paragraph...</p>
   ```

3. **Update Stats** (Lines 126-129):
   ```typescript
   <Counter end={50} label="Projects Completed" />
   <Counter end={30} label="Apps Built" />
   // Change numbers to match your stats
   ```

4. **Update Timeline** (Lines 138-161):
   ```typescript
   <TimelineItem
     year="2024"
     title="Your Achievement"
     description="Description of what you did"
   />
   ```

## 2. Projects

**File**: `components/sections/Projects.tsx`

Update the `projects` array (Lines 17-70):

```typescript
const projects: Project[] = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Short description (1 line)',
    longDescription: 'Detailed description for modal',
    tech: ['Tech1', 'Tech2', 'Tech3'],
    image: '/your-project-image.jpg', // Add to public folder
    liveUrl: 'https://your-project.com',
    githubUrl: 'https://github.com/your/repo',
  },
  // Add more projects...
]
```

### Add Project Images:
1. Place images in `public` folder
2. Update `image` field with the filename
3. Recommended size: 1200x675px (16:9 ratio)

## 3. Skills

**File**: `components/sections/Skills.tsx`

Update the `skills` array (Lines 13-26):

```typescript
const skills: Skill[] = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'Your Skill', level: 85, category: 'Category' },
  // Add your skills with proficiency levels (0-100)
]
```

**Categories**: Frontend, Backend, DevOps, Design (or create your own)

## 4. Achievements

**File**: `components/sections/Achievements.tsx`

Update the `achievements` array (Lines 13-48):

```typescript
const achievements: Achievement[] = [
  {
    id: 1,
    title: 'Your Certificate or Award',
    issuer: 'Issuing Organization',
    date: '2024',
    description: 'Brief description',
    icon: 'award', // or 'star'
  },
  // Add more achievements...
]
```

## 5. Contact Information

**File**: `components/sections/Contact.tsx`

### Update Contact Details (Lines 46-50):
```typescript
const contactInfo = [
  { icon: Mail, text: 'your.email@example.com', label: 'Email' },
  { icon: Phone, text: '+1 (234) 567-8900', label: 'Phone' },
  { icon: MapPin, text: 'Your City, Country', label: 'Location' },
]
```

### Update Social Links (Lines 41-45):
```typescript
const socialLinks = [
  { icon: Github, url: 'https://github.com/yourusername', label: 'GitHub' },
  { icon: Linkedin, url: 'https://linkedin.com/in/yourprofile', label: 'LinkedIn' },
  { icon: Twitter, url: 'https://twitter.com/yourhandle', label: 'Twitter' },
]
```

## 6. Footer

**File**: `components/sections/Footer.tsx`

Update:
- Line 19: Your name
- Line 20: Your description
- Lines 37-43: Contact info (same as Contact section)

## 7. Metadata (SEO)

**File**: `app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Your Name | Your Title',
  description: 'Your portfolio description for search engines',
}
```

## 8. Colors & Theme

**File**: `tailwind.config.ts`

If you want to adjust colors (while keeping the premium black theme):

```typescript
colors: {
  black: {
    DEFAULT: '#000000',
    surface: '#0a0a0a',    // Slightly lighter
    elevated: '#111111',   // Cards
    card: '#141414',       // Nested elements
  },
  // Adjust shades as needed
}
```

## 9. Form Functionality

**File**: `components/sections/Contact.tsx`

The form currently simulates submission. To connect to a real backend:

1. **Option A - EmailJS**:
   ```bash
   npm install @emailjs/browser
   ```
   Then update the `handleSubmit` function

2. **Option B - Your API**:
   ```typescript
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault()
     const response = await fetch('/api/contact', {
       method: 'POST',
       body: JSON.stringify(formData),
     })
   }
   ```

3. **Option C - Formspree**:
   ```jsx
   <form action="https://formspree.io/f/YOUR_ID" method="POST">
   ```

## 10. Adding Images

### Hero Background (Optional):
If you want a background image instead of grain texture:

**File**: `components/sections/Hero.tsx`
```jsx
<section 
  className="relative h-screen w-full overflow-hidden bg-black"
  style={{
    backgroundImage: 'url(/hero-bg.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
```

### Portrait Image:
1. Place high-quality portrait in `public/portrait.jpg`
2. Recommended: 800x800px minimum, square ratio

### Project Images:
1. Place in `public/` folder
2. Name them: `project1.jpg`, `project2.jpg`, etc.
3. Update project data accordingly

## 🎨 Typography

Fonts are already configured with Inter. To change:

**File**: `app/layout.tsx`
```typescript
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ subsets: ['latin'] })
```

## 🚀 Quick Checklist

- [ ] Update name in Hero
- [ ] Update bio in About
- [ ] Add portrait image
- [ ] Add all your projects
- [ ] Update skills list
- [ ] Add achievements/certificates
- [ ] Update contact information
- [ ] Update social media links
- [ ] Update footer content
- [ ] Update page metadata
- [ ] Test on mobile devices
- [ ] Add project images
- [ ] Connect contact form

## 💡 Tips

1. **Keep it minimal**: Don't overcrowd with too many projects or skills
2. **Quality images**: Use high-resolution images for best results
3. **Test responsiveness**: Check on different devices
4. **Update regularly**: Keep your portfolio fresh with new projects
5. **Performance**: Optimize images before uploading (use WebP format)

## Need Help?

If you encounter issues:
1. Check the README.md for setup instructions
2. Ensure all dependencies are installed
3. Clear `.next` folder and rebuild
4. Check browser console for errors

Happy customizing! 🎉
