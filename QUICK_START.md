# Quick Start Guide - After Database Setup

## ✅ What You've Done
- ✅ Added Supabase credentials to `.env`
- ✅ Ran the database setup script
- ✅ Created all tables, policies, and sample data

## 🚀 Next Steps

### 1. Restart Your Dev Server
The environment variables need to be reloaded:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 2. Test Your Setup

#### A. Check if Website Loads
- Open http://localhost:5173 (or the port shown)
- You should see the home page

#### B. Create Your First Account
1. Click "Sign Up" or go to `/signup`
2. Fill in your details:
   - Full Name
   - Email
   - Password (min 8 characters)
3. Click "Create Account"
4. Check your email for verification (if email confirmation is enabled)

#### C. Make Yourself Admin
After creating your account, run this in Supabase SQL Editor:

```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'YOUR_EMAIL_HERE';
```

Replace `YOUR_EMAIL_HERE` with the email you used to sign up.

#### D. Test Login
1. Go to `/login`
2. Login with your credentials
3. You should be redirected to User Dashboard

#### E. Test Admin Dashboard
1. After making yourself admin, logout and login again
2. Go to `/admin-dashboard`
3. You should see the admin panel with:
   - User management
   - Service management
   - Document approvals
   - Analytics

## 🧪 Testing Checklist

- [ ] Website loads without white screen
- [ ] Can create a new account
- [ ] Can login with email/password
- [ ] User dashboard loads
- [ ] Can see services list
- [ ] Can upload documents (test file upload)
- [ ] Admin dashboard accessible (after making yourself admin)
- [ ] Can view all users in admin panel
- [ ] Can view pending documents

## 🔧 Troubleshooting

### Issue: Still seeing white screen
**Solution:**
1. Check browser console (F12) for errors
2. Restart dev server: `npm run dev`
3. Clear browser cache (Ctrl+Shift+R)

### Issue: Can't login
**Solution:**
1. Check if email verification is required in Supabase
2. Go to Supabase Dashboard → Authentication → Settings
3. Disable "Enable email confirmations" for testing
4. Or check your email for verification link

### Issue: Admin dashboard shows "Access denied"
**Solution:**
1. Make sure you ran the admin update SQL query
2. Logout and login again
3. Check your user role in Supabase:
   ```sql
   SELECT email, role FROM public.users WHERE email = 'YOUR_EMAIL';
   ```

### Issue: Can't upload documents
**Solution:**
1. Check if storage bucket exists:
   - Go to Supabase Dashboard → Storage
   - You should see "documents" bucket
2. If missing, run this in SQL Editor:
   ```sql
   INSERT INTO storage.buckets (id, name, public)
   VALUES ('documents', 'documents', false)
   ON CONFLICT (id) DO NOTHING;
   ```

## 📝 Useful SQL Queries

### Check all users
```sql
SELECT id, email, full_name, role, created_at 
FROM public.users;
```

### Check all services
```sql
SELECT * FROM public.services;
```

### Check user services
```sql
SELECT 
  us.*,
  s.name as service_name,
  u.email as user_email
FROM public.user_services us
JOIN public.services s ON us.service_id = s.id
JOIN public.users u ON us.user_id = u.id;
```

### Make user admin
```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'user@example.com';
```

### Reset user password (in Supabase Dashboard)
- Go to Authentication → Users
- Find the user
- Click "Reset Password"

## 🎉 You're All Set!

Your legal services website is now fully functional with:
- ✅ Authentication (Email/Password, OTP, OAuth ready)
- ✅ Database with all tables
- ✅ File storage for documents
- ✅ Admin CRM portal
- ✅ User dashboard
- ✅ Sample services data

## 🔐 Security Notes

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Keep your Supabase keys secure**
3. **Use environment variables in production**
4. **Enable email verification for production**

## 📚 Next Steps (Optional)

1. **Add Razorpay** - For payment processing
2. **Configure OAuth** - Google/Facebook login
3. **Customize Services** - Add/edit services in database
4. **Add More Features** - Based on your requirements

---

**Need Help?** Check the browser console (F12) for any errors and share them if you need assistance!







