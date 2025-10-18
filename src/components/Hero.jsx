import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-4xl mx-auto">
        {/* Main Diwali Greeting */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.5,
            type: "spring",
            stiffness: 100
          }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-diwali font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 sparkle">
             Happy Diwali 2025 
          </h1>
        </motion.div>

        {/* Greeting Message */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl text-yellow-100 font-poppins leading-relaxed max-w-3xl mx-auto">
            Wishing you prosperity, happiness, and light this Diwali! 
            May this festival of lights bring joy, success, and countless blessings to you and your family.
          </p>
        </motion.div>

        {/* Author Name */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mb-8"
        >
          <p className="text-2xl md:text-3xl font-great-vibes text-yellow-300">
            — Siddhant Kumar Sahu
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="flex justify-center space-x-8 text-4xl"
        >
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-yellow-400"
          >
            🪔
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="text-yellow-400"
          >
            🪔
          </motion.span>
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="text-yellow-400"
          >
            🪔
          </motion.span>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
