'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { Briefcase, Code2, Users, Award, Rocket, MapPin, Calendar, GraduationCap, Heart } from 'lucide-react'

// Animated counter component
const Counter = ({ end, label, icon: Icon, delay = 0 }: { end: number; label: string; icon: React.ElementType; delay?: number }) => {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 })

  useEffect(() => {
    if (inView) {
      const duration = 2000
      let startTime: number | null = null
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      setTimeout(() => requestAnimationFrame(animate), delay * 100)
    }
  }, [inView, end, delay])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: delay * 0.1, duration: 0.5 }}
      className="relative group"
    >
      <div className="glass-card rounded-2xl p-6 text-center hover:border-pink-500/30 transition-all duration-300">
        {/* Icon */}
        <div className="mx-auto w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6 text-pink-400" />
        </div>
        {/* Counter */}
        <div className="text-fluid-3xl md:text-fluid-4xl font-bold mb-1">
          <span className="text-name-gradient">{count}</span>
          <span className="text-pink-400">+</span>
        </div>
        <div className="text-fluid-sm text-white-tertiary">{label}</div>
      </div>
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
    </motion.div>
  )
}

// Timeline item with enhanced styling
const TimelineItem = ({ year, title, description, icon: Icon, index }: { year: string; title: string; description: string; icon: React.ElementType; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="relative pl-10 pb-10 last:pb-0 group"
    >
      {/* Timeline line */}
      <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500/50 via-purple-500/30 to-transparent group-last:bg-none" />

      {/* Timeline dot with icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.2 + 0.2, type: 'spring', stiffness: 300 }}
        className="absolute left-0 top-0 w-7 h-7 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.5)]"
      >
        <Icon className="w-3.5 h-3.5 text-white" />
      </motion.div>

      {/* Content Card */}
      <div className="glass-card rounded-xl p-5 hover:border-pink-500/30 transition-all duration-300 group-hover:translate-x-1">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4 text-pink-400" />
          <span className="text-pink-400 text-fluid-sm font-semibold">{year}</span>
        </div>
        <h4 className="text-fluid-lg font-bold mb-2 text-white">{title}</h4>
        <p className="text-white-secondary text-fluid-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

// Info card component
const InfoCard = ({ icon: Icon, label, value, gradient }: { icon: React.ElementType; label: string; value: string; gradient: string }) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.02 }}
    className="glass-card rounded-xl p-4 flex items-center gap-4"
  >
    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <div className="text-fluid-xs text-white-tertiary">{label}</div>
      <div className="text-fluid-sm font-medium text-white">{value}</div>
    </div>
  </motion.div>
)

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  const stats = [
    { end: 25, label: 'Projects Completed', icon: Briefcase },
    { end: 10, label: 'Apps Built', icon: Code2 },
    { end: 40, label: 'Clients Served', icon: Users },
    { end: 5, label: 'Years Experience', icon: Award },
  ]

  const timeline = [
    {
      year: '2021',
      title: 'Junior Developer at Startup Ventures',
      description: 'Started my professional journey in software development. Learned fundamentals of web development, version control, and assisted senior developers in building client applications.',
      icon: Code2
    },
    {
      year: '2022',
      title: 'Full Stack Developer at Dark Hosting',
      description: 'Developed responsive web applications using modern frameworks. Participated in agile sprints and implemented best practices in code quality and testing.',
      icon: Briefcase
    },
    {
      year: '2024',
      title: 'Senior Full Stack Developer at Universal Cloud',
      description: 'Built and maintained 15+ client projects. Collaborated with design teams, optimized performance, and integrated third-party APIs and payment gateways.',
      icon: GraduationCap
    },
    {
      year: '2026',
      title: 'Founded DarkAura Technologies',
      description: 'Launched my own company focused on building modern, scalable, and high-performance digital products. Owning the full stack—from concept to deployment.',
      icon: Rocket
    },
  ]

  return (
    <section id="about" className="relative py-20 sm:py-32 bg-black overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
            <Rocket className="w-3 h-3 inline mr-1" />
            Get to know me
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
            About <span className="text-name-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Main Content - Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20">

          {/* Left Side - Portrait with effects */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-2xl opacity-70" />

              {/* Main container */}
              <div className="relative rounded-2xl overflow-hidden">
                {/* Gradient border */}
                <div className="absolute inset-0 p-[2px] bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 rounded-2xl">
                  <div className="w-full h-full bg-black rounded-2xl" />
                </div>

                {/* Image area */}
                <div className="relative p-1">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden">
                    <img
                      src="https://res.cloudinary.com/dtdvxpflh/image/upload/v1767476326/1765108919184_r1udns.jpg"
                      alt="Aryan Thakur"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-16 h-16 glass-card rounded-xl flex items-center justify-center"
              >
                <Code2 className="w-8 h-8 text-pink-400" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 w-14 h-14 glass-card rounded-xl flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-purple-400" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Bio & Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6"
          >
            {/* Bio text */}
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <p className="text-fluid-base md:text-fluid-lg text-white/80 leading-relaxed font-light tracking-wide">
                I&apos;m a <span className="text-pink-400 font-medium">Full Stack Developer</span> and the <span className="text-cyan-400 font-medium">Founder of DarkAura Technologies</span>, focused on building modern, scalable, and high-performance digital solutions. I work across the full development lifecycle—from <span className="text-white font-medium">system design</span> and <span className="text-white font-medium">backend architecture</span> to clean, intuitive user interfaces.
              </p>
              <p className="text-fluid-base md:text-fluid-lg text-white/80 leading-relaxed font-light tracking-wide">
                With a strong emphasis on <span className="underline decoration-purple-500/50 underline-offset-4">code quality</span>, <span className="underline decoration-cyan-500/50 underline-offset-4">performance</span>, and <span className="underline decoration-pink-500/50 underline-offset-4">security</span>, I transform ideas into reliable, production-ready products. My work reflects <span className="text-white font-medium">precision, structure, and long-term scalability</span> rather than quick fixes.
              </p>
              <p className="text-fluid-base md:text-fluid-lg text-white/80 leading-relaxed font-light tracking-wide">
                Beyond development, I&apos;m deeply invested in exploring new technologies, contributing to open-source projects, and sharing practical knowledge with the developer community. At <span className="text-pink-400 font-medium">DarkAura Technologies</span>, my goal is simple: create powerful digital experiences with <span className="text-purple-400 font-medium">clarity</span>, <span className="text-cyan-400 font-medium">discipline</span>, and <span className="text-pink-400 font-medium">impact</span>.
              </p>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <InfoCard
                icon={MapPin}
                label="Location"
                value="Remote"
                gradient="from-pink-500/20 to-purple-500/20"
              />
              <InfoCard
                icon={GraduationCap}
                label="Specialization"
                value="Full Stack"
                gradient="from-cyan-500/20 to-blue-500/20"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <Counter key={stat.label} {...stat} delay={index} />
          ))}
        </motion.div>

        {/* Timeline / Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <h3 className="text-fluid-2xl md:text-fluid-3xl font-bold mb-10 flex items-center gap-3">
            <Rocket className="w-7 h-7 text-pink-400" />
            My <span className="text-name-gradient">Journey</span>
          </h3>
          <div className="max-w-3xl">
            {timeline.map((item, index) => (
              <TimelineItem key={item.year} {...item} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
