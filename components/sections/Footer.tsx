'use client'

import { motion } from 'framer-motion'
import { Heart, Mail, ArrowUp, MapPin, Phone, Sparkles, Code2 } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaInstagram, FaYoutube, FaDiscord } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/647372827364664', label: 'GitHub' },
    { icon: FaXTwitter, url: 'https://x.com/technologi78827', label: 'X' },
    { icon: FaInstagram, url: 'https://instagram.com/darkauratechnologies', label: 'Instagram' },
    { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/darkaura-technologies-907a303a2', label: 'LinkedIn' },
    { icon: FaYoutube, url: 'https://youtube.com/@darkauratechnologies', label: 'YouTube' },
    { icon: FaDiscord, url: 'https://discord.gg/8Vpx4XRJK6', label: 'Discord' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-black-surface overflow-hidden">
      {/* Top gradient border */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />

      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 sm:py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            {/* Logo */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              className="inline-block mb-4"
            >
              <span className="signature-text text-3xl md:text-4xl text-white hover:text-pink-gradient transition-all duration-300">
                &lt;Aryan /&gt;
              </span>
            </motion.a>
            <p className="text-white-secondary text-fluid-sm md:text-fluid-base mb-6 max-w-md leading-relaxed">
              Full Stack Developer passionate about crafting exceptional digital experiences with modern technologies and elegant code.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-pink-500/20 hover:to-purple-500/20 hover:border-pink-500/30 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-white-secondary group-hover:text-pink-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-fluid-lg font-bold mb-5 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-pink-400" />
              Quick Links
            </h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 text-white-secondary hover:text-pink-400 text-fluid-sm transition-all hover:translate-x-2 duration-200 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-pink-400 transition-colors" />
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-fluid-lg font-bold mb-5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:aryanthakur.site@gmail.com"
                className="flex items-center gap-3 text-white-secondary hover:text-pink-400 text-fluid-sm transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4 text-pink-400" />
                </div>
                aryanthakur.site@gmail.com
              </a>
              <a
                href="tel:+917688997793"
                className="flex items-center gap-3 text-white-secondary hover:text-pink-400 text-fluid-sm transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                +91 76889 97793
              </a>
              <div className="flex items-center gap-3 text-white-secondary text-fluid-sm">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                Remote
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-white-tertiary text-fluid-xs md:text-fluid-sm text-center sm:text-left">
            © {currentYear} <span className="text-pink-400">Aryan Thakur</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-white-tertiary text-fluid-xs md:text-fluid-sm flex items-center gap-1.5">
              Made with <Heart className="w-4 h-4 fill-pink-500 text-pink-500 animate-pulse" /> using
              <span className="text-white-secondary font-medium">Next.js</span>
            </p>

            {/* Back to top button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30 hover:from-pink-500/30 hover:to-purple-500/30 transition-all group"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 text-pink-400 group-hover:text-white transition-colors" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
