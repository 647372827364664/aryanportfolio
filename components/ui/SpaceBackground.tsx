'use client'

import { motion } from 'framer-motion'

const SpaceBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep Space Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/20 to-black" />

      {/* Massive Black Hole - Center */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 50, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[400px] h-[400px]">
          {/* Event Horizon */}
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-transparent via-purple-500/5 to-transparent blur-xl" />
          <div className="absolute inset-8 rounded-full bg-gradient-radial from-black via-purple-900/20 to-transparent" />
          <div className="absolute inset-16 rounded-full bg-black shadow-[0_0_100px_40px_rgba(139,92,246,0.1)]" />
          {/* Singularity */}
          <div className="absolute inset-[45%] rounded-full bg-black shadow-[0_0_50px_20px_rgba(0,0,0,0.9)]" />

          {/* Accretion Disk */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-purple-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-8 rounded-full border-2 border-blue-500/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {/* Large Planet 1 - Jupiter-like */}
      <motion.div
        className="absolute top-[15%] right-[10%]"
        animate={{
          y: [0, 20, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[200px] h-[200px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-900/30 via-yellow-900/20 to-orange-950/30 shadow-[0_0_60px_20px_rgba(234,88,12,0.1)]" />
          {/* Planet Bands */}
          <div className="absolute top-1/3 w-full h-1 bg-gradient-to-r from-transparent via-orange-800/40 to-transparent" />
          <div className="absolute top-1/2 w-full h-2 bg-gradient-to-r from-transparent via-orange-700/30 to-transparent" />
          <div className="absolute top-2/3 w-full h-1 bg-gradient-to-r from-transparent via-orange-900/40 to-transparent" />
          {/* Great Red Spot */}
          <div className="absolute top-[40%] right-[20%] w-12 h-8 rounded-full bg-red-900/40 blur-sm" />
        </div>
      </motion.div>

      {/* Large Planet 2 - Earth-like */}
      <motion.div
        className="absolute bottom-[20%] left-[8%]"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 45, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[180px] h-[180px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-900/40 via-green-900/20 to-blue-950/40 shadow-[0_0_50px_15px_rgba(59,130,246,0.1)]" />
          {/* Continents */}
          <div className="absolute top-1/4 left-1/4 w-12 h-16 rounded-full bg-green-900/30 blur-sm" />
          <div className="absolute bottom-1/3 right-1/4 w-16 h-12 rounded-full bg-green-800/30 blur-sm" />
          {/* Clouds */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/5 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Saturn-like Planet with Rings */}
      <motion.div
        className="absolute top-[60%] right-[15%]"
        animate={{
          y: [0, 30, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 70, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[160px] h-[160px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-900/30 via-amber-900/25 to-yellow-950/30 shadow-[0_0_40px_15px_rgba(251,191,36,0.1)]" />
          {/* Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[60px]">
            <div className="absolute inset-0 rounded-full border-4 border-amber-800/20" />
            <div className="absolute inset-2 rounded-full border-2 border-yellow-700/15" />
            <div className="absolute inset-4 rounded-full border border-amber-900/10" />
          </div>
        </div>
      </motion.div>

      {/* Mars-like Red Planet */}
      <motion.div
        className="absolute top-[35%] left-[15%]"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[120px] h-[120px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-900/35 via-orange-900/25 to-red-950/35 shadow-[0_0_30px_10px_rgba(220,38,38,0.1)]" />
          {/* Surface features */}
          <div className="absolute top-1/4 right-1/3 w-6 h-6 rounded-full bg-red-950/40 blur-sm" />
          <div className="absolute bottom-1/3 left-1/4 w-8 h-4 rounded-full bg-orange-950/30 blur-sm" />
        </div>
      </motion.div>

      {/* Ice Planet */}
      <motion.div
        className="absolute bottom-[35%] right-[25%]"
        animate={{
          y: [0, 20, 0],
          rotate: [0, 360],
        }}
        transition={{
          y: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 55, repeat: Infinity, ease: 'linear' },
        }}
      >
        <div className="relative w-[100px] h-[100px]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-900/30 via-blue-900/20 to-cyan-950/30 shadow-[0_0_25px_10px_rgba(6,182,212,0.08)]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/5 to-transparent" />
        </div>
      </motion.div>

      {/* Asteroid Belt */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`asteroid-${i}`}
          className="absolute w-2 h-2 bg-gray-500/30 rounded-sm"
          style={{
            left: `${20 + (i * 5)}%`,
            top: `${45 + Math.sin(i) * 10}%`,
          }}
          animate={{
            x: [0, Math.random() * 30 - 15, 0],
            y: [0, Math.random() * 30 - 15, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Distant Stars (Static for performance) */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Nebula Clouds */}
      <motion.div
        className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-purple-500/[0.04] rounded-full blur-[80px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-[70px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Comet */}
      <motion.div
        className="absolute top-[20%] left-[-100px]"
        animate={{
          x: [0, 2000],
          y: [0, 300],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatDelay: 10,
          ease: 'easeInOut',
        }}
      >
        <div className="relative">
          <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_20px_5px_rgba(255,255,255,0.5)]" />
          {/* Comet Tail */}
          <div className="absolute top-1/2 left-full w-[100px] h-[2px] bg-gradient-to-r from-white/50 via-blue-300/30 to-transparent blur-sm" />
        </div>
      </motion.div>
    </div>
  )
}

export default SpaceBackground
