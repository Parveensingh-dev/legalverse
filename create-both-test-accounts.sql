-- =====================================================
-- CREATE BOTH TEST ACCOUNTS (Admin + User)
-- =====================================================
-- 
-- STEP 1: Create users in Supabase Auth UI
-- Go to: Authentication → Users → Add User
--
-- Create Admin:
--   Email: admin@test.com
--   Password: Admin123!@#
--   ✅ Auto Confirm User
--   Copy Admin UID
--
-- Create User:
--   Email: user@test.com
--   Password: User123!@#
--   ✅ Auto Confirm User
--   Copy User UID
--
-- STEP 2: Run this SQL (replace UIDs below)
-- =====================================================

-- Create Admin Account
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'ADMIN_UID_HERE',  -- ⬅️ Replace with Admin UID from Step 1
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- Create Regular User Account
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'USER_UID_HERE',  -- ⬅️ Replace with User UID from Step 1
  'user@test.com',
  'Test User',
  'user'
)
ON CONFLICT (id) DO UPDATE SET role = 'user';

-- =====================================================
-- VERIFY BOTH ACCOUNTS
-- =====================================================
SELECT email, full_name, role, created_at 
FROM public.users 
WHERE email IN ('admin@test.com', 'user@test.com')
ORDER BY role DESC;

-- =====================================================
-- TEST CREDENTIALS
-- =====================================================
-- ADMIN:
--   Email: admin@test.com
--   Password: Admin123!@#
--
-- USER:
--   Email: user@test.com
--   Password: User123!@#
-- =====================================================







