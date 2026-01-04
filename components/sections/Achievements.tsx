'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Star, Trophy, Medal, GraduationCap, Zap, CheckCircle, Calendar, Building2 } from 'lucide-react'
import { SiAmazonwebservices, SiGooglecloud, SiMeta, SiUpwork } from 'react-icons/si'

interface Achievement {
  id: number
  title: string
  issuer: string
  date: string
  description: string
  type: 'certification' | 'award' | 'achievement'
  icon: React.ElementType
  brandIcon?: React.ElementType
  gradient: string
  verified?: boolean
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2024',
    description: 'Professional level certification demonstrating expertise in AWS cloud infrastructure',
    type: 'certification',
    icon: Award,
    brandIcon: SiAmazonwebservices,
    gradient: 'from-amber-500/20 to-orange-500/20',
    verified: true,
  },
  {
    id: 2,
    title: 'Google Cloud Professional',
    issuer: 'Google Cloud',
    date: '2023',
    description: 'Certified professional cloud architect with expertise in GCP services',
    type: 'certification',
    icon: Award,
    brandIcon: SiGooglecloud,
    gradient: 'from-blue-500/20 to-cyan-500/20',
    verified: true,
  },
  {
    id: 3,
    title: 'Top Rated Freelancer',
    issuer: 'Upwork',
    date: '2023',
    description: 'Achieved top-rated status with 100% job success score',
    type: 'achievement',
    icon: Star,
    brandIcon: SiUpwork,
    gradient: 'from-emerald-500/20 to-green-500/20',
  },
  {
    id: 4,
    title: 'React Advanced Certification',
    issuer: 'Meta',
    date: '2023',
    description: 'Advanced certification in React and modern frontend development',
    type: 'certification',
    icon: GraduationCap,
    brandIcon: SiMeta,
    gradient: 'from-blue-500/20 to-indigo-500/20',
    verified: true,
  },
  {
    id: 5,
    title: 'Hackathon Winner',
    issuer: 'TechCon 2022',
    date: '2022',
    description: 'First place in national hackathon for innovative web application',
    type: 'award',
    icon: Trophy,
    gradient: 'from-yellow-500/20 to-amber-500/20',
  },
  {
    id: 6,
    title: 'Full Stack Bootcamp Graduate',
    issuer: 'Coding Academy',
    date: '2021',
    description: 'Completed intensive full-stack development program with distinction',
    type: 'certification',
    icon: Medal,
    gradient: 'from-purple-500/20 to-pink-500/20',
    verified: true,
  },
]

const typeConfig = {
  certification: {
    label: 'Certification',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
  },
  award: {
    label: 'Award',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  achievement: {
    label: 'Achievement',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
  },
}

const AchievementCard = ({ achievement, index }: { achievement: Achievement; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const Icon = achievement.icon
  const BrandIcon = achievement.brandIcon
  const config = typeConfig[achievement.type]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative group"
    >
      {/* Verified badge */}
      {achievement.verified && (
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
          className="absolute -top-2 -right-2 z-10 flex items-center gap-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-2.5 py-1 rounded-full text-xs font-medium shadow-lg"
        >
          <CheckCircle className="w-3 h-3" />
          Verified
        </motion.div>
      )}

      <div className="glass-card rounded-2xl p-6 h-full hover:border-pink-500/30 transition-all duration-300">
        {/* Header with Icon and Type */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            {BrandIcon ? (
              <BrandIcon className="w-7 h-7 text-white" />
            ) : (
              <Icon className="w-7 h-7 text-white" />
            )}
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color} border ${config.borderColor}`}>
            {config.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-fluid-lg md:text-fluid-xl font-bold mb-2 text-white group-hover:text-pink-400 transition-colors duration-300">
          {achievement.title}
        </h3>

        {/* Issuer and Date */}
        <div className="flex flex-wrap items-center gap-3 mb-3 text-white-tertiary text-fluid-sm">
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-purple-400" />
            <span>{achievement.issuer}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>{achievement.date}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-fluid-sm text-white-secondary leading-relaxed">
          {achievement.description}
        </p>
      </div>

      {/* Glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-br ${achievement.gradient} rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300 -z-10`} />
    </motion.div>
  )
}

const Achievements = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  // Group achievements by type
  const certifications = achievements.filter(a => a.type === 'certification')
  const awards = achievements.filter(a => a.type === 'award' || a.type === 'achievement')

  return (
    <section id="achievements" className="relative py-20 sm:py-32 bg-black-surface overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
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
            <Trophy className="w-3 h-3 inline mr-1" />
            Recognition
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
            Achievements & <span className="text-name-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
          <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
            Recognition and certifications earned throughout my journey
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          {[
            { count: certifications.length, label: 'Certifications', icon: GraduationCap, color: 'text-cyan-400' },
            { count: awards.length, label: 'Awards', icon: Trophy, color: 'text-yellow-400' },
            { count: achievements.length, label: 'Total', icon: Zap, color: 'text-pink-400' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
              <div className="text-fluid-2xl font-bold text-white">{stat.count}</div>
              <div className="text-fluid-xs text-white-tertiary">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {achievements.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
