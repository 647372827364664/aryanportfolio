'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, MessageSquare, Building2 } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  content: string
  rating: number
  image?: string
  initials: string
  gradient: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'CEO',
    company: 'Tech Innovations Inc.',
    content: 'Working with Aryan was an absolute pleasure. His attention to detail and ability to deliver high-quality code on time consistently exceeded our expectations. The web application he built for us has transformed our business operations.',
    rating: 5,
    initials: 'SJ',
    gradient: 'from-pink-500 to-purple-500',
  },
  {
    id: 2,
    name: 'Michael Chen',
    position: 'Product Manager',
    company: 'Digital Solutions Co.',
    content: 'Aryan is a true professional. He not only understood our requirements perfectly but also provided valuable insights that improved our product. His technical expertise and communication skills are top-notch.',
    rating: 5,
    initials: 'MC',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    position: 'CTO',
    company: 'Startup Ventures',
    content: 'I highly recommend Aryan for any complex web development project. He has a rare combination of technical brilliance and creative problem-solving. The performance optimizations he implemented saved us thousands in infrastructure costs.',
    rating: 5,
    initials: 'ER',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    name: 'David Park',
    position: 'Founder',
    company: 'CreativeHub',
    content: 'Aryan transformed our outdated website into a modern, responsive, and beautiful platform. His understanding of UI/UX principles and ability to translate designs into pixel-perfect code is remarkable.',
    rating: 5,
    initials: 'DP',
    gradient: 'from-amber-500 to-orange-500',
  },
]

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
      />
    ))}
  </div>
)

const TestimonialCard = ({ testimonial, isActive }: { testimonial: Testimonial; isActive: boolean }) => (
  <div className={`glass-card rounded-2xl p-8 sm:p-10 transition-all duration-500 ${isActive ? 'border-pink-500/30' : ''}`}>
    {/* Quote Icon */}
    <div className="flex justify-between items-start mb-6">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center">
        <Quote className="w-6 h-6 text-pink-400" />
      </div>
      <StarRating rating={testimonial.rating} />
    </div>

    {/* Content */}
    <p className="text-fluid-base md:text-fluid-lg text-white-secondary leading-relaxed mb-8">
      &ldquo;{testimonial.content}&rdquo;
    </p>

    {/* Author */}
    <div className="flex items-center gap-4">
      {/* Avatar */}
      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
        {testimonial.initials}
      </div>

      <div className="flex-1">
        <h4 className="text-fluid-lg font-bold text-white mb-0.5">
          {testimonial.name}
        </h4>
        <div className="flex items-center gap-2 text-fluid-sm text-white-tertiary">
          <span>{testimonial.position}</span>
          <span className="text-pink-400">•</span>
          <span className="flex items-center gap-1">
            <Building2 className="w-3 h-3" />
            {testimonial.company}
          </span>
        </div>
      </div>
    </div>
  </div>
)

const Testimonials = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection
      if (nextIndex < 0) nextIndex = testimonials.length - 1
      if (nextIndex >= testimonials.length) nextIndex = 0
      return nextIndex
    })
  }

  // Auto-play
  useEffect(() => {
    if (!inView) return
    const timer = setInterval(() => {
      paginate(1)
    }, 6000)
    return () => clearInterval(timer)
  }, [inView, currentIndex])

  return (
    <section id="testimonials" className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
            <MessageSquare className="w-3 h-3 inline mr-1" />
            Testimonials
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
            What <span className="text-name-gradient">Clients</span> Say
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
          <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
            Feedback from clients and colleagues I&apos;ve had the pleasure of working with
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative min-h-[400px] sm:min-h-[350px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = Math.abs(offset.x) * velocity.x
                  if (swipe < -10000) {
                    paginate(1)
                  } else if (swipe > 10000) {
                    paginate(-1)
                  }
                }}
                className="absolute w-full"
              >
                <TestimonialCard testimonial={testimonials[currentIndex]} isActive={true} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-8">
            {/* Prev Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(-1)}
              className="w-12 h-12 glass-card rounded-full flex items-center justify-center hover:border-pink-500/30 transition-all group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-white group-hover:text-pink-400 transition-colors" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-pink-500 to-purple-500'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(1)}
              className="w-12 h-12 glass-card rounded-full flex items-center justify-center hover:border-pink-500/30 transition-all group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-white group-hover:text-pink-400 transition-colors" />
            </motion.button>
          </div>
        </div>

        {/* Client count */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-white-tertiary text-fluid-sm">
            Trusted by <span className="text-pink-400 font-semibold">25+</span> clients worldwide
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
