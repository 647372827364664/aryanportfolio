'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar, MapPin, ExternalLink, Building2, Sparkles } from 'lucide-react'

interface ExperienceItem {
  id: number
  company: string
  position: string
  location: string
  period: string
  description: string[]
  technologies: string[]
  current?: boolean
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: 'DarkAura Technologies',
    position: 'Founder | Owner',
    location: 'Remote',
    period: '2026 – Present',
    current: true,
    description: [
      'Turning ideas into production-ready digital products',
      'Designing scalable systems with precision and clarity',
      'Owning the full stack—from concept to deployment',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'AWS', 'Docker', 'PostgreSQL'],
  },
  {
    id: 2,
    company: 'Universal Cloud',
    position: 'Senior Full Stack Developer',
    location: 'Hybrid',
    period: '2024 – 2025',
    description: [
      'Built and maintained 15+ client projects from concept to deployment',
      'Collaborated with design teams to implement pixel-perfect UIs',
      'Optimized application performance improving load times by 60%',
      'Integrated third-party APIs and payment gateways',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'TailwindCSS'],
  },
  {
    id: 3,
    company: 'Dark Hosting',
    position: 'Full Stack Developer',
    location: 'Remote',
    period: '2022 – 2024',
    description: [
      'Developed responsive web applications using modern frameworks',
      'Participated in agile development sprints and daily standups',
      'Fixed bugs and implemented new features based on user feedback',
      'Implemented best practices in code quality and testing',
    ],
    technologies: ['JavaScript', 'React', 'CSS', 'REST APIs'],
  },
  {
    id: 4,
    company: 'Startup Ventures',
    position: 'Junior Developer',
    location: 'On-site',
    period: '2021 – 2022',
    description: [
      'Started journey into professional software development',
      'Learned fundamentals of web development and version control',
      'Assisted senior developers in building client applications',
      'Gained hands-on experience with JavaScript and React ecosystem',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Git', 'React'],
  },
]

const ExperienceCard = ({ experience, index }: { experience: ExperienceItem; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative group"
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500/50 via-purple-500/30 to-transparent hidden lg:block" />

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.15 + 0.2, type: 'spring', stiffness: 300 }}
        className="absolute left-[22px] top-8 w-4 h-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_15px_rgba(236,72,153,0.5)] hidden lg:flex items-center justify-center z-10"
      >
        <div className="w-2 h-2 rounded-full bg-white" />
      </motion.div>

      {/* Card */}
      <div className="lg:ml-16 glass-card rounded-2xl p-6 sm:p-8 hover:border-pink-500/30 transition-all duration-300 group-hover:translate-x-1">
        {/* Current Badge */}
        {experience.current && (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={inView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
            className="absolute -top-3 right-6 flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1.5 rounded-full text-fluid-xs font-semibold shadow-lg"
          >
            <Sparkles className="w-3 h-3" />
            Current
          </motion.div>
        )}

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
          <div className="flex-1">
            {/* Position */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-pink-400" />
              </div>
              <h3 className="text-fluid-xl md:text-fluid-2xl font-bold text-white group-hover:text-pink-gradient transition-all duration-300">
                {experience.position}
              </h3>
            </div>

            {/* Company */}
            <div className="flex items-center gap-2 mb-3 ml-[52px]">
              <Building2 className="w-4 h-4 text-purple-400" />
              <h4 className="text-fluid-lg text-white-secondary font-medium">{experience.company}</h4>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-4 ml-[52px]">
              <div className="flex items-center gap-1.5 text-white-tertiary text-fluid-sm">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-1.5 text-white-tertiary text-fluid-sm">
                <MapPin className="w-4 h-4 text-pink-400" />
                <span>{experience.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <ul className="space-y-3 mb-6">
          {experience.description.map((item, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15 + 0.4 + idx * 0.1, duration: 0.5 }}
              className="flex items-start gap-3 text-white-secondary text-fluid-sm md:text-fluid-base"
            >
              <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400" />
              <span className="leading-relaxed">{item}</span>
            </motion.li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech, idx) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.15 + 0.6 + idx * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-3 py-1.5 glass-card text-fluid-xs rounded-full text-white-secondary hover:text-pink-400 hover:border-pink-500/30 transition-all cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="relative py-20 sm:py-32 bg-black-surface overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-10 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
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
            <Briefcase className="w-3 h-3 inline mr-1" />
            Career Path
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
            Work <span className="text-name-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
          <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
            My professional journey and the impact I&apos;ve made along the way
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 lg:space-y-10">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index} />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-secondary text-white font-medium group"
          >
            <span>Let&apos;s Work Together</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
