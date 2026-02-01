# Supabase Setup Guide

Complete guide for setting up your Supabase database for the Blood Donation Management System.

## Prerequisites

- Supabase account (free tier works fine)
- Basic understanding of SQL

## Step 1: Create Supabase Project

Your project is already created with these details:
- **Project Name**: ngo website
- **Project URL**: https://ltseyeahtayabpazmvot.supabase.co
- **Anon Key**: (provided in .env file)

## Step 2: Create Database Tables

Go to your Supabase dashboard → SQL Editor → New Query, and run the following SQL:

### 1. Users Table

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  blood_type TEXT NOT NULL CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  address TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_blood_type ON users(blood_type);
```

### 2. Blood Donors Table

```sql
-- Create blood_donors table
CREATE TABLE blood_donors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  last_donation_date DATE,
  health_status TEXT NOT NULL CHECK (health_status IN ('good', 'moderate', 'poor')),
  availability_status BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_blood_donors_user_id ON blood_donors(user_id);
CREATE INDEX idx_blood_donors_availability ON blood_donors(availability_status);
```

### 3. Blood Requirements Table

```sql
-- Create blood_requirements table
CREATE TABLE blood_requirements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_name TEXT NOT NULL,
  blood_type TEXT NOT NULL CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  hospital_name TEXT NOT NULL,
  urgency_level TEXT NOT NULL CHECK (urgency_level IN ('urgent', 'normal')),
  contact_person TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'fulfilled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_blood_requirements_blood_type ON blood_requirements(blood_type);
CREATE INDEX idx_blood_requirements_status ON blood_requirements(status);
CREATE INDEX idx_blood_requirements_urgency ON blood_requirements(urgency_level);
CREATE INDEX idx_blood_requirements_created_at ON blood_requirements(created_at DESC);
```

### 4. Donations Table

```sql
-- Create donations table
CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_id UUID NOT NULL REFERENCES blood_donors(id) ON DELETE CASCADE,
  requirement_id UUID NOT NULL REFERENCES blood_requirements(id) ON DELETE CASCADE,
  donation_date DATE NOT NULL DEFAULT CURRENT_DATE,
  quantity_donated INTEGER NOT NULL CHECK (quantity_donated > 0),
  status TEXT NOT NULL CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_donations_donor_id ON donations(donor_id);
CREATE INDEX idx_donations_requirement_id ON donations(requirement_id);
CREATE INDEX idx_donations_date ON donations(donation_date DESC);
```

### 5. Notifications Table

```sql
-- Create notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('donation_request', 'donation_confirmed', 'urgent_need', 'system')),
  read_status BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read_status ON notifications(read_status);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
```

## Step 3: Enable Row Level Security (RLS)

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
```

## Step 4: Create RLS Policies

### Users Table Policies

```sql
-- Users can view their own profile
CREATE POLICY "Users can view their own profile" 
ON users FOR SELECT 
USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update their own profile" 
ON users FOR UPDATE 
USING (auth.uid() = id);

-- Users can insert their own profile (during registration)
CREATE POLICY "Users can insert their own profile" 
ON users FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Anyone can view basic user info (for donor listings)
CREATE POLICY "Anyone can view user profiles" 
ON users FOR SELECT 
USING (true);
```

### Blood Donors Table Policies

```sql
-- Anyone can view available donors
CREATE POLICY "Anyone can view available donors" 
ON blood_donors FOR SELECT 
USING (availability_status = true OR auth.uid() = user_id);

-- Donors can update their own profile
CREATE POLICY "Donors can update their own profile" 
ON blood_donors FOR UPDATE 
USING (auth.uid() = user_id);

-- Users can register as donors
CREATE POLICY "Users can register as donors" 
ON blood_donors FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can delete their donor profile
CREATE POLICY "Users can delete their donor profile" 
ON blood_donors FOR DELETE 
USING (auth.uid() = user_id);
```

### Blood Requirements Table Policies

```sql
-- Anyone can view pending requirements
CREATE POLICY "Anyone can view blood requirements" 
ON blood_requirements FOR SELECT 
USING (true);

-- Anyone can create blood requirements
CREATE POLICY "Anyone can create blood requirements" 
ON blood_requirements FOR INSERT 
WITH CHECK (true);

-- Anyone can update requirements (for matching donations)
CREATE POLICY "Anyone can update blood requirements" 
ON blood_requirements FOR UPDATE 
USING (true);
```

### Donations Table Policies

```sql
-- Users can view their own donations
CREATE POLICY "Users can view their own donations" 
ON donations FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM blood_donors 
    WHERE blood_donors.id = donations.donor_id 
    AND blood_donors.user_id = auth.uid()
  )
);

-- Donors can create donations
CREATE POLICY "Donors can create donations" 
ON donations FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM blood_donors 
    WHERE blood_donors.id = donor_id 
    AND blood_donors.user_id = auth.uid()
  )
);

-- Anyone can view all donations (for transparency)
CREATE POLICY "Anyone can view donations" 
ON donations FOR SELECT 
USING (true);
```

### Notifications Table Policies

```sql
-- Users can view their own notifications
CREATE POLICY "Users can view their own notifications" 
ON notifications FOR SELECT 
USING (auth.uid() = user_id);

-- Users can update their own notifications (mark as read)
CREATE POLICY "Users can update their own notifications" 
ON notifications FOR UPDATE 
USING (auth.uid() = user_id);

-- System can create notifications for users
CREATE POLICY "System can create notifications" 
ON notifications FOR INSERT 
WITH CHECK (true);
```

## Step 5: Create Database Functions (Optional)

### Function to Update Last Donation Date

```sql
CREATE OR REPLACE FUNCTION update_last_donation_date()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' THEN
    UPDATE blood_donors
    SET last_donation_date = NEW.donation_date,
        updated_at = NOW()
    WHERE id = NEW.donor_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_last_donation_date
AFTER INSERT OR UPDATE ON donations
FOR EACH ROW
EXECUTE FUNCTION update_last_donation_date();
```

### Function to Create Notification on Urgent Requirement

```sql
CREATE OR REPLACE FUNCTION notify_donors_on_urgent_requirement()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.urgency_level = 'urgent' THEN
    INSERT INTO notifications (user_id, message, type)
    SELECT 
      bd.user_id,
      'Urgent blood requirement: ' || NEW.blood_type || ' needed at ' || NEW.hospital_name,
      'urgent_need'
    FROM blood_donors bd
    JOIN users u ON u.id = bd.user_id
    WHERE u.blood_type = NEW.blood_type
      AND bd.availability_status = true;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_notify_donors_on_urgent_requirement
AFTER INSERT ON blood_requirements
FOR EACH ROW
EXECUTE FUNCTION notify_donors_on_urgent_requirement();
```

## Step 6: Enable Realtime

Enable Realtime for the blood_requirements table to get live updates:

1. Go to Database → Replication
2. Enable replication for `blood_requirements` table
3. This allows the app to receive real-time updates when new requirements are added

Or via SQL:

```sql
-- Enable realtime for blood_requirements
ALTER PUBLICATION supabase_realtime ADD TABLE blood_requirements;
```

## Step 7: Create Views (Optional, for Analytics)

### View for Available Donors by Blood Type

```sql
CREATE VIEW available_donors_by_blood_type AS
SELECT 
  u.blood_type,
  COUNT(*) as donor_count,
  array_agg(u.address) as locations
FROM users u
JOIN blood_donors bd ON bd.user_id = u.id
WHERE bd.availability_status = true
GROUP BY u.blood_type;
```

### View for Pending Requirements Summary

```sql
CREATE VIEW pending_requirements_summary AS
SELECT 
  blood_type,
  COUNT(*) as total_requests,
  SUM(quantity) as total_units_needed,
  COUNT(CASE WHEN urgency_level = 'urgent' THEN 1 END) as urgent_count
FROM blood_requirements
WHERE status = 'pending'
GROUP BY blood_type;
```

## Step 8: Seed Data (Optional, for Testing)

```sql
-- Note: You'll need actual user IDs from auth.users after registration
-- This is just an example structure

-- Example: Insert test blood requirements
INSERT INTO blood_requirements (
  patient_name, blood_type, quantity, hospital_name, 
  urgency_level, contact_person, contact_number, description
) VALUES
  ('John Doe', 'O+', 2, 'City General Hospital', 'urgent', 'Dr. Smith', '+1234567890', 'Emergency surgery required'),
  ('Jane Smith', 'A+', 1, 'Central Medical Center', 'normal', 'Dr. Johnson', '+1234567891', 'Scheduled surgery'),
  ('Bob Wilson', 'B-', 3, 'St. Mary Hospital', 'urgent', 'Dr. Brown', '+1234567892', 'Critical condition');
```

## Step 9: Backup and Recovery

### Create Backup

Supabase automatically backs up your database, but you can also:

1. Go to Settings → Database
2. Use the Database URL to connect with tools like `pg_dump`
3. Or use Supabase Dashboard → Database → Backups

### Manual Backup Command

```bash
pg_dump -h db.ltseyeahtayabpazmvot.supabase.co -U postgres -d postgres > backup.sql
```

## Step 10: Monitor Your Database

1. **Dashboard Monitoring**
   - Go to Database → Metrics
   - Monitor queries, connections, and performance

2. **Log Explorer**
   - Go to Logs → Explorer
   - View real-time database logs

3. **Query Performance**
   - Go to Database → Query Performance
   - Identify slow queries

## Security Checklist

- [x] RLS enabled on all tables
- [x] Policies configured for each table
- [x] Auth integration set up
- [x] Indexes created for performance
- [x] Constraints added for data validation
- [x] Realtime enabled for necessary tables
- [x] Database backed up

## Troubleshooting

### Common Issues

**Issue: RLS blocking queries**
```sql
-- Check existing policies
SELECT * FROM pg_policies WHERE tablename = 'your_table_name';

-- Temporarily disable RLS for debugging (NOT in production!)
ALTER TABLE your_table_name DISABLE ROW LEVEL SECURITY;
```

**Issue: Slow queries**
```sql
-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM your_query;

-- Create missing indexes
CREATE INDEX idx_column_name ON table_name(column_name);
```

**Issue: Foreign key constraints**
- Ensure referenced tables exist
- Ensure referenced IDs are valid UUIDs
- Check cascade delete settings

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

Your Supabase database is now fully configured! 🎉
