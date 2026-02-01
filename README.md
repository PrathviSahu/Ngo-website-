# Blood Donation Management System

A modern, full-featured blood donation management website built with React, TypeScript, Supabase, and Tailwind CSS. This application connects blood donors with those in need, featuring beautiful animations, real-time updates, and a responsive design.

![Blood Donation Management](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Supabase](https://img.shields.io/badge/Supabase-2.39.3-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-blue)

## 🌟 Features

### Core Functionality
- **User Authentication**: Secure email/password authentication with Supabase Auth
- **Donor Registration**: Easy registration process for blood donors
- **Blood Requests**: Submit and track blood requirement requests
- **Donor Discovery**: Search and filter donors by blood type and location
- **Real-time Updates**: Live updates for blood requirements using Supabase Realtime
- **Dashboard**: Personalized dashboard for donors to manage their profile and availability

### Design & UX
- **Modern UI**: Clean, professional design with a blood donation theme
- **Smooth Animations**: Framer Motion animations throughout the application
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Loading States**: Beautiful skeleton loaders and loading animations
- **Toast Notifications**: Real-time feedback with react-hot-toast
- **Animated Components**: Custom animated buttons, cards, modals, and badges

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Supabase Integration**: Backend-as-a-Service with PostgreSQL database
- **Row Level Security**: Secure data access with Supabase RLS policies
- **React Router**: Client-side routing with protected routes
- **Environment Variables**: Secure configuration management
- **Production Ready**: Optimized build for Vercel deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Supabase account
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd blood-donation-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory (copy from `.env.example`):
   ```env
   VITE_SUPABASE_URL=https://ltseyeahtayabpazmvot.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0c2V5ZWFodGF5YWJwYXptdm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5NjExODcsImV4cCI6MjA4NTUzNzE4N30._O0zACENYQUFCawqdKghT_kQXtpqNxb3XvJlPwfHBf0
   ```

4. **Set up Supabase Database**
   
   Run the following SQL in your Supabase SQL Editor to create the required tables:

   ```sql
   -- Create users table
   CREATE TABLE users (
     id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     email TEXT NOT NULL UNIQUE,
     phone TEXT NOT NULL,
     blood_type TEXT NOT NULL,
     address TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create blood_donors table
   CREATE TABLE blood_donors (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     last_donation_date DATE,
     health_status TEXT NOT NULL,
     availability_status BOOLEAN DEFAULT true,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create blood_requirements table
   CREATE TABLE blood_requirements (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     patient_name TEXT NOT NULL,
     blood_type TEXT NOT NULL,
     quantity INTEGER NOT NULL,
     hospital_name TEXT NOT NULL,
     urgency_level TEXT NOT NULL CHECK (urgency_level IN ('urgent', 'normal')),
     contact_person TEXT NOT NULL,
     contact_number TEXT NOT NULL,
     description TEXT NOT NULL,
     status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'fulfilled')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create donations table
   CREATE TABLE donations (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     donor_id UUID NOT NULL REFERENCES blood_donors(id) ON DELETE CASCADE,
     requirement_id UUID NOT NULL REFERENCES blood_requirements(id) ON DELETE CASCADE,
     donation_date DATE NOT NULL,
     quantity_donated INTEGER NOT NULL,
     status TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create notifications table
   CREATE TABLE notifications (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     message TEXT NOT NULL,
     type TEXT NOT NULL,
     read_status BOOLEAN DEFAULT false,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE blood_donors ENABLE ROW LEVEL SECURITY;
   ALTER TABLE blood_requirements ENABLE ROW LEVEL SECURITY;
   ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
   ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

   -- Create RLS Policies
   -- Users table policies
   CREATE POLICY "Users can view their own profile" ON users
     FOR SELECT USING (auth.uid() = id);

   CREATE POLICY "Users can update their own profile" ON users
     FOR UPDATE USING (auth.uid() = id);

   CREATE POLICY "Users can insert their own profile" ON users
     FOR INSERT WITH CHECK (auth.uid() = id);

   -- Blood donors table policies
   CREATE POLICY "Anyone can view available donors" ON blood_donors
     FOR SELECT USING (availability_status = true);

   CREATE POLICY "Donors can update their own profile" ON blood_donors
     FOR UPDATE USING (auth.uid() = user_id);

   CREATE POLICY "Users can register as donors" ON blood_donors
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   -- Blood requirements table policies
   CREATE POLICY "Anyone can view pending requirements" ON blood_requirements
     FOR SELECT USING (status = 'pending');

   CREATE POLICY "Anyone can create blood requirements" ON blood_requirements
     FOR INSERT WITH CHECK (true);

   CREATE POLICY "Anyone can update requirements" ON blood_requirements
     FOR UPDATE USING (true);

   -- Donations table policies
   CREATE POLICY "Anyone can view donations" ON donations
     FOR SELECT USING (true);

   CREATE POLICY "Donors can create donations" ON donations
     FOR INSERT WITH CHECK (true);

   -- Notifications table policies
   CREATE POLICY "Users can view their own notifications" ON notifications
     FOR SELECT USING (auth.uid() = user_id);

   CREATE POLICY "Users can update their own notifications" ON notifications
     FOR UPDATE USING (auth.uid() = user_id);
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
blood-donation-management/
├── public/               # Static assets
├── src/
│   ├── animations/      # Framer Motion animation variants
│   │   └── variants.ts
│   ├── components/      # React components
│   │   ├── Auth/       # Authentication components
│   │   ├── Common/     # Reusable UI components
│   │   │   ├── AnimatedButton.tsx
│   │   │   ├── AnimatedCard.tsx
│   │   │   ├── AnimatedModal.tsx
│   │   │   ├── AnimatedBadge.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   └── Layout/     # Layout components
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── context/        # React Context providers
│   │   └── AuthContext.tsx
│   ├── lib/            # Third-party library configurations
│   │   └── supabase.ts
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Donors.tsx
│   │   ├── BloodRequests.tsx
│   │   ├── RequestBlood.tsx
│   │   └── Dashboard.tsx
│   ├── types/          # TypeScript type definitions
│   │   ├── database.ts
│   │   └── index.ts
│   ├── App.tsx         # Main App component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── .env                # Environment variables (not in git)
├── .env.example        # Environment variables template
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Key Components

### Animated Components
- **AnimatedButton**: Button with ripple effect and hover animations
- **AnimatedCard**: Card with lift animation on hover
- **AnimatedModal**: Modal with scale and fade entrance animation
- **AnimatedBadge**: Badge with optional pulse animation
- **LoadingSpinner**: Smooth rotating loader

### Pages
- **Home**: Landing page with hero section, stats, and features
- **Login/Register**: Authentication pages with form validation
- **Donors**: Browse and search available blood donors
- **BloodRequests**: View all pending blood requirements
- **RequestBlood**: Submit new blood requirement requests
- **Dashboard**: User profile and donor management

## 🔐 Authentication Flow

1. User registers with email, password, and profile information
2. User profile is created in the `users` table
3. User can optionally register as a blood donor
4. Protected routes require authentication
5. Dashboard shows personalized information

## 🌐 Deployment to Vercel

### Method 1: Using Vercel CLI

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

### Method 2: Using Vercel Dashboard

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import in Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project settings

3. **Add Environment Variables**
   In Vercel dashboard, add these environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete

### Vercel Configuration

Create a `vercel.json` file (optional):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

## 🌍 Custom Domain Setup

1. **Add Domain in Vercel**
   - Go to your project settings
   - Navigate to "Domains"
   - Add your custom domain

2. **Configure DNS**
   Add these DNS records at your domain provider:

   **For root domain (example.com):**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

   **For www subdomain:**
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **Verify Domain**
   - Wait for DNS propagation (can take up to 48 hours)
   - Vercel will automatically provision SSL certificate

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration with all fields
- [ ] User login and logout
- [ ] Register as blood donor
- [ ] Toggle donor availability
- [ ] Search donors by blood type
- [ ] Submit blood requirement
- [ ] View blood requests
- [ ] Real-time updates on requests page
- [ ] Mobile responsiveness
- [ ] All animations working smoothly

### Test User Flow

1. Register a new account
2. Complete profile information
3. Register as a donor
4. Toggle availability status
5. Search for donors
6. Submit a blood requirement
7. View the request in the requests page

## 🔧 Development

### Available Scripts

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

### Environment Variables

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anon/public key

## 📦 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Routing**: React Router v6
- **Notifications**: React Hot Toast
- **Icons**: React Icons
- **Deployment**: Vercel

## 🎯 Future Enhancements

- [ ] Email notifications for urgent requests
- [ ] SMS notifications
- [ ] Advanced filtering and sorting
- [ ] Donation history tracking
- [ ] Blood donation centers locator
- [ ] Admin dashboard for NGO staff
- [ ] Analytics and reporting
- [ ] Push notifications
- [ ] Social media sharing
- [ ] Multi-language support

## 🐛 Troubleshooting

### Common Issues

**Issue: Environment variables not working**
- Solution: Make sure `.env` file is in the root directory
- Restart the development server after changing `.env`
- Environment variables must start with `VITE_`

**Issue: Supabase connection error**
- Solution: Verify your Supabase URL and anon key
- Check if your Supabase project is active
- Ensure RLS policies are correctly set up

**Issue: Build fails on Vercel**
- Solution: Check build logs for specific errors
- Ensure all dependencies are in `package.json`
- Verify environment variables are set in Vercel

**Issue: Animations not working**
- Solution: Check if Framer Motion is properly installed
- Verify browser compatibility
- Clear browser cache

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🙏 Acknowledgments

- Blood donation saves lives
- Designed for NGOs and healthcare organizations
- Built with modern web technologies for optimal performance

---

**Made with ❤️ for the community**
