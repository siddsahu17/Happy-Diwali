# Razorpay Payment Integration Setup

## Overview
The Happy Diwali website now includes a fully functional Razorpay payment integration that replaces the previous QR code section.

## Features
- ✅ Donation form with amount, name, email, and phone fields
- ✅ Razorpay checkout modal integration
- ✅ UPI, Cards, Net Banking, and Wallet payment methods
- ✅ Success message after payment
- ✅ Mobile and desktop responsive design
- ✅ Form validation and error handling
- ✅ Diwali-themed styling maintained

## Setup Instructions

### 1. Get Your Razorpay Keys
1. Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Go to Settings > API Keys
3. Generate your test API keys
4. Copy your `Key ID` and `Key Secret`

### 2. Update the Code
Replace the placeholder key in `src/components/UPISection.jsx`:

```javascript
// Line 73 - Replace this:
key: "rzp_test_yourKeyHere",

// With your actual key:
key: "rzp_test_YOUR_ACTUAL_KEY_HERE",
```

### 3. For Production
1. Switch to live mode in Razorpay dashboard
2. Replace test key with live key
3. Update the key in the code

## Testing
- Use Razorpay test cards for testing
- Test UPI flow with test UPI IDs
- Verify mobile responsiveness

## Payment Flow
1. User fills donation form
2. Clicks "Donate Now" button
3. Razorpay modal opens with payment options
4. User completes payment via UPI/Card/Net Banking
5. Success message displays
6. Form resets for next donation

## File Changes Made
- ✅ `src/components/UPISection.jsx` - Complete rewrite with Razorpay integration
- ✅ `src/App.jsx` - Updated import name
- ✅ `index.html` - Added Razorpay script
- ✅ `src/index.css` - Added responsive styles
- ✅ Removed QR code assets and instructions

## Browser Support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design for all screen sizes
