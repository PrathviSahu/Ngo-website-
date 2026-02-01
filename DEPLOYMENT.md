# Deployment Guide

This guide will walk you through deploying your Blood Donation Management System to Vercel with a custom domain.

## Prerequisites

- GitHub account
- Vercel account (free tier works fine)
- Custom domain (optional)
- Supabase project configured

## Step-by-Step Deployment

### 1. Prepare Your Repository

1. **Initialize Git (if not already done)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Blood Donation Management System"
   ```

2. **Create a GitHub Repository**
   - Go to [github.com](https://github.com) and create a new repository
   - Don't initialize with README (we already have one)

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### 2. Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Click "Import"

3. **Configure Project**
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Add Environment Variables**
   Click "Environment Variables" and add:
   ```
   VITE_SUPABASE_URL=https://ltseyeahtayabpazmvot.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0c2V5ZWFodGF5YWJwYXptdm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5NjExODcsImV4cCI6MjA4NTUzNzE4N30._O0zACENYQUFCawqdKghT_kQXtpqNxb3XvJlPwfHBf0
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait 1-3 minutes for build to complete
   - Your site will be live at `https://your-project-name.vercel.app`

#### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Link to existing project or create new one
   - Set up project settings

4. **Add Environment Variables**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### 3. Configure Custom Domain

#### Step 1: Add Domain in Vercel

1. Go to your project dashboard on Vercel
2. Click "Settings" → "Domains"
3. Enter your domain name (e.g., `bloodconnect.org`)
4. Click "Add"

#### Step 2: Configure DNS

Vercel will show you the DNS records you need to add. Go to your domain registrar (GoDaddy, Namecheap, Google Domains, etc.) and add these records:

**For Root Domain (example.com):**

```
Type: A
Name: @ (or leave blank)
Value: 76.76.21.21
TTL: 3600 (or automatic)
```

**For WWW Subdomain:**

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600 (or automatic)
```

**Alternative: Use Vercel Nameservers (Recommended)**

Instead of adding A/CNAME records, you can point your domain's nameservers to Vercel:

```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

This gives Vercel full control and is easier to manage.

#### Step 3: Verify Domain

1. After adding DNS records, return to Vercel
2. Click "Verify" next to your domain
3. DNS propagation can take up to 48 hours (usually much faster)
4. Once verified, Vercel will automatically provision an SSL certificate

#### Step 4: Set Primary Domain

1. Choose which domain should be primary (www vs non-www)
2. Vercel will automatically redirect the other to your primary domain

### 4. Automatic Deployments

Vercel automatically deploys your site when you push to GitHub:

- **Production**: Push to `main` branch → Production deployment
- **Preview**: Push to any other branch → Preview deployment
- **Pull Requests**: Create PR → Preview deployment with unique URL

### 5. Post-Deployment Checklist

- [ ] Visit your production URL
- [ ] Test user registration
- [ ] Test user login
- [ ] Verify Supabase connection
- [ ] Test all pages and features
- [ ] Check mobile responsiveness
- [ ] Verify animations work correctly
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Check SSL certificate is active (https)
- [ ] Test custom domain (if configured)

### 6. Monitoring and Analytics

#### Vercel Analytics (Built-in)

1. Go to your project dashboard
2. Click "Analytics" tab
3. Enable Vercel Analytics (free for hobby projects)

#### Add Custom Analytics (Optional)

Google Analytics:
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 7. Performance Optimization

Vercel automatically optimizes your deployment:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic compression (Gzip/Brotli)
- ✅ Image optimization
- ✅ Edge caching

Additional optimizations:
- Lazy load images
- Code splitting (already done by Vite)
- Minimize bundle size

### 8. Updating Your Deployment

To deploy updates:

1. Make changes to your code
2. Commit changes:
   ```bash
   git add .
   git commit -m "Description of changes"
   ```
3. Push to GitHub:
   ```bash
   git push origin main
   ```
4. Vercel automatically deploys the update

### 9. Environment-Specific Configurations

You can set different environment variables for different environments:

1. Go to Settings → Environment Variables
2. Choose environment: Production, Preview, or Development
3. Add variables specific to each environment

### 10. Rollback Deployments

If something goes wrong:

1. Go to "Deployments" tab
2. Find a previous working deployment
3. Click "..." → "Promote to Production"
4. Previous version is instantly restored

## Troubleshooting

### Build Fails

**Error: Module not found**
```bash
# Solution: Ensure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

**Error: Environment variables not found**
- Check that variables are set in Vercel dashboard
- Verify variable names start with `VITE_`
- Redeploy after adding variables

### Domain Not Working

**Domain not verifying**
- Wait for DNS propagation (can take up to 48 hours)
- Verify DNS records are correct
- Use DNS checker: [whatsmydns.net](https://www.whatsmydns.net)

**SSL certificate issues**
- Vercel automatically provisions SSL
- May take a few minutes after domain verification
- Contact Vercel support if issue persists

### Performance Issues

**Slow loading**
- Check Vercel Analytics for bottlenecks
- Optimize images and assets
- Enable Vercel Edge caching

**Supabase connection slow**
- Check Supabase region (closer to users is better)
- Enable Supabase Edge Functions
- Consider caching frequently accessed data

## Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Community**: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

## Cost Estimation

**Vercel Hobby Plan (Free):**
- Unlimited deployments
- 100GB bandwidth/month
- Automatic HTTPS
- Edge Network
- Preview deployments

**If you exceed free tier:**
- Pro Plan: $20/month
- Includes more bandwidth and features
- Only needed for high-traffic sites

**Supabase Free Tier:**
- 500MB database
- 1GB file storage
- 2GB bandwidth
- Usually sufficient for small to medium projects

---

**Deployment Checklist Summary:**
- [x] Code pushed to GitHub
- [x] Project imported to Vercel
- [x] Environment variables configured
- [x] Production deployment successful
- [x] Custom domain configured (optional)
- [x] DNS records added
- [x] SSL certificate active
- [x] All features tested
- [x] Analytics enabled

Your Blood Donation Management System is now live! 🎉
