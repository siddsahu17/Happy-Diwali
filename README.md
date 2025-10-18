# 🪔 Happy Diwali 2025 Greeting Webpage

A beautiful, responsive Diwali greeting webpage built with React, Vite, and Tailwind CSS featuring animated fireworks, glowing diyas, and UPI payment integration.

## ✨ Features

- **Vibrant Diwali Theme**: Dark background with golden/yellow accents
- **Animated Elements**: Flickering diyas, fireworks, and glowing text
- **UPI Payment Section**: QR code placeholder and copy-to-clipboard functionality
- **Responsive Design**: Works perfectly on mobile and desktop
- **Smooth Animations**: Framer Motion powered transitions
- **Indian Festive Fonts**: Dancing Script, Great Vibes, and Poppins

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🎨 Customization

### Replace UPI Details

1. Open `src/components/UPISection.jsx`
2. Update the `upiId` variable with your UPI ID:
   ```javascript
   const upiId = "your-upi-id@upi" // Replace with your actual UPI ID
   ```

3. Replace the QR code placeholder:
   - Add your QR code image to `src/assets/qr.png`
   - Update the image source in the component

### Customize Greeting

1. Open `src/components/Hero.jsx`
2. Update the greeting text and author name
3. Modify the year in the title

### Add Background Music (Optional)

To add background music:

1. Add an audio file to `src/assets/`
2. Import and use it in `App.jsx`
3. Add a music toggle button

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx           # Main greeting section
│   ├── UPISection.jsx     # UPI payment section
│   ├── Fireworks.jsx      # Animated fireworks background
│   └── DiyaDecorations.jsx # Animated diya decorations
├── assets/
│   ├── diya.png          # Diya image (optional)
│   └── qr.png            # Your UPI QR code
├── App.jsx               # Main app component
├── main.jsx              # React entry point
└── index.css             # Global styles
```

## 🎯 Key Components

### Hero Component
- Animated "Happy Diwali" title with glow effect
- Fade-in greeting message
- Author signature in elegant script

### UPI Section
- QR code display (placeholder included)
- Copy-to-clipboard functionality
- Toast notification on successful copy

### Fireworks Animation
- Canvas-based particle system
- Random firework generation
- Smooth particle physics

### Diya Decorations
- Floating diya lamps around the page
- Flickering flame animations
- Glow effects and smooth movements

## 🎨 Styling

The project uses Tailwind CSS with custom animations:

- **Glow Effect**: Animated text shadows
- **Flicker Animation**: Diya flame effects
- **Float Animation**: Gentle up-down movement
- **Sparkle Animation**: Text entrance effects

## 📱 Responsive Design

- Mobile-first approach
- Flexible typography scaling
- Touch-friendly buttons
- Optimized for all screen sizes

## 🔧 Dependencies

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations
- **Google Fonts**: Dancing Script, Great Vibes, Poppins

## 🎉 Happy Diwali!

May this festival of lights bring joy, prosperity, and countless blessings to you and your family! 🪔✨

---

**Created with ❤️ by Siddhant Kumar Sahu**
