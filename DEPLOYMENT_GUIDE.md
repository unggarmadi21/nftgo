# NFTGO - Installation & Deployment Guide

## Prerequisites

- Node.js (v14.0 or higher)
- npm (v6.0 or higher) or yarn
- Git (optional, for version control)

## Installation

### Step 1: Navigate to Project Directory
```bash
cd /home/madi-site/nftgo
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages listed in `package.json`:
- react@19.2.0
- react-dom@19.2.0
- vite@7.2.4
- typescript@5.9.3
- And development dependencies

### Step 3: Start Development Server
```bash
npm run dev
```

The site will be available at: `http://localhost:5173/`

## Development Workflow

### Hot Module Replacement (HMR)
Changes to files are automatically reflected in the browser without full page reload.

### File Watching
Vite automatically watches all files in the `src/` directory.

### Available Commands During Development
- Press `r` + Enter: Restart server
- Press `u` + Enter: Show server URL
- Press `o` + Enter: Open in browser
- Press `c` + Enter: Clear console
- Press `q` + Enter: Quit server

## Building for Production

### Step 1: Create Production Build
```bash
npm run build
```

This will:
1. Run TypeScript compilation (`tsc -b`)
2. Bundle and minify all code with Vite
3. Create optimized output in `dist/` folder

### Step 2: Review Build Output
```bash
ls -la dist/
```

The `dist/` folder contains all files needed for deployment.

### Step 3: Preview Production Build
```bash
npm run preview
```

This serves the production build locally on a different port.

## Deployment Options

### Option 1: Vercel (Recommended)

**Easiest deployment platform for Vite projects**

1. Create account at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Vercel automatically detects Vite and configures build settings
4. Deploy with automatic CI/CD

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Option 2: Netlify

**Simple drag-and-drop or Git integration**

1. Create account at [netlify.com](https://netlify.com)
2. Method A: Drag and drop `dist/` folder
3. Method B: Connect GitHub repository

**Build Settings:**
- Build command: `npm run build`
- Publish directory: `dist`

### Option 3: GitHub Pages

**Free hosting directly from GitHub**

1. Add to `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/nftgo/',
  plugins: [react()],
})
```

2. Deploy:
```bash
npm run build
git add dist/
git commit -m "Deploy"
git push
```

### Option 4: Traditional Hosting (cPanel, etc.)

1. Build project:
```bash
npm run build
```

2. Upload `dist/` folder contents to your web server

3. Ensure web server serves `index.html` for all routes

**Apache .htaccess example:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx configuration example:**
```nginx
server {
  listen 80;
  server_name example.com;
  root /var/www/html/dist;
  
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### Option 5: Docker Deployment

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and run:**
```bash
docker build -t nftgo .
docker run -p 3000:3000 nftgo
```

## Environment Variables

Create `.env` file for environment-specific settings:

```bash
VITE_API_URL=https://api.example.com
VITE_APP_NAME=NFTGO
VITE_APP_VERSION=1.0.0
```

Access in components:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Performance Optimization

### 1. Image Optimization
- Use modern image formats (WebP)
- Implement lazy loading
- Compress images before deployment

### 2. Code Splitting
Already handled by Vite, components are code-split automatically

### 3. CSS Optimization
- CSS is minified in production
- Unused styles are removed

### 4. JavaScript Minification
- All JS is minified in production
- Tree shaking removes unused code

### 5. Caching
Configure in your hosting provider:
```
# Cache static assets for 1 year
*.js, *.css, *.woff2: 1 year

# Cache HTML for 1 hour (for updates)
*.html: 1 hour
```

## Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All links work properly
- [ ] Images load correctly
- [ ] Forms validate and submit
- [ ] Responsive design works on mobile
- [ ] Navigation works on all devices
- [ ] Performance is acceptable (< 3s load time)
- [ ] No console errors in DevTools
- [ ] Lighthouse scores are good (95+)

## Monitoring & Maintenance

### Check Build Size
```bash
npm run build
# Check dist/ folder size
du -sh dist/
```

### Monitor Performance
- Use Lighthouse (Chrome DevTools)
- Use WebPageTest
- Use GTmetrix
- Monitor Core Web Vitals

### Regular Updates
```bash
# Check for outdated packages
npm outdated

# Update dependencies
npm update

# Update React and major packages
npm install react@latest react-dom@latest
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process using port 5173
kill -9 $(lsof -t -i :5173)

# Or use different port
npm run dev -- --port 3000
```

### Build Fails
```bash
# Clear cache
rm -rf dist/
rm -rf node_modules/
npm install
npm run build
```

### Module Not Found
```bash
# Ensure components exist
ls src/components/

# Clear Vite cache
rm -rf node_modules/.vite
npm install
```

### White Screen on Deploy
- Check browser console for errors
- Verify build output in dist/
- Check if index.html is being served
- Verify asset paths (especially if using subdirectory)

## Security Considerations

1. **Dependency Audits**
```bash
npm audit
npm audit fix
```

2. **Environment Variables**
- Never commit `.env` files
- Use `.env.example` for template
- Set secrets in deployment platform

3. **Content Security Policy**
Add to HTML head or web server config:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';">
```

4. **HTTPS**
- Always use HTTPS in production
- Automatically provided by Vercel, Netlify
- Use Let's Encrypt for free SSL certificates

## Support & Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)

---

**Last Updated**: December 10, 2024
**Version**: 1.0.0
