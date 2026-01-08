-- =====================================================
-- CREATE ADMIN ACCOUNT - NO LOGIN REQUIRED
-- =====================================================
-- This script creates an admin user directly in the database
-- Run this in Supabase SQL Editor
-- =====================================================

-- Step 1: Create user in auth.users using Supabase Admin API
-- Note: You need to use Supabase Dashboard → Authentication → Users → Add User
-- OR use the Management API (see below for alternative)

-- Step 2: After creating user in Auth UI, get the UUID and run this:

-- =====================================================
-- OPTION A: If user already exists in auth.users
-- =====================================================
-- First, find the user UUID:
SELECT id, email, created_at 
FROM auth.users 
WHERE email = 'admin@test.com';

-- Then use that UUID in the INSERT below (replace YOUR_UUID_HERE):
INSERT INTO public.users (id, email, full_name, role)
SELECT 
  id,
  email,
  'Test Admin',
  'admin'
FROM auth.users
WHERE email = 'admin@test.com'
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- =====================================================
-- OPTION B: Create user profile for any existing auth user
-- =====================================================
-- This will create profiles for all users in auth.users that don't have profiles yet
INSERT INTO public.users (id, email, full_name, role)
SELECT 
  au.id,
  au.email,
  COALESCE(au.raw_user_meta_data->>'full_name', 'User'),
  'user'  -- Default to user, then update to admin below
FROM auth.users au
WHERE NOT EXISTS (
  SELECT 1 FROM public.users u WHERE u.id = au.id
)
ON CONFLICT (id) DO NOTHING;

-- Then make specific user admin:
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'admin@test.com';

-- =====================================================
-- OPTION C: Complete Script (Recommended)
-- =====================================================
-- This creates the profile and sets admin role in one go
-- Works if user exists in auth.users

DO $$
DECLARE
  user_uuid UUID;
BEGIN
  -- Get user UUID from auth.users
  SELECT id INTO user_uuid
  FROM auth.users
  WHERE email = 'admin@test.com'
  LIMIT 1;

  -- If user exists, create/update profile
  IF user_uuid IS NOT NULL THEN
    INSERT INTO public.users (id, email, full_name, role)
    VALUES (user_uuid, 'admin@test.com', 'Test Admin', 'admin')
    ON CONFLICT (id) DO UPDATE SET role = 'admin';
    
    RAISE NOTICE 'Admin account created/updated for: admin@test.com';
  ELSE
    RAISE NOTICE 'User admin@test.com not found in auth.users. Please create user in Auth UI first.';
  END IF;
END $$;

-- =====================================================
-- VERIFY
-- =====================================================
SELECT 
  u.id,
  u.email,
  u.full_name,
  u.role,
  u.created_at,
  CASE 
    WHEN au.id IS NOT NULL THEN 'User exists in auth'
    ELSE 'User NOT in auth'
  END as auth_status
FROM public.users u
LEFT JOIN auth.users au ON u.id = au.id
WHERE u.email = 'admin@test.com';

-- =====================================================
-- ALTERNATIVE: Use Supabase Management API (if you have access)
-- =====================================================
-- You can also create users programmatically using the Management API
-- But for simplicity, use the Dashboard method:
--
-- 1. Go to: Authentication → Users → Add User
-- 2. Email: admin@test.com
-- 3. Password: Admin123!@#
-- 4. Auto Confirm: YES
-- 5. Then run the SQL above (Option C)
-- =====================================================







