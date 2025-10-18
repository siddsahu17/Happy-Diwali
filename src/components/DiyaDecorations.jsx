import { motion } from 'framer-motion'

const DiyaDecorations = () => {
  const diyas = [
    { id: 1, x: '10%', y: '85%', delay: 0 },
    { id: 2, x: '20%', y: '90%', delay: 0.5 },
    { id: 3, x: '80%', y: '85%', delay: 1 },
    { id: 4, x: '90%', y: '90%', delay: 1.5 },
    { id: 5, x: '5%', y: '80%', delay: 2 },
    { id: 6, x: '95%', y: '80%', delay: 2.5 },
    { id: 7, x: '15%', y: '75%', delay: 3 },
    { id: 8, x: '85%', y: '75%', delay: 3.5 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {diyas.map((diya) => (
        <motion.div
          key={diya.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 0.8, 
            delay: diya.delay,
            type: "spring",
            stiffness: 100
          }}
          className="absolute"
          style={{ left: diya.x, top: diya.y }}
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: diya.delay
            }}
            className="relative"
          >
            {/* Diya Base */}
            <div className="w-12 h-12 bg-gradient-to-b from-orange-400 to-red-500 rounded-full shadow-lg flex items-center justify-center">
              {/* Flame */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-3 h-4 bg-gradient-to-t from-yellow-300 to-yellow-100 rounded-full"
              />
            </div>
            
            {/* Glow Effect */}
            <motion.div
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-yellow-400 rounded-full blur-md"
            />
          </motion.div>
        </motion.div>
      ))}

      {/* Additional floating elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4 }}
        className="absolute top-20 left-10"
      >
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 360]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-3xl"
        >
          🪔
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4.5 }}
        className="absolute top-32 right-16"
      >
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, -360]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-2xl"
        >
          🪔
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 5 }}
        className="absolute bottom-32 left-20"
      >
        <motion.div
          animate={{ 
            y: [0, -25, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-4xl"
        >
          🪔
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 5.5 }}
        className="absolute bottom-20 right-10"
      >
        <motion.div
          animate={{ 
            y: [0, -18, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-3xl"
        >
          🪔
        </motion.div>
      </motion.div>
    </div>
  )
}

export default DiyaDecorations
