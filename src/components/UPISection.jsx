import { motion } from 'framer-motion'
import { useState } from 'react'

const UPISection = () => {
  const [copied, setCopied] = useState(false)
  const upiId = "cathmesiddhant@oksbi" // Replace with your actual UPI ID

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  return (
    <motion.section
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2.5 }}
      className="py-16 px-4"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 3 }}
          className="text-4xl md:text-5xl font-diwali text-yellow-400 mb-8"
        >
          Send Your Blessings 💰
        </motion.h2>

        {/* UPI Payment Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.3 }}
          className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 shadow-2xl"
        >
          {/* QR Code */}
          <div className="mb-6">
            <div className="w-48 h-48 mx-auto bg-white rounded-xl flex items-center justify-center border-4 border-yellow-400 shadow-lg p-2">
              <img 
                src="/qr-code.png" 
                alt="UPI QR Code" 
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="text-center hidden">
                <div className="text-6xl mb-2">📱</div>
                <p className="text-gray-600 font-poppins text-sm">
                  QR Code Placeholder
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Replace with your QR image
                </p>
              </div>
            </div>
          </div>

          {/* Scan to Pay Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.6 }}
            className="text-xl text-yellow-100 mb-6 font-poppins"
          >
            Scan to Pay
          </motion.p>

          {/* UPI ID Display */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.9 }}
            className="bg-black/30 border border-yellow-500/50 rounded-lg p-4 mb-6"
          >
            <p className="text-yellow-300 font-mono text-lg break-all">
              {upiId}
            </p>
          </motion.div>

          {/* Copy Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={copyToClipboard}
            className={`px-8 py-3 rounded-full font-poppins font-semibold transition-all duration-300 ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:from-yellow-400 hover:to-orange-400'
            }`}
          >
            {copied ? '✓ Copied!' : 'Copy UPI ID'}
          </motion.button>

          {/* Instructions */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 4.2 }}
            className="text-yellow-200 text-sm mt-4 font-poppins"
          >
            Click the button above to copy the UPI ID to your clipboard
          </motion.p>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 4.5 }}
          className="flex justify-center space-x-4 mt-8 text-2xl"
        >
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="text-yellow-400"
          >
            💰
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
            className="text-yellow-400"
          >
            💰
          </motion.span>
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
            className="text-yellow-400"
          >
            💰
          </motion.span>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default UPISection
