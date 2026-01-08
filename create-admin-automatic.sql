-- =====================================================
-- AUTOMATIC ADMIN CREATION SCRIPT
-- =====================================================
-- This script automatically creates admin profile for any user
-- that exists in auth.users with email 'admin@test.com'
-- =====================================================

-- Create or update admin user profile
INSERT INTO public.users (id, email, full_name, role)
SELECT 
  au.id,
  au.email,
  COALESCE(au.raw_user_meta_data->>'full_name', 'Admin User'),
  'admin'
FROM auth.users au
WHERE au.email = 'admin@test.com'
ON CONFLICT (id) DO UPDATE 
SET 
  role = 'admin',
  email = EXCLUDED.email,
  full_name = COALESCE(EXCLUDED.full_name, public.users.full_name);

-- =====================================================
-- VERIFY ADMIN WAS CREATED
-- =====================================================
SELECT 
  u.email,
  u.role,
  u.full_name,
  CASE 
    WHEN au.id IS NOT NULL THEN '✅ User exists in auth'
    ELSE '❌ User NOT in auth.users - create in Auth UI first'
  END as status
FROM public.users u
LEFT JOIN auth.users au ON u.id = au.id
WHERE u.email = 'admin@test.com';

-- =====================================================
-- INSTRUCTIONS:
-- =====================================================
-- 1. First create user in Supabase Auth UI:
--    Dashboard → Authentication → Users → Add User
--    Email: admin@test.com
--    Password: Admin123!@#
--    ✅ Auto Confirm User
--
-- 2. Then run this SQL script
--
-- 3. Verify with the SELECT query above
-- =====================================================







