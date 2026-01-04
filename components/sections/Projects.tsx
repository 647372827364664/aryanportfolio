'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { X, ExternalLink, Github, Layers, Sparkles, Eye, Code2, Smartphone, Globe, Server, Palette } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  tech: string[]
  image: string
  category: string
  categoryIcon: React.ElementType
  gradient: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with seamless checkout experience',
    longDescription: 'Built a full-featured e-commerce platform with real-time inventory management, secure payment processing, and an intuitive admin dashboard. Implemented advanced search and filtering capabilities, product recommendations, and a smooth checkout flow.',
    tech: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'TailwindCSS'],
    image: '/project1.jpg',
    category: 'Web App',
    categoryIcon: Globe,
    gradient: 'from-pink-500/20 to-purple-500/20',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 2,
    title: 'AI Analytics Dashboard',
    description: 'Real-time data visualization with AI-powered insights',
    longDescription: 'Developed an enterprise analytics platform featuring real-time data processing, predictive analytics using machine learning models, and interactive visualizations. Integrated with multiple data sources and provided actionable insights.',
    tech: ['React', 'Python', 'TensorFlow', 'D3.js', 'FastAPI'],
    image: '/project2.jpg',
    category: 'AI/ML',
    categoryIcon: Sparkles,
    gradient: 'from-cyan-500/20 to-blue-500/20',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness tracking application',
    longDescription: 'Created a comprehensive fitness tracking app with workout planning, progress tracking, and social features. Integrated with wearable devices and implemented gamification elements to increase user engagement.',
    tech: ['React Native', 'Node.js', 'MongoDB', 'Redux', 'Socket.io'],
    image: '/project3.jpg',
    category: 'Mobile',
    categoryIcon: Smartphone,
    gradient: 'from-emerald-500/20 to-teal-500/20',
    githubUrl: 'https://github.com',
  },
  {
    id: 4,
    title: 'SaaS Project Management',
    description: 'Collaborative project management tool for teams',
    longDescription: 'Built a modern project management platform with real-time collaboration, task automation, time tracking, and comprehensive reporting. Designed for scalability with multi-tenant architecture.',
    tech: ['Vue.js', 'GraphQL', 'PostgreSQL', 'Redis', 'Docker'],
    image: '/project4.jpg',
    category: 'SaaS',
    categoryIcon: Server,
    gradient: 'from-amber-500/20 to-orange-500/20',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 5,
    title: 'Blockchain Marketplace',
    description: 'Decentralized NFT marketplace',
    longDescription: 'Developed a decentralized marketplace for digital assets with smart contract integration, wallet connectivity, and IPFS storage. Implemented advanced filtering, bidding systems, and creator royalties.',
    tech: ['React', 'Solidity', 'Ethers.js', 'IPFS', 'Hardhat'],
    image: '/project5.jpg',
    category: 'Web3',
    categoryIcon: Code2,
    gradient: 'from-purple-500/20 to-pink-500/20',
    liveUrl: 'https://example.com',
  },
  {
    id: 6,
    title: 'Design System Library',
    description: 'Comprehensive UI component library',
    longDescription: 'Created a feature-rich design system with 50+ reusable components, theming support, and comprehensive documentation. Built with accessibility in mind and published as an npm package.',
    tech: ['React', 'Storybook', 'TypeScript', 'Radix UI', 'Framer Motion'],
    image: '/project6.jpg',
    category: 'UI/UX',
    categoryIcon: Palette,
    gradient: 'from-rose-500/20 to-pink-500/20',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
]

const ProjectCard = ({ project, onClick, index }: { project: Project; onClick: () => void; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const Icon = project.categoryIcon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className="relative group cursor-pointer"
    >
      {/* Featured badge */}
      {project.featured && (
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
          className="absolute -top-3 -right-3 z-20 flex items-center gap-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
        >
          <Sparkles className="w-3 h-3" />
          Featured
        </motion.div>
      )}

      <div className="glass-card rounded-2xl overflow-hidden hover:border-pink-500/30 transition-all duration-300">
        {/* Project Image Area */}
        <div className={`relative w-full aspect-video bg-gradient-to-br ${project.gradient} overflow-hidden`}>
          {/* Placeholder pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Icon className="w-10 h-10 text-white/60" />
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              className="flex items-center gap-2 text-white text-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              View Details
            </motion.div>
          </div>

          {/* Category badge */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full text-xs font-medium text-white">
            <Icon className="w-3 h-3" />
            {project.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="text-fluid-lg md:text-fluid-xl font-bold mb-2 text-white group-hover:text-pink-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-white-secondary text-fluid-sm mb-4 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="text-xs px-2.5 py-1 bg-white/5 text-white-tertiary rounded-full border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="text-xs px-2.5 py-1 bg-white/5 text-white-tertiary rounded-full border border-white/5">
                +{project.tech.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-br ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300 -z-10`} />
    </motion.div>
  )
}

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const Icon = project.categoryIcon

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl glass-card rounded-2xl overflow-hidden max-h-[90vh] flex flex-col border-pink-500/20"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto no-scrollbar flex-1">
          {/* Hero image */}
          <div className={`relative w-full aspect-video bg-gradient-to-br ${project.gradient}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Icon className="w-12 h-12 text-white/60" />
              </div>
            </div>
            {/* Category badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full text-xs font-medium text-white">
              <Icon className="w-3 h-3" />
              {project.category}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Title */}
            <div>
              <h2 className="text-fluid-2xl md:text-fluid-3xl font-bold mb-2 text-name-gradient">{project.title}</h2>
              <p className="text-white-secondary text-fluid-base leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-fluid-lg font-semibold mb-3 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-pink-400" />
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-4 py-2 glass-card text-fluid-sm rounded-full text-white-secondary"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Links */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 btn-primary rounded-full font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Live</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 btn-secondary rounded-full font-medium"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <>
      <section id="projects" className="relative py-20 sm:py-32 bg-black overflow-hidden">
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
              <Layers className="w-3 h-3 inline mr-1" />
              Portfolio
            </motion.span>
            <h2 className="text-fluid-3xl md:text-fluid-4xl font-bold mb-4">
              Featured <span className="text-name-gradient">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-4 rounded-full" />
            <p className="text-white-secondary text-fluid-base md:text-fluid-lg max-w-2xl mx-auto">
              A collection of my best work, showcasing expertise across various technologies
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  )
}

export default Projects
