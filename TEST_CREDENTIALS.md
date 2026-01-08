# 🔐 Test Login Credentials

## Admin Account (Test)

**Email:** `admin@test.com`  
**Password:** `Admin123!@#`

**Role:** Admin  
**Access:** Admin Dashboard, User Management, Document Approvals, Chat Panel

---

## Regular User Account (Test)

**Email:** `user@test.com`  
**Password:** `User123!@#`

**Role:** User  
**Access:** User Dashboard, Apply for Services, Upload Documents

---

## 🚀 Setup Instructions

### For Admin Account:

1. **Create User in Supabase:**
   - Go to: https://app.supabase.com/project/uzymmirvwgateiqdjryr/auth/users
   - Click "Add User" → "Create new user"
   - Email: `admin@test.com`
   - Password: `Admin123!@#`
   - ✅ Check "Auto Confirm User"
   - Click "Create User"
   - **Copy the User UID**

2. **Make User Admin:**
   - Go to SQL Editor
   - Run this (replace `YOUR_USER_UID` with the copied UID):
   ```sql
   INSERT INTO public.users (id, email, full_name, role)
   VALUES (
     'YOUR_USER_UID',
     'admin@test.com',
     'Test Admin',
     'admin'
   )
   ON CONFLICT (id) DO UPDATE SET role = 'admin';
   ```

### For Regular User Account:

1. **Create User in Supabase:**
   - Go to: https://app.supabase.com/project/uzymmirvwgateiqdjryr/auth/users
   - Click "Add User" → "Create new user"
   - Email: `user@test.com`
   - Password: `User123!@#`
   - ✅ Check "Auto Confirm User"
   - Click "Create User"
   - **Copy the User UID**

2. **Create User Profile:**
   - Go to SQL Editor
   - Run this (replace `YOUR_USER_UID` with the copied UID):
   ```sql
   INSERT INTO public.users (id, email, full_name, role)
   VALUES (
     'YOUR_USER_UID',
     'user@test.com',
     'Test User',
     'user'
   )
   ON CONFLICT (id) DO UPDATE SET role = 'user';
   ```

---

## ✅ Quick Verification

Run this SQL to check both accounts:

```sql
SELECT email, full_name, role, created_at 
FROM public.users 
WHERE email IN ('admin@test.com', 'user@test.com')
ORDER BY role;
```

---

## 🧪 Test Login

1. **Admin Login:**
   - URL: `http://localhost:5173/login`
   - Email: `admin@test.com`
   - Password: `Admin123!@#`
   - Should redirect to: `/admin-dashboard`

2. **User Login:**
   - URL: `http://localhost:5173/login`
   - Email: `user@test.com`
   - Password: `User123!@#`
   - Should redirect to: `/user-dashboard`

---

## 📝 Notes

- Both passwords follow strong password requirements
- Admin account can access admin dashboard and manage users
- User account can apply for services and upload documents
- Make sure to create users in Supabase Auth UI first, then run SQL

---

## 🔄 Alternative: Use Your Own Email

If you want to use your own email as admin:

1. Sign up normally through the website
2. Run this SQL:
```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```
3. Logout and login again







