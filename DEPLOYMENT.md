# Deployment Guide

This guide will help you deploy your 21-Day Challenge Dashboard to various platforms.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Next.js and configure everything

3. **Add Environment Variables** (if using Firebase)
   - In Vercel dashboard, go to your project
   - Click "Settings" → "Environment Variables"
   - Add your Firebase config variables

4. **Deploy!**
   - Click "Deploy" and you're live!

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `out` folder
   - Or connect your GitHub repository

3. **Configure redirects**
   Create `public/_redirects` file:
   ```
   /*    /index.html   200
   ```

### Option 3: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Build and deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## 🔧 Environment Setup

### For Production Deployment

1. **Create `.env.production` file:**
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_production_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

2. **Update Firebase Security Rules** (if using Firestore):
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /challenges/{challengeId} {
         allow read, write: if request.auth != null;
       }
       match /progress/{progressId} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

## 🌐 Custom Domain

### Vercel
1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to "Domain management"
2. Add custom domain
3. Configure DNS settings

## 📊 Analytics Setup

### Google Analytics
1. Create a GA4 property
2. Add tracking ID to environment variables:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

### Vercel Analytics
1. Enable in Vercel dashboard
2. Add to your app:
   ```bash
   npm install @vercel/analytics
   ```

## 🔒 Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **Firebase Rules**: Set up proper security rules
3. **HTTPS**: All deployments should use HTTPS
4. **CORS**: Configure if needed for API calls

## 🚨 Troubleshooting

### Common Issues

1. **Build Errors**
   - Check Node.js version (18+)
   - Clear `.next` folder and rebuild
   - Check for TypeScript errors

2. **Environment Variables**
   - Ensure all required variables are set
   - Check variable names match exactly
   - Restart deployment after adding variables

3. **Firebase Issues**
   - Verify Firebase project is active
   - Check authentication is enabled
   - Verify Firestore rules allow access

### Performance Optimization

1. **Image Optimization**
   - Use Next.js Image component
   - Optimize images before upload

2. **Bundle Size**
   - Run `npm run build` to check bundle size
   - Use dynamic imports for large components

3. **Caching**
   - Configure appropriate cache headers
   - Use CDN for static assets

## 📱 Mobile Optimization

The app is already responsive, but for production:

1. **Test on real devices**
2. **Optimize images** for mobile
3. **Check touch interactions**
4. **Test offline functionality**

## 🔄 Continuous Deployment

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📈 Monitoring

1. **Error Tracking**: Consider Sentry
2. **Performance**: Use Vercel Analytics or Google PageSpeed
3. **Uptime**: Monitor with UptimeRobot or similar

## 🎉 You're Live!

Once deployed, your 21-Day Challenge Dashboard will be accessible to users worldwide. Share the link and start building habits!

---

**Need help?** Check the main README.md or create an issue in the repository.