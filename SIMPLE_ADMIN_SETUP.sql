-- =====================================================
-- SIMPLEST ADMIN SETUP - COPY & PASTE READY
-- =====================================================

-- STEP 1: Create user in Supabase Dashboard
-- Go to: Authentication → Users → Add User
-- Email: admin@test.com
-- Password: Admin123!@#
-- ✅ Auto Confirm User: YES
-- Click Create User

-- STEP 2: Run this SQL (no modifications needed!)
-- =====================================================

-- This automatically finds the user in auth.users and creates admin profile
INSERT INTO public.users (id, email, full_name, role)
SELECT 
  id,
  email,
  'Test Admin',
  'admin'
FROM auth.users
WHERE email = 'admin@test.com'
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- Verify it worked
SELECT email, role, full_name 
FROM public.users 
WHERE email = 'admin@test.com';

-- =====================================================
-- That's it! Now login with:
-- Email: admin@test.com
-- Password: Admin123!@#
-- =====================================================







