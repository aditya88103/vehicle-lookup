# 🚀 Deployment Guide

Complete guide for deploying the India Vehicle Lookup app to various platforms.

## 📋 Pre-Deployment Checklist

- [ ] Test the app locally (`npm run dev`)
- [ ] Build successfully (`npm run build`)
- [ ] Preview production build (`npm run preview`)
- [ ] Set up environment variables
- [ ] Test on mobile devices
- [ ] Run linter (`npm run lint`)
- [ ] Update API endpoints (if using real API)
- [ ] Add analytics (optional)

## 🌐 Deployment Options

### 1. Vercel (Recommended) ⭐

**Why Vercel?**
- Zero configuration for Vite apps
- Automatic HTTPS
- Global CDN
- Serverless functions support
- Free tier available

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Add Environment Variables**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add:
     - `VITE_RAPIDAPI_KEY`
     - `VITE_RAPIDAPI_HOST`

5. **Redeploy**
   ```bash
   vercel --prod
   ```

**GitHub Integration:**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables
6. Deploy!

Auto-deploys on every push to main branch.

---

### 2. Netlify

**Steps:**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

3. **Or use Drag & Drop**
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist` folder to the deploy area

4. **Add Environment Variables**
   - Site Settings → Build & Deploy → Environment
   - Add your API keys

**GitHub Integration:**

1. Push to GitHub
2. New Site from Git → Select repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables
6. Deploy!

---

### 3. GitHub Pages

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/vehicle-lookup",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/vehicle-lookup/',
     plugins: [react()],
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

**Note:** GitHub Pages doesn't support environment variables. Use a backend proxy for API keys.

---

### 4. Railway

**Steps:**

1. **Create railway.json**
   ```json
   {
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "npm run preview",
       "restartPolicyType": "ON_FAILURE"
     }
   }
   ```

2. **Deploy**
   - Go to [railway.app](https://railway.app)
   - New Project → Deploy from GitHub
   - Select repository
   - Add environment variables
   - Deploy!

---

### 5. Render

**Steps:**

1. **Create render.yaml**
   ```yaml
   services:
     - type: web
       name: vehicle-lookup
       env: static
       buildCommand: npm install && npm run build
       staticPublishPath: ./dist
       envVars:
         - key: NODE_VERSION
           value: 18
   ```

2. **Deploy**
   - Go to [render.com](https://render.com)
   - New Static Site
   - Connect GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add environment variables
   - Deploy!

---

### 6. AWS S3 + CloudFront

**Steps:**

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   - Enable static website hosting
   - Upload `dist` folder contents

3. **Create CloudFront Distribution**
   - Origin: Your S3 bucket
   - Enable HTTPS
   - Set default root object: `index.html`

4. **Configure Error Pages**
   - 404 → `/index.html` (for SPA routing)

---

### 7. Docker

**Create Dockerfile:**

```dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Create nginx.conf:**

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

**Build and Run:**

```bash
docker build -t vehicle-lookup .
docker run -p 8080:80 vehicle-lookup
```

---

## 🔐 Environment Variables Setup

### Required Variables

```env
VITE_RAPIDAPI_KEY=your_rapidapi_key_here
VITE_RAPIDAPI_HOST=india-vehicle-registration-details.p.rapidapi.com
```

### Platform-Specific Setup

**Vercel:**
- Dashboard → Settings → Environment Variables

**Netlify:**
- Site Settings → Build & Deploy → Environment

**Railway:**
- Project → Variables

**Render:**
- Environment → Environment Variables

---

## 🔒 Security Best Practices

### 1. API Key Protection

**Never expose API keys in frontend!**

Create a backend proxy:

```javascript
// api/vehicle.js (Vercel Serverless Function)
export default async function handler(req, res) {
  const { regNumber } = req.query;
  
  const response = await fetch(
    `https://api.example.com/vehicle/${regNumber}`,
    {
      headers: {
        'X-API-Key': process.env.API_KEY,
      },
    }
  );
  
  const data = await response.json();
  res.json(data);
}
```

### 2. Rate Limiting

Implement rate limiting on your backend proxy:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 3. CORS Configuration

```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  methods: ['GET', 'POST'],
}));
```

---

## 📊 Performance Optimization

### 1. Enable Compression

Most platforms enable this by default. For custom servers:

```javascript
import compression from 'compression';
app.use(compression());
```

### 2. Cache Static Assets

Add cache headers in `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 3. Optimize Images

Use WebP format and lazy loading for any images.

---

## 🔍 Monitoring & Analytics

### Google Analytics

Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry (Error Tracking)

```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

---

## 🧪 Post-Deployment Testing

- [ ] Test on multiple devices (mobile, tablet, desktop)
- [ ] Test on different browsers (Chrome, Safari, Firefox)
- [ ] Test all features (search, copy, share, history)
- [ ] Check console for errors
- [ ] Test API integration
- [ ] Verify environment variables are working
- [ ] Check page load speed (use Lighthouse)
- [ ] Test PWA installation (mobile)
- [ ] Verify HTTPS is working
- [ ] Test error states

---

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Not Working

- Ensure variables start with `VITE_`
- Restart dev server after adding variables
- Check platform-specific variable syntax

### 404 on Refresh

Configure your platform for SPA routing:

**Vercel:** Add `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Netlify:** Add `_redirects` in `public/`:
```
/*    /index.html   200
```

---

## 📞 Support

For deployment issues:
- Check platform documentation
- Review build logs
- Open an issue on GitHub

---

Happy Deploying! 🚀
