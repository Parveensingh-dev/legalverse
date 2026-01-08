-- =====================================================
-- Create Test Admin Account
-- =====================================================
-- Run this in Supabase SQL Editor to create a test admin account
-- =====================================================

-- Step 1: Create the admin user in auth.users (if not exists)
-- Note: You need to create the user through Supabase Auth UI first, then run the UPDATE below
-- OR use Supabase Dashboard → Authentication → Add User

-- Step 2: After creating user in Auth, update their role to admin
-- Replace 'admin@test.com' with the email you used to create the account

-- First, let's see if there are any existing users
SELECT id, email, role FROM public.users;

-- Update existing user to admin (replace email with your test email)
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'admin@test.com';

-- OR create a new admin user entry (if user exists in auth.users but not in public.users)
-- Replace the UUID and email with actual values from auth.users table
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'YOUR_USER_UUID_HERE',  -- Get this from auth.users table
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- =====================================================
-- QUICK SETUP: Create Test Admin
-- =====================================================
-- 1. Go to Supabase Dashboard → Authentication → Users
-- 2. Click "Add User" → "Create new user"
-- 3. Enter:
--    Email: admin@test.com
--    Password: Admin123!@#
--    Auto Confirm User: YES (check this)
-- 4. Click "Create User"
-- 5. Copy the User UID that appears
-- 6. Run this SQL (replace YOUR_USER_UUID_HERE with the copied UID):
-- =====================================================

INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'YOUR_USER_UUID_HERE',  -- Paste the User UID from step 5
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- =====================================================
-- Verify Admin Account
-- =====================================================
-- Run this to check if admin account was created:
SELECT id, email, full_name, role, created_at 
FROM public.users 
WHERE role = 'admin';

-- =====================================================
-- Test Credentials
-- =====================================================
-- Email: admin@test.com
-- Password: Admin123!@#
-- =====================================================
