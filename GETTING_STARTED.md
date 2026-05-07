# 🚀 Getting Started with India Vehicle Lookup

Welcome! This guide will help you get the India Vehicle Lookup app up and running in minutes.

## 📋 Prerequisites

Before you begin, make sure you have:

- **Node.js** 16 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (~185 packages, takes 30-60 seconds).

### Step 2: Start Development Server

```bash
npm run dev
```

You should see output like:

```
VITE v8.0.10  ready in 1234 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 3: Open in Browser

Open your browser and navigate to:

```
http://localhost:5173
```

🎉 **That's it!** The app is now running.

## 🧪 Try It Out

1. Enter a test vehicle number: **MH12DE1234**
2. Click the **Search** button
3. View the complete vehicle details!

### More Test Numbers

- `DL3CAF0001` - Delhi
- `UP14AB1234` - Uttar Pradesh
- `KA03MH1234` - Karnataka
- `TN09AB1234` - Tamil Nadu
- `GJ01AB1234` - Gujarat

## 📱 Test on Mobile

### Option 1: Using Your Phone on Same Network

1. Start the dev server with host flag:
   ```bash
   npm run dev -- --host
   ```

2. Look for the Network URL in the output:
   ```
   ➜  Network: http://192.168.1.x:5173/
   ```

3. Open that URL on your phone's browser

### Option 2: Using Browser DevTools

1. Open Chrome DevTools (F12)
2. Click the device toolbar icon (Ctrl+Shift+M)
3. Select a mobile device (iPhone, Pixel, etc.)
4. Test the responsive design

## 🎨 Explore Features

### Search Functionality
- Type a vehicle number (auto-formats to uppercase)
- Invalid formats show helpful error messages
- Loading spinner appears during search

### Vehicle Details
- Authentic Indian number plate design
- 20+ data points displayed
- Color-coded status badges
- Masked sensitive information

### User Actions
- **Copy Details** - Copies all info to clipboard
- **Share** - Uses native share on mobile
- **Search History** - Last 5 searches saved
- **Clear History** - Remove all saved searches

### Error Handling
- Try an invalid format: `ABC123`
- Try a very short number: `MH12`
- See user-friendly error messages

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📁 Project Structure Overview

```
vehicle-lookup/
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API integration
│   ├── utils/          # Helper functions
│   ├── App.jsx         # Main app
│   └── index.css       # Global styles
├── public/             # Static assets
└── index.html          # HTML template
```

## 🔧 Configuration Files

- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS settings
- `postcss.config.js` - PostCSS plugins
- `package.json` - Dependencies and scripts
- `.env.example` - Environment variables template

## 🌐 Environment Variables (Optional)

For real API integration:

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your API keys:
   ```env
   VITE_RAPIDAPI_KEY=your_key_here
   VITE_RAPIDAPI_HOST=your_host_here
   ```

3. Restart the dev server

**Note:** The app currently uses mock data, so this step is optional for development.

## 🎯 What's Working

✅ **Search Functionality**
- Input validation
- Auto-formatting
- Loading states
- Error handling

✅ **Vehicle Display**
- Authentic number plate UI
- Complete vehicle details
- Status badges
- Masked sensitive data

✅ **User Features**
- Search history
- Copy to clipboard
- Share functionality
- Responsive design

✅ **Mobile Optimization**
- Works on all screen sizes
- Touch-optimized
- Native share on mobile

## 🐛 Troubleshooting

### Port Already in Use

If you see "Port 5173 is in use":
- Vite will automatically use the next available port (5174, 5175, etc.)
- Or manually specify a port:
  ```bash
  npm run dev -- --port 3000
  ```

### Styles Not Loading

If Tailwind styles aren't working:
1. Make sure `postcss.config.js` exists
2. Restart the dev server
3. Clear browser cache (Ctrl+Shift+R)

### Build Errors

If build fails:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Module Not Found

If you see "Cannot find module":
```bash
npm install
```

## 📚 Next Steps

### For Development

1. **Explore the Code**
   - Check out `src/components/` for UI components
   - Look at `src/hooks/useVehicleSearch.js` for search logic
   - Review `src/utils/` for helper functions

2. **Customize the Design**
   - Edit `tailwind.config.js` for colors
   - Modify `src/index.css` for global styles
   - Update components for layout changes

3. **Add Features**
   - Implement dark mode
   - Add more vehicle details
   - Create advanced filters

### For Production

1. **Integrate Real API**
   - Read `API_INTEGRATION.md`
   - Choose an API provider
   - Update `src/services/vehicleApi.js`

2. **Deploy the App**
   - Read `DEPLOYMENT.md`
   - Choose a platform (Vercel, Netlify, etc.)
   - Configure environment variables

3. **Monitor & Optimize**
   - Add analytics
   - Set up error tracking
   - Optimize performance

## 📖 Documentation

- **README.md** - Main documentation
- **QUICKSTART.md** - 3-minute quick start
- **DEPLOYMENT.md** - Deployment guide
- **API_INTEGRATION.md** - API setup guide
- **FEATURES.md** - Features checklist
- **PROJECT_SUMMARY.md** - Project overview

## 💡 Tips

### Development Tips

1. **Hot Reload**: Changes auto-reload in the browser
2. **Console Logs**: Check browser console for debug info
3. **React DevTools**: Install for component inspection
4. **Tailwind IntelliSense**: Install VS Code extension

### Testing Tips

1. Test with various vehicle number formats
2. Try invalid inputs to see error handling
3. Test on different screen sizes
4. Check mobile touch interactions
5. Test copy and share features

### Performance Tips

1. Keep dev server running for fast refresh
2. Use React DevTools Profiler
3. Check Network tab for API calls
4. Monitor bundle size after changes

## 🆘 Getting Help

### Documentation
- Check the docs in the project root
- Read inline code comments
- Review component files

### Issues
- Search existing GitHub issues
- Open a new issue with details
- Include error messages and screenshots

### Community
- Ask questions in discussions
- Share your improvements
- Contribute to the project

## ✅ Checklist

Before you start developing:

- [ ] Node.js installed (v16+)
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] App opens in browser
- [ ] Search functionality works
- [ ] Mobile view tested
- [ ] Documentation reviewed

## 🎉 You're Ready!

You now have a fully functional India Vehicle Lookup app running locally. 

**What to do next:**
1. Explore the features
2. Customize the design
3. Integrate a real API
4. Deploy to production

Happy coding! 🚗💨

---

**Need more help?**
- Check other documentation files
- Open an issue on GitHub
- Review the code comments

**Ready to deploy?**
- Read `DEPLOYMENT.md`
- Choose a hosting platform
- Configure environment variables

**Want to contribute?**
- Fork the repository
- Make your changes
- Submit a pull request
