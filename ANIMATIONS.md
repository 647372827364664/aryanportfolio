# 🎬 ANIMATION GUIDE

## Overview

This portfolio uses **Framer Motion** for all animations. Here's how to customize them.

## Animation Principles

All animations follow these principles:
- **Subtle**: No bouncy or childish effects
- **Professional**: Smooth, cinematic transitions
- **Spring-based**: Natural feeling motion
- **Performance**: GPU-accelerated when possible

## Common Animation Patterns

### 1. Fade In on Scroll

```tsx
const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8 }}
>
  Your content
</motion.div>
```

### 2. Hover Effects

```tsx
<motion.div
  whileHover={{ y: -4, scale: 1.015 }}
  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
>
  Your content
</motion.div>
```

### 3. Staggered Children

```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ delay: index * 0.1, duration: 0.6 }}
  >
    {item.content}
  </motion.div>
))}
```

### 4. Modal Animations

```tsx
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      Modal content
    </motion.div>
  )}
</AnimatePresence>
```

## Customizing Animations

### Adjust Speed

```tsx
transition={{ duration: 1.2 }} // Slower
transition={{ duration: 0.4 }} // Faster
```

### Change Easing

```tsx
// Smooth (default)
transition={{ ease: [0.25, 0.1, 0.25, 1] }}

// Sharp
transition={{ ease: [0.4, 0, 0.2, 1] }}

// Bounce (avoid for premium feel)
transition={{ type: 'spring', bounce: 0.3 }}
```

### Delay Animations

```tsx
transition={{ delay: 0.5, duration: 0.8 }}
```

### Stagger Timing

```tsx
// Faster stagger
transition={{ delay: index * 0.05 }}

// Slower stagger
transition={{ delay: index * 0.2 }}
```

## Section-Specific Animations

### Hero Section
- Name: 1.2s fade + letter spacing
- Subtitle: Staggered with 200ms delay
- Buttons: 1s delay, fade in
- Scroll indicator: Infinite bounce

### About Section
- Portrait: Slide from left
- Bio: Slide from right
- Stats: Count up animation
- Timeline: Slide in as you scroll

### Projects
- Cards: Grid fade in with stagger
- Hover: Lift + scale
- Modal: Fade + scale

### Skills
- Bars: Fill animation (1s)
- Badges: Pop in with scale

### Contact
- Form fields: Slide in from right
- Social icons: Stagger pop in

## Performance Tips

### 1. Use transform and opacity
```tsx
// Good (GPU accelerated)
animate={{ opacity: 1, y: 0 }}

// Avoid (causes reflow)
animate={{ opacity: 1, marginTop: 0 }}
```

### 2. Trigger once
```tsx
const [ref, inView] = useInView({ 
  triggerOnce: true, // Don't re-animate
  threshold: 0.3 
})
```

### 3. Reduce motion for accessibility
```tsx
const prefersReducedMotion = useReducedMotion()

<motion.div
  animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
>
```

## Disabling Animations

To disable a specific animation:

```tsx
// Remove motion properties
<div className="...">
  Content
</div>
```

To disable globally:
```tsx
// Add to _app.tsx or layout.tsx
import { MotionConfig } from 'framer-motion'

<MotionConfig reducedMotion="always">
  {children}
</MotionConfig>
```

## Adding New Animations

### Step 1: Import
```tsx
import { motion } from 'framer-motion'
```

### Step 2: Replace element
```tsx
<div> → <motion.div>
<button> → <motion.button>
```

### Step 3: Add animation props
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
>
```

## Animation Variants (Advanced)

For complex animations:

```tsx
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
}

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
>
```

## Testing Animations

1. Check on slow device/connection
2. Test with reduced motion settings
3. Verify no janky scrolling
4. Ensure animations complete
5. Check mobile performance

## Common Issues

### Animation not triggering
- Check `inView` is working
- Verify `initial` and `animate` states differ
- Check element is visible

### Janky animations
- Use `transform` instead of positioning
- Reduce `duration`
- Check for layout shifts
- Profile with Chrome DevTools

### Animations too fast/slow
- Adjust `duration` prop
- Modify `delay` for stagger
- Change `ease` function

## Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Examples](https://www.framer.com/motion/examples/)
- [Easing Functions](https://easings.net/)

Keep it smooth! 🎬
