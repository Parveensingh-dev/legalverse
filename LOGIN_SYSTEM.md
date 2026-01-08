# Dual Login System - User & Admin

## Overview

The website now has **two separate login systems**:

1. **User Login** (`/login`) - For regular customers
2. **Admin Login** (`/admin-login`) - For lawyers, staff, and administrators

## 🔐 User Login (`/login`)

### Purpose
- For regular customers who want to:
  - Apply for legal services
  - Track their service applications
  - Upload documents
  - Create support tickets
  - View their profile

### Features
- Email/Password login
- OTP (One-Time Password) login
- OAuth (Google/Facebook) login
- Redirects to **User Dashboard** after login

### Access
- URL: `http://localhost:5173/login`
- Link in navbar: "User Login"
- Link from home page

## 🛡️ Admin Login (`/admin-login`)

### Purpose
- For lawyers, staff, and administrators who need to:
  - Access admin dashboard
  - Manage user accounts
  - Review and approve documents
  - Handle user service requests
  - View analytics and reports
  - Manage services catalog

### Features
- **Email/Password only** (more secure)
- **Admin role verification** - Only users with `role = 'admin'` can access
- **Auto-logout** - Non-admin users are automatically signed out
- Redirects to **Admin Dashboard** after successful login

### Security
- ⚠️ **Access Denied** - If a non-admin tries to login, they get an error and are signed out
- Only users with `role = 'admin'` in the database can access
- Dark theme design to distinguish from user login

### Access
- URL: `http://localhost:5173/admin-login`
- Link in navbar: "Admin Login" (highlighted)
- Link from user login page

## 🔄 How It Works

### User Login Flow
```
User visits /login
  ↓
Enters email/password
  ↓
Login successful
  ↓
Redirects to /user-dashboard
```

### Admin Login Flow
```
Admin visits /admin-login
  ↓
Enters email/password
  ↓
Login successful
  ↓
System checks if user.role = 'admin'
  ↓
✅ If admin → Redirects to /admin-dashboard
❌ If not admin → Shows error, signs out user
```

## 👥 Making Users Admin

To give a user admin access, run this SQL in Supabase:

```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'lawyer@example.com';
```

Or for multiple users:

```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email IN ('lawyer1@example.com', 'lawyer2@example.com', 'staff@example.com');
```

## 📋 User Roles

### Regular User (`role = 'user'`)
- Default role for all new signups
- Can access:
  - User Dashboard
  - Service applications
  - Document uploads
  - Support tickets
- Cannot access:
  - Admin Dashboard
  - User management
  - Document approvals

### Admin (`role = 'admin'`)
- Must be manually assigned
- Can access:
  - Admin Dashboard
  - All user data
  - Document approval system
  - Service management
  - Analytics
  - User management
- Can also access:
  - User Dashboard (if needed)

## 🎨 Design Differences

### User Login
- Light theme (white background)
- Blue/cyan gradient accents
- Friendly, welcoming design
- Multiple login options (OTP, OAuth)

### Admin Login
- Dark theme (gray-900 background)
- Professional, secure appearance
- Shield icon and "Admin Portal" branding
- Password-only login
- Warning message about restricted access

## 🔒 Security Features

1. **Role Verification**
   - Admin login checks database for admin role
   - Non-admin users cannot access admin dashboard

2. **Auto Sign-Out**
   - If non-admin tries admin login, they're automatically signed out

3. **Separate Routes**
   - Different URLs prevent confusion
   - Clear visual distinction

4. **Database-Level Security**
   - Row Level Security (RLS) policies enforce access
   - Admin-only data is protected

## 📝 Testing

### Test User Login
1. Go to `/login`
2. Use a regular user account
3. Should redirect to `/user-dashboard`

### Test Admin Login
1. Go to `/admin-login`
2. Use an admin account (role = 'admin')
3. Should redirect to `/admin-dashboard`

### Test Admin Protection
1. Go to `/admin-login`
2. Use a regular user account (role = 'user')
3. Should show "Access denied" and sign out

## 🚀 Quick Setup

1. **Create Admin User**
   ```sql
   -- First, sign up normally through /signup
   -- Then run:
   UPDATE public.users 
   SET role = 'admin' 
   WHERE email = 'your-admin-email@example.com';
   ```

2. **Test Both Logins**
   - User login: `/login`
   - Admin login: `/admin-login`

## 📍 Navigation

### From Home Page
- Navbar has both "User Login" and "Admin Login" links
- Footer may have login links

### From User Login Page
- Link to "Admin/Staff Login" at bottom

### From Admin Login Page
- Link to "User Login" at bottom

## 🎯 Use Cases

### For Customers
- Use `/login` to access their account
- View services, upload documents, track progress

### For Lawyers/Staff
- Use `/admin-login` to access admin panel
- Review documents, manage users, handle requests

---

**Note**: Always ensure admin users are properly authenticated and have the correct role in the database before granting access.







