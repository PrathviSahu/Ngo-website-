# Quick Start Guide

Get your Blood Donation Management System up and running in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- A Supabase account (free tier is fine)
- Git installed

## Step 1: Clone and Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd blood-donation-management

# Install dependencies
npm install
```

## Step 2: Configure Supabase (2 minutes)

1. **Create a Supabase project** at [supabase.com](https://supabase.com)
   - Or use the existing project: https://ltseyeahtayabpazmvot.supabase.co

2. **Set up the database**:
   - Go to SQL Editor in your Supabase dashboard
   - Copy the SQL from `SUPABASE_SETUP.md`
   - Run the SQL to create tables and policies

3. **Get your credentials**:
   - Go to Settings → API
   - Copy the Project URL and anon/public key

## Step 3: Environment Setup (30 seconds)

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Supabase credentials
# Or use the provided credentials:
# VITE_SUPABASE_URL=https://ltseyeahtayabpazmvot.supabase.co
# VITE_SUPABASE_ANON_KEY=<provided-key>
```

## Step 4: Run the Application (10 seconds)

```bash
# Start the development server
npm run dev

# Open http://localhost:5173 in your browser
```

## Step 5: Test the Application

1. **Register a new account**:
   - Click "Register" in the header
   - Fill in your details
   - Choose your blood type

2. **Become a donor**:
   - Go to your Dashboard
   - Click "Register as Donor"

3. **Submit a blood request**:
   - Click "Request Blood" in the navigation
   - Fill in the requirement details
   - Submit the form

4. **Browse donors**:
   - Click "Find Donors"
   - Search by blood type and location

## Common Issues

### Environment variables not loading
```bash
# Restart the development server
# Press Ctrl+C to stop, then:
npm run dev
```

### Supabase connection error
- Check if your `.env` file exists and has the correct values
- Verify your Supabase project is active
- Ensure you've run the database setup SQL

### Build fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Next Steps

- **Customize the design**: Edit Tailwind CSS classes in components
- **Add features**: Check `README.md` for future enhancement ideas
- **Deploy**: Follow `DEPLOYMENT.md` to deploy to Vercel
- **Configure domain**: See `DEPLOYMENT.md` for custom domain setup

## Getting Help

- Check the full `README.md` for detailed documentation
- Review `SUPABASE_SETUP.md` for database setup details
- See `DEPLOYMENT.md` for deployment instructions
- Open an issue on GitHub if you encounter problems

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint

# Deployment
vercel                   # Deploy to Vercel (requires Vercel CLI)
vercel --prod            # Deploy to production
```

## Default Features Enabled

✅ User authentication (email/password)
✅ Donor registration and management
✅ Blood requirement submission
✅ Real-time updates for blood requests
✅ Search and filter donors
✅ Responsive design (mobile, tablet, desktop)
✅ Beautiful animations with Framer Motion
✅ Toast notifications
✅ Protected routes for authenticated users

## What's Next?

1. Explore the codebase in `src/`
2. Customize colors in `tailwind.config.js`
3. Add your own features
4. Deploy to Vercel with a custom domain
5. Share with your community!

---

**Congratulations!** Your Blood Donation Management System is ready to help save lives! 🎉❤️
