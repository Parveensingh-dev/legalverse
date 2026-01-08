-- =====================================================
-- CREATE TEST ADMIN ACCOUNT - SIMPLE VERSION
-- =====================================================
-- Follow these steps:
-- =====================================================

-- STEP 1: Create user in Supabase Auth UI
-- Go to: https://app.supabase.com/project/uzymmirvwgateiqdjryr/auth/users
-- Click "Add User" → "Create new user"
-- Email: admin@test.com
-- Password: Admin123!@#
-- ✅ Check "Auto Confirm User"
-- Click "Create User"
-- COPY THE USER UID that appears

-- STEP 2: Run this SQL (replace YOUR_USER_UID with the copied UID)
-- =====================================================

-- Replace 'YOUR_USER_UID_HERE' with the actual UUID from step 1
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'YOUR_USER_UID_HERE',  -- ⚠️ REPLACE THIS with the UUID from Supabase Auth
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- =====================================================
-- ALTERNATIVE: If you already signed up, just update your role
-- =====================================================
-- Replace 'your-email@example.com' with your actual email
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';

-- =====================================================
-- VERIFY: Check if admin was created
-- =====================================================
SELECT id, email, full_name, role, created_at 
FROM public.users 
WHERE role = 'admin';

-- =====================================================
-- TEST CREDENTIALS
-- =====================================================
-- Email: admin@test.com
-- Password: Admin123!@#
-- =====================================================







