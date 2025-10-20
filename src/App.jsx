import { motion } from 'framer-motion'
import Hero from './components/Hero'
import PaymentSection from './components/UPISection'
import Fireworks from './components/Fireworks'
import DiyaDecorations from './components/DiyaDecorations'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Fireworks */}
      <Fireworks />
      
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <Hero />
        <PaymentSection />
      </motion.div>
      
      {/* Animated Diya Decorations */}
      <DiyaDecorations />
    </div>
  )
}

export default App
