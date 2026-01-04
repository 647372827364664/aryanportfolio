'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Server, Cloud, Palette, Zap, Globe } from 'lucide-react'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
  SiDocker,
  SiAmazonwebservices,
  SiGit,
  SiFigma,
  SiAdobexd
} from 'react-icons/si'
import { MdDesignServices } from 'react-icons/md'

interface Skill {
  name: string
  level: number
  category: string
  icon: React.ReactNode
  iconColor: string
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Frontend': <Code2 className="w-5 h-5" />,
  'Backend': <Server className="w-5 h-5" />,
  'DevOps': <Cloud className="w-5 h-5" />,
  'Design': <Palette className="w-5 h-5" />,
}

const skills: Skill[] = [
  { name: 'React', level: 95, category: 'Frontend', icon: <SiReact />, iconColor: 'text-cyan-400' },
  { name: 'Next.js', level: 90, category: 'Frontend', icon: <SiNextdotjs />, iconColor: 'text-white' },
  { name: 'TypeScript', level: 92, category: 'Frontend', icon: <SiTypescript />, iconColor: 'text-blue-400' },
  { name: 'TailwindCSS', level: 95, category: 'Frontend', icon: <SiTailwindcss />, iconColor: 'text-teal-400' },
  { name: 'Node.js', level: 88, category: 'Backend', icon: <SiNodedotjs />, iconColor: 'text-green-500' },
  { name: 'Express', level: 85, category: 'Backend', icon: <SiExpress />, iconColor: 'text-white' },
  { name: 'PostgreSQL', level: 80, category: 'Backend', icon: <SiPostgresql />, iconColor: 'text-blue-300' },
  { name: 'MongoDB', level: 82, category: 'Backend', icon: <SiMongodb />, iconColor: 'text-green-400' },
  { name: 'GraphQL', level: 78, category: 'Backend', icon: <SiGraphql />, iconColor: 'text-pink-400' },
  { name: 'Docker', level: 75, category: 'DevOps', icon: <SiDocker />, iconColor: 'text-blue-400' },
  { name: 'AWS', level: 70, category: 'DevOps', icon: <SiAmazonwebservices />, iconColor: 'text-orange-400' },
  { name: 'Git', level: 90, category: 'DevOps', icon: <SiGit />, iconColor: 'text-orange-500' },
  { name: 'Figma', level: 85, category: 'Design', icon: <SiFigma />, iconColor: 'text-purple-400' },
  { name: 'UI/UX', level: 80, category: 'Design', icon: <MdDesignServices />, iconColor: 'text-pink-400' },
]

const SkillOrb = ({ skill, index }: { skill: Skill; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 })

  const size = 90 + (skill.level / 100) * 30 // Size based on skill level
  const colors = [
    'from-cyan-500/20 to-blue-500/20',
    'from-purple-500/20 to-pink-500/20',
    'from-amber-500/20 to-orange-500/20',
    'from-emerald-500/20 to-teal-500/20',
  ]
  const borderColors = [
    'border-cyan-500/30 hover:border-cyan-400/60',
    'border-purple-500/30 hover:border-purple-400/60',
    'border-amber-500/30 hover:border-amber-400/60',
    'border-emerald-500/30 hover:border-emerald-400/60',
  ]
  const colorIndex = index % 4

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.05, duration: 0.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.15, y: -8 }}
      className="relative group cursor-default"
    >
      <div
        className={`relative flex flex-col items-center justify-center rounded-full bg-gradient-to-br ${colors[colorIndex]} border-2 ${borderColors[colorIndex]} transition-all duration-300 backdrop-blur-sm`}
        style={{ width: size, height: size }}
      >
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${colors[colorIndex]} blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />

        {/* Icon */}
        <div className={`relative z-10 text-3xl md:text-4xl ${skill.iconColor} transition-all duration-300 group-hover:scale-110`}>
          {skill.icon}
        </div>

        {/* Level indicator ring */}
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-white/5"
            strokeWidth="3"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
          />
          <motion.circle
            className="text-white/50"
            strokeWidth="3"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: skill.level / 100 } : {}}
            transition={{ delay: index * 0.05 + 0.3, duration: 1, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Tooltip with name and level */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
        <div className="bg-black/90 px-3 py-1.5 rounded-lg border border-white/10">
          <span className="text-fluid-xs text-white font-medium">{skill.name}</span>
          <span className="text-fluid-xs text-white-tertiary ml-1">({skill.level}%)</span>
        </div>
      </div>
    </motion.div>
  )
}

const CategoryCard = ({ category, skills: categorySkills, index }: { category: string; skills: Skill[]; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="glass-card rounded-2xl p-6 sm:p-8"
    >
      {/* Category Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-white">
          {categoryIcons[category]}
        </div>
        <h3 className="text-fluid-lg md:text-fluid-xl font-semibold">{category}</h3>
      </div>

      {/* Skills Orbs */}
      <div className="flex flex-wrap gap-6 justify-center items-center py-4">
        {categorySkills.map((skill, idx) => (
          <SkillOrb key={skill.name} skill={skill} index={idx} />
        ))}
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const categories = Array.from(new Set(skills.map(s => s.category)))

  return (
    <section id="skills" className="relative py-20 sm:py-32 bg-black-surface overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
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
            className="inline-block px-4 py-1.5 rounded-full glass-card text-fluid-xs text-pink-400 mb-4"
          >
            <Zap className="w-3 h-3 inline mr-1" />
            Technical Skills
          </motion.span>
          <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
          <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {categories.map((category, catIndex) => (
            <CategoryCard
              key={category}
              category={category}
              skills={skills.filter(s => s.category === category)}
              index={catIndex}
            />
          ))}
        </div>

        {/* All Skills Tags with Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 sm:mt-16"
        >
          <h3 className="text-fluid-xl md:text-fluid-2xl font-semibold mb-6 text-center">
            <Globe className="w-5 h-5 inline mr-2 text-cyan-400" />
            Tech Stack
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + index * 0.02, duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 px-4 py-2 glass-card text-white-secondary rounded-full text-fluid-xs md:text-fluid-sm hover:border-pink-500/30 transition-all cursor-default"
              >
                <span className={`text-lg ${skill.iconColor}`}>{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
