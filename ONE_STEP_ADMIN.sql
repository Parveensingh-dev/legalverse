-- =====================================================
-- ONE-STEP ADMIN SETUP
-- =====================================================
-- 
-- INSTRUCTIONS:
-- 1. First create user in Supabase Auth UI:
--    Dashboard → Authentication → Users → Add User
--    Email: admin@test.com
--    Password: Admin123!@#
--    ✅ Auto Confirm User: YES
--    Copy the User UID that appears
--
-- 2. Then run this SQL (replace UUID below):
-- =====================================================

-- ⚠️ REPLACE 'PASTE_USER_UID_HERE' with the UUID from step 1
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'PASTE_USER_UID_HERE',  -- ⬅️ PASTE UUID HERE
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- =====================================================
-- VERIFY IT WORKED:
-- =====================================================
SELECT email, role, full_name 
FROM public.users 
WHERE email = 'admin@test.com';
-- Should show: role = 'admin'
-- =====================================================

-- =====================================================
-- TEST CREDENTIALS:
-- Email: admin@test.com
-- Password: Admin123!@#
-- =====================================================







