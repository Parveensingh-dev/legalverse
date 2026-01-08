# 🚀 Quick Admin Setup - 3 Steps

## Step 1: Create User in Supabase Auth

1. Go to: https://app.supabase.com/project/uzymmirvwgateiqdjryr/auth/users
2. Click **"Add User"** → **"Create new user"**
3. Fill in:
   - **Email**: `admin@test.com`
   - **Password**: `Admin123!@#`
   - ✅ **Check "Auto Confirm User"** (very important!)
4. Click **"Create User"**
5. **Copy the User UID** (it will appear after creation)

## Step 2: Make User Admin

1. Go to **SQL Editor** in Supabase
2. Run this SQL (replace `YOUR_USER_UID` with the UID from Step 1):

```sql
INSERT INTO public.users (id, email, full_name, role)
VALUES (
  'YOUR_USER_UID',  -- Paste the User UID here
  'admin@test.com',
  'Test Admin',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

## Step 3: Verify

Run this to check:

```sql
SELECT id, email, role FROM public.users WHERE email = 'admin@test.com';
```

Should show: `role = 'admin'`

## ✅ Test Login

- **URL**: `http://localhost:5173/login`
- **Email**: `admin@test.com`
- **Password**: `Admin123!@#`
- Should redirect to **Admin Dashboard**

---

## 🔄 Alternative: Make Existing User Admin

If you already have an account:

1. Sign up/login normally
2. Run this SQL (replace with your email):

```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

3. Logout and login again

---

## 🐛 Troubleshooting

### Admin login still goes to user dashboard?

1. **Check user role:**
```sql
SELECT email, role FROM public.users WHERE email = 'admin@test.com';
```

2. **If role is 'user', update it:**
```sql
UPDATE public.users SET role = 'admin' WHERE email = 'admin@test.com';
```

3. **Clear browser cache and login again**

### User not found error?

The user must exist in BOTH:
- `auth.users` (created in Auth UI)
- `public.users` (created by SQL script)

Make sure you completed both steps!
