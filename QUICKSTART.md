# 🚀 Quick Start Guide

## Get Started in 3 Minutes

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173` (or another port if 5173 is busy)

### 3️⃣ Try It Out!

1. Enter a test vehicle number: **MH12DE1234**
2. Click **Search**
3. View the complete vehicle details!

## 🧪 Test Vehicle Numbers

Try these sample registration numbers:

- `MH12DE1234` - Maharashtra
- `DL3CAF0001` - Delhi
- `UP14AB1234` - Uttar Pradesh
- `KA03MH1234` - Karnataka
- `TN09AB1234` - Tamil Nadu

## 📱 Mobile Testing

### Test on Your Phone

1. Find your local IP address:
   ```bash
   npm run dev -- --host
   ```

2. Open the Network URL on your phone (e.g., `http://192.168.1.x:5173`)

3. Test all features:
   - Search functionality
   - Touch interactions
   - Share button (uses native share)
   - Copy to clipboard
   - Search history

## 🔧 Common Issues

### Port Already in Use

If port 5173 is busy, Vite will automatically use the next available port (5174, 5175, etc.)

### Tailwind Styles Not Loading

Make sure you have the PostCSS and Tailwind config files:
- `postcss.config.js`
- `tailwind.config.js`

### API Integration

The app currently uses **mock data** for demonstration. To connect to a real API:

1. Copy `.env.example` to `.env`
2. Add your API credentials
3. Update `src/services/vehicleApi.js`

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#your-color',
    dark: '#your-dark-color',
  },
}
```

### Change Fonts

Edit `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

## 📦 Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🚀 Deploy

### Vercel (Easiest)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

## 💡 Features to Explore

- ✅ Search any Indian vehicle number
- ✅ View comprehensive vehicle details
- ✅ See authentic number plate design
- ✅ Check insurance & PUC status
- ✅ Copy details to clipboard
- ✅ Share via native share (mobile)
- ✅ Search history (last 5 searches)
- ✅ Fully responsive design

## 🆘 Need Help?

- Check the main [README.md](./README.md)
- Open an issue on GitHub
- Review the code comments in `src/` files

## 🎯 Next Steps

1. **Integrate Real API** - Replace mock data with actual vehicle API
2. **Add Authentication** - Protect API calls with user accounts
3. **Add Analytics** - Track usage with Google Analytics
4. **PWA Features** - Add offline support and install prompt
5. **Dark Mode** - Implement theme toggle
6. **Multi-language** - Add Hindi and regional language support

---

Happy coding! 🚗💨
