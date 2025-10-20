import { motion } from 'framer-motion'
import { useState } from 'react'

const PaymentSection = () => {
  const [formData, setFormData] = useState({
    amount: '',
    name: '',
    email: '',
    phone: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const validateForm = () => {
    if (!formData.amount || formData.amount <= 0) {
      setError('Please enter a valid amount')
      return false
    }
    if (!formData.name.trim()) {
      setError('Please enter your name')
      return false
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please enter a valid email')
      return false
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setError('Please enter a valid phone number')
      return false
    }
    return true
  }

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handlePayment = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setError('')

    try {
      const razorpayLoaded = await loadRazorpayScript()
      if (!razorpayLoaded) {
        setError('Failed to load payment gateway')
        setIsLoading(false)
        return
      }

      const options = {
        key: "rzp_test_RVevkVrT6yPpay", // Replace with your actual Razorpay key
        amount: formData.amount * 100, // Convert to paise
        currency: "INR",
        name: "Happy Diwali Donation",
        description: "Thank you for your contribution to Diwali celebrations",
        image: "/vite.svg",
        handler: function (response) {
          console.log('Payment successful:', response)
          setShowSuccess(true)
          setIsLoading(false)
          // Reset form
          setFormData({
            amount: '',
            name: '',
            email: '',
            phone: ''
          })
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        notes: {
          address: "Diwali Celebration Donation",
          donation_type: "Diwali Blessings"
        },
        theme: {
          color: "#f59e0b"
        },
        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true
        },
        modal: {
          ondismiss: function() {
            setIsLoading(false)
          }
        },
        retry: {
          enabled: true,
          max_count: 3
        },
        timeout: 300,
        remember_customer: true
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error('Payment error:', error)
      setError('Payment failed. Please try again.')
      setIsLoading(false)
    }
  }

  if (showSuccess) {
    return (
      <motion.section
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5 }}
        className="py-16 px-4"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 3 }}
            className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8 shadow-2xl"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-4xl md:text-5xl font-diwali text-green-400 mb-4">
              Thank You!
            </h2>
            <p className="text-xl text-green-100 mb-6 font-poppins">
              Your contribution has been received successfully!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSuccess(false)}
              className="px-8 py-3 rounded-full font-poppins font-semibold bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-400 hover:to-emerald-400 transition-all duration-300"
            >
              Make Another Donation
            </motion.button>
          </motion.div>
        </div>
      </motion.section>
    )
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

        {/* Payment Form Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.3 }}
          className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 shadow-2xl"
        >
          {/* Donation Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.6 }}
            className="text-6xl mb-6"
          >
            🪔
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.9 }}
            className="space-y-4 payment-form"
          >
            {/* Amount Input */}
            <div className="text-left">
              <label className="block text-yellow-200 text-sm font-poppins mb-2">
                Donation Amount (₹)
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="Enter amount"
                min="1"
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-yellow-500/50 text-yellow-100 placeholder-yellow-300/70 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                required
              />
            </div>

            {/* Name Input */}
            <div className="text-left">
              <label className="block text-yellow-200 text-sm font-poppins mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-yellow-500/50 text-yellow-100 placeholder-yellow-300/70 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                required
              />
            </div>

            {/* Email Input */}
            <div className="text-left">
              <label className="block text-yellow-200 text-sm font-poppins mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-yellow-500/50 text-yellow-100 placeholder-yellow-300/70 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                required
              />
            </div>

            {/* Phone Input */}
            <div className="text-left">
              <label className="block text-yellow-200 text-sm font-poppins mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-yellow-500/50 text-yellow-100 placeholder-yellow-300/70 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm font-poppins bg-red-900/20 border border-red-500/30 rounded-lg p-3"
              >
                {error}
              </motion.div>
            )}

            {/* Donate Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePayment}
              disabled={isLoading}
              className={`w-full px-8 py-4 rounded-full font-poppins font-semibold transition-all duration-300 ${
                isLoading
                  ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:from-yellow-400 hover:to-orange-400'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                'Send Blessings to Kittu'
              )}
            </motion.button>
          </motion.div>

          {/* Payment Methods Info */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 4.2 }}
            className="text-yellow-200 text-sm mt-6 font-poppins"
          >
            Secure payment via UPI, Cards, Net Banking & Wallets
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

export default PaymentSection
