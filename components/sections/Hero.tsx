'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Sparkles, Mail, ArrowRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import { FaGithub, FaLinkedinIn, FaInstagram, FaYoutube, FaDiscord } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

// Typewriter effect hook
const useTypewriter = (words: string[], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) => {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), pauseDuration)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return displayText
}

// Decorative curved lines component
const DecorativeLines = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Outer curve */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[800px] lg:h-[800px]"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <linearGradient id="curveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="curveGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d946ef" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 350 50 Q 400 200 350 350"
            stroke="url(#curveGradient1)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.8 }}
            style={{ filter: 'blur(1px)' }}
          />
          <motion.path
            d="M 320 30 Q 380 200 320 370"
            stroke="url(#curveGradient2)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1 }}
            style={{ filter: 'blur(0.5px)' }}
          />
        </svg>
      </motion.div>

      {/* Floating orbs */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-[20%] w-32 h-32 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/10 blur-2xl"
      />
      <motion.div
        animate={{
          y: [0, 15, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-32 right-[10%] w-40 h-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/10 blur-2xl"
      />
    </div>
  )
}

// Social icons component
const SocialIcons = () => {
  const socials = [
    { icon: FaGithub, url: 'https://github.com/647372827364664', label: 'GitHub' },
    { icon: FaXTwitter, url: 'https://x.com/technologi78827', label: 'X' },
    { icon: FaInstagram, url: 'https://instagram.com/darkauratechnologies', label: 'Instagram' },
    { icon: FaYoutube, url: 'https://youtube.com/@darkauratechnologies', label: 'YouTube' },
    { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/darkaura-technologies-907a303a2', label: 'LinkedIn' },
    { icon: FaDiscord, url: 'https://discord.gg/8Vpx4XRJK6', label: 'Discord' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="flex items-center gap-4"
    >
      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 + index * 0.1, duration: 0.3 }}
          whileHover={{ y: -3, scale: 1.1 }}
          className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300 social-icon"
          aria-label={social.label}
        >
          <social.icon className="w-4 h-4" />
        </motion.a>
      ))}
    </motion.div>
  )
}

const Hero = () => {
  const roles = ['Web Developer', 'App Developer', 'AI Bots Developer', 'Game Developer', 'Ethical Hacker', 'Cyber Security Mentor', 'YouTuber', 'Content Creator']
  const currentRole = useTypewriter(roles, 80, 40, 2500)

  // Mouse parallax effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 50
    const y = (e.clientY - rect.top - rect.height / 2) / 50
    mouseX.set(x)
    mouseY.set(y)
  }

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-black flex items-center pt-20"
      onMouseMove={handleMouseMove}
    >
      <DecorativeLines />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-5rem)]">

          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1 text-center lg:text-left pb-12 lg:pb-0">

            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-fluid-xl md:text-fluid-2xl text-white/80 italic">
                Namasté, I&apos;m
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30, letterSpacing: '0.05em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0em' }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-fluid-5xl md:text-[5rem] lg:text-[6rem] font-bold tracking-tight leading-none"
            >
              <span className="text-name-gradient">Aryan Thakur</span>
            </motion.h1>

            {/* Role Badge with Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full role-badge"
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="text-fluid-sm text-white/90 font-medium">
                {currentRole}
                <span className="animate-blink ml-0.5">|</span>
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-fluid-base md:text-fluid-lg text-white/70 max-w-xl leading-relaxed font-light tracking-wide"
            >
              <span className="text-pink-400 font-medium">DarkAura</span> represents my approach to technology—<span className="text-white/90 font-medium">focused, disciplined, and detail-driven</span>. I specialize in modern web development, secure systems, automation, and scalable digital products. Every project is built with <span className="underline decoration-cyan-500/50 underline-offset-4">performance</span>, <span className="underline decoration-purple-500/50 underline-offset-4">security</span>, and <span className="underline decoration-pink-500/50 underline-offset-4">long-term growth</span> in mind.
            </motion.p>

            {/* Social Icons */}
            <SocialIcons />

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-primary text-white font-medium"
              >
                <Mail className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Contact Me</span>
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-secondary text-white font-medium"
              >
                <span>View Portfolio</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </a>
            </motion.div>
          </div>

          {/* Right Side - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ x: springX, y: springY }}
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] md:w-[380px] md:h-[480px] lg:w-[420px] lg:h-[520px]">
              {/* Glow background */}
              <div className="absolute inset-0 rounded-2xl photo-glow" />

              {/* Photo container with gradient overlay */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                {/* Gradient background mask */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent z-10" />

                {/* Main photo */}
                <img
                  src="https://res.cloudinary.com/dtdvxpflh/image/upload/v1767476015/1767460493691_upfd99.jpg"
                  alt="Aryan Thakur"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />

                {/* Floating ring effect */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-2xl border-2 border-dashed border-pink-500/20 pointer-events-none"
                />

                {/* Decorative corner accent */}
                <div className="absolute top-4 right-4 w-20 h-20">
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-full h-full border-t-2 border-r-2 border-pink-500/40 rounded-tr-2xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-white/40 text-fluid-xs uppercase tracking-wider hidden sm:block group-hover:text-white/60 transition-colors">
            Scroll to explore
          </span>
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center group-hover:border-pink-500/40 transition-colors">
            <motion.div
              animate={{ y: [4, 16, 4] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
