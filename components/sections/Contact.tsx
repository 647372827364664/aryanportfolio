'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { Mail, MapPin, Phone, Send, MessageCircle, CheckCircle, Sparkles, Clock, ArrowRight } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaInstagram, FaYoutube, FaDiscord } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setShowSuccess(true)
    setFormData({ name: '', email: '', subject: '', message: '' })

    setTimeout(() => setShowSuccess(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/647372827364664', label: 'GitHub', gradient: 'from-gray-600 to-gray-800' },
    { icon: FaXTwitter, url: 'https://x.com/technologi78827', label: 'X', gradient: 'from-gray-700 to-gray-900' },
    { icon: FaInstagram, url: 'https://instagram.com/darkauratechnologies', label: 'Instagram', gradient: 'from-pink-500 to-purple-500' },
    { icon: FaLinkedinIn, url: 'https://www.linkedin.com/in/darkaura-technologies-907a303a2', label: 'LinkedIn', gradient: 'from-blue-500 to-blue-700' },
    { icon: FaYoutube, url: 'https://youtube.com/@darkauratechnologies', label: 'YouTube', gradient: 'from-red-500 to-red-700' },
    { icon: FaDiscord, url: 'https://discord.gg/8Vpx4XRJK6', label: 'Discord', gradient: 'from-indigo-500 to-purple-600' },
  ]

  const contactInfo = [
    { icon: Mail, text: 'aryanthakur.site@gmail.com', label: 'Email', gradient: 'from-pink-500 to-purple-500' },
    { icon: Phone, text: '+91 76889 97793', label: 'Phone', gradient: 'from-cyan-500 to-blue-500' },
    { icon: MapPin, text: 'Remote', label: 'Location', gradient: 'from-amber-500 to-orange-500' },
  ]

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full role-badge text-fluid-xs text-pink-400 mb-4"
          >
            <MessageCircle className="w-3 h-3 inline mr-1" />
            Let&apos;s Connect
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
            Get In <span className="text-name-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
          <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s work together to create something amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.label === 'Email' ? `mailto:${info.text}` : info.label === 'Phone' ? `tel:${info.text}` : '#'}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  whileHover={{ x: 4, scale: 1.02 }}
                  className="group glass-card rounded-2xl p-5 hover:border-pink-500/30 transition-all duration-300 flex items-center gap-4 cursor-pointer"
                >
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-fluid-xs text-white-tertiary mb-0.5">{info.label}</div>
                    <div className="text-fluid-base md:text-fluid-lg text-white font-medium">
                      {info.text}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white-tertiary group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="text-fluid-lg font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-400" />
                Connect With Me
              </h3>
              <div className="grid grid-cols-6 gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + index * 0.05, duration: 0.4 }}
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="aspect-square rounded-xl flex items-center justify-center bg-white/5 hover:bg-gradient-to-br hover:from-pink-500/20 hover:to-purple-500/20 border border-white/10 hover:border-pink-500/30 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-white-secondary group-hover:text-pink-400 transition-colors" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability & Response Time */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="glass-card rounded-2xl p-4 border-emerald-500/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="relative">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                  <span className="text-fluid-xs text-emerald-400 font-medium">Available</span>
                </div>
                <p className="text-fluid-xs text-white-tertiary">Open for new projects</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="glass-card rounded-2xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span className="text-fluid-xs text-cyan-400 font-medium">Response</span>
                </div>
                <p className="text-fluid-xs text-white-tertiary">Within 24 hours</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border-pink-500/10">
              {/* Form Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center">
                  <Send className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-fluid-lg font-bold text-white">Send a Message</h3>
                  <p className="text-fluid-xs text-white-tertiary">I&apos;ll get back to you as soon as possible</p>
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <label htmlFor="name" className="block text-fluid-sm text-white-secondary mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white-tertiary focus:outline-none transition-all duration-300 ${focusedField === 'name'
                      ? 'border-pink-500/50 shadow-[0_0_20px_rgba(236,72,153,0.2)]'
                      : 'border-white/10 hover:border-white/20'
                      }`}
                    placeholder="Your name"
                  />
                </div>
                <div className="relative">
                  <label htmlFor="email" className="block text-fluid-sm text-white-secondary mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white-tertiary focus:outline-none transition-all duration-300 ${focusedField === 'email'
                      ? 'border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                      : 'border-white/10 hover:border-white/20'
                      }`}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-fluid-sm text-white-secondary mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white-tertiary focus:outline-none transition-all duration-300 ${focusedField === 'subject'
                    ? 'border-pink-500/50 shadow-[0_0_20px_rgba(236,72,153,0.2)]'
                    : 'border-white/10 hover:border-white/20'
                    }`}
                  placeholder="How can I help you?"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-fluid-sm text-white-secondary mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  required
                  rows={5}
                  className={`w-full px-4 py-3.5 bg-white/5 border rounded-xl text-white placeholder-white-tertiary focus:outline-none resize-none transition-all duration-300 ${focusedField === 'message'
                    ? 'border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                    : 'border-white/10 hover:border-white/20'
                    }`}
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 btn-primary rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>

              {/* Success Message */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <p className="text-fluid-sm text-emerald-400">
                      Message sent successfully! I&apos;ll get back to you soon.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
