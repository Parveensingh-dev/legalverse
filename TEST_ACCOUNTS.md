# Test Accounts Setup Guide

## 🚀 Quick Setup for Test Admin Account

### Method 1: Using Supabase Dashboard (Recommended)

1. **Go to Supabase Dashboard**
   - Open: https://app.supabase.com/project/uzymmirvwgateiqdjryr
   - Navigate to: **Authentication** → **Users**

2. **Create New User**
   - Click **"Add User"** → **"Create new user"**
   - Fill in:
     - **Email**: `admin@test.com`
     - **Password**: `Admin123!@#`
     - ✅ **Check "Auto Confirm User"** (important!)
   - Click **"Create User"**
   - **Copy the User UID** that appears

3. **Make User Admin**
   - Go to **SQL Editor** in Supabase
   - Run this SQL (replace `YOUR_USER_UID_HERE` with the copied UID):

```sql
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'YOUR_USER_UID_HERE',  -- Paste the User UID here
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

4. **Verify Admin Account**
   - Run this to check:
```sql
SELECT id, email, full_name, role 
FROM public.users 
WHERE email = 'admin@test.com';
```

### Method 2: Update Existing User to Admin

If you already have a user account:

1. **Sign up normally** through the website
2. **Get your email** from the signup
3. **Run this SQL** in Supabase SQL Editor:

```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

Replace `your-email@example.com` with your actual email.

## 📝 Test Credentials

### Admin Account
- **Email**: `admin@test.com`
- **Password**: `Admin123!@#`
- **Role**: Admin

### Regular User Account
- **Email**: `user@test.com` (or any email you sign up with)
- **Password**: Your chosen password
- **Role**: User (default)

## 🔧 Troubleshooting Admin Login

### Issue: Admin login redirects to user dashboard

**Solution:**
1. Check if user exists in `public.users` table:
```sql
SELECT * FROM public.users WHERE email = 'admin@test.com';
```

2. If user doesn't exist, create it:
```sql
-- First get the user ID from auth.users
SELECT id, email FROM auth.users WHERE email = 'admin@test.com';

-- Then insert into public.users (replace UUID)
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'UUID_FROM_AUTH_USERS',
  'admin@test.com',
  'Test Admin',
  'admin'
);
```

3. If user exists but role is 'user', update it:
```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'admin@test.com';
```

### Issue: "Access denied" error

**Solution:**
- Make sure the user's role is set to 'admin' in the database
- Logout and login again after updating the role
- Clear browser cache and cookies

### Issue: User not found in database

**Solution:**
- The trigger should auto-create user profile on signup
- If it doesn't, manually create it:
```sql
-- Get user ID from auth.users
SELECT id, email FROM auth.users WHERE email = 'your-email@example.com';

-- Insert into public.users
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'USER_ID_FROM_AUTH',
  'your-email@example.com',
  'Your Name',
  'admin'  -- or 'user'
);
```

## ✅ Verification Steps

1. **Check User in Auth:**
   - Supabase Dashboard → Authentication → Users
   - Should see your test admin user

2. **Check User in Database:**
   - Run: `SELECT * FROM public.users WHERE email = 'admin@test.com';`
   - Should show `role = 'admin'`

3. **Test Login:**
   - Go to `/login`
   - Enter admin credentials
   - Should redirect to `/admin-dashboard`

## 🎯 Quick Test Script

Run this complete script in Supabase SQL Editor:

```sql
-- Step 1: Check existing users
SELECT id, email, role FROM public.users;

-- Step 2: Update or create admin (replace email with your test email)
-- Option A: If user already exists
UPDATE public.users 
SET role = 'admin', full_name = 'Test Admin'
WHERE email = 'admin@test.com';

-- Option B: If user doesn't exist, first create in Auth UI, then:
-- Get the UUID from auth.users and run:
-- INSERT INTO public.users (id, email, full_name, role)
-- VALUES ('UUID_HERE', 'admin@test.com', 'Test Admin', 'admin');

-- Step 3: Verify
SELECT id, email, full_name, role, created_at 
FROM public.users 
WHERE role = 'admin';
```

## 📞 Need Help?

If admin login still doesn't work:
1. Check browser console (F12) for errors
2. Verify user exists in both `auth.users` and `public.users`
3. Make sure role is exactly 'admin' (case-sensitive)
4. Try logging out and logging in again
