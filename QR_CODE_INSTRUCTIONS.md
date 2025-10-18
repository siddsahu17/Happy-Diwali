# QR Code Setup Instructions

## How to Add Your QR Code Image

1. **Save the QR Code Image**
   - Save your QR code image as `qr-code.png`
   - Place it in the `public` folder (not in `src/assets`)
   - The file should be named exactly `qr-code.png`

2. **File Structure**
   ```
   public/
   ├── qr-code.png    ← Your QR code image goes here
   └── vite.svg
   ```

3. **Image Requirements**
   - Format: PNG or JPG
   - Size: 200x200 pixels (recommended)
   - The image will be automatically resized to fit the container

4. **Fallback**
   - If the image fails to load, a placeholder will be shown
   - Make sure the image path is correct: `/qr-code.png`

## Current UPI ID
The UPI ID has been updated to: `cathmesiddhant@oksbi`

## Changes Made
- ✅ Removed glow effect from heading
- ✅ Updated UPI ID to cathmesiddhant@oksbi
- ✅ Updated QR code display to use actual image
- ✅ Added fallback for missing QR image
