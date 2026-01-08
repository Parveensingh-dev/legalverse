# Legal Services Website - Complete Integration Guide

This guide will help you set up **Supabase** (authentication, database, storage) and **Razorpay** (payments) to make your website fully functional.

## 🚀 Quick Start

### 1. Supabase Setup

1. **Create a Supabase Account**
   - Go to [https://app.supabase.com](https://app.supabase.com)
   - Sign up for a free account
   - Create a new project

2. **Get Your Supabase Credentials**
   - In your Supabase project dashboard, go to **Settings** → **API**
   - Copy your **Project URL** and **anon/public key**

3. **Set Up Database**
   - Go to **SQL Editor** in your Supabase dashboard
   - Copy and paste the entire contents of `supabase-schema.sql`
   - Click **Run** to create all tables, policies, and sample data

4. **Set Up Storage**
   - Go to **Storage** in your Supabase dashboard
   - The `documents` bucket should be created automatically by the SQL script
   - If not, create a bucket named `documents` and set it to **Private**

5. **Enable OAuth Providers (Optional)**
   - Go to **Authentication** → **Providers**
   - Enable **Google** and/or **Facebook**
   - Follow the setup instructions to add OAuth credentials

### 2. Razorpay Setup

1. **Create a Razorpay Account**
   - Go to [https://razorpay.com](https://razorpay.com)
   - Sign up for an account
   - Complete KYC verification

2. **Get Your Razorpay Keys**
   - Go to **Settings** → **API Keys** in Razorpay dashboard
   - Generate **Test Key** (for development) or **Live Key** (for production)
   - Copy your **Key ID**

3. **Set Up Backend (Required for Production)**
   - Razorpay requires backend verification for security
   - You'll need to create API endpoints for:
     - Creating orders: `POST /api/create-order`
     - Verifying payments: `POST /api/verify-payment`
   - See `src/lib/payments.ts` for the implementation structure

### 3. Environment Variables

1. **Create `.env` file** in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```

2. **Replace the values** with your actual credentials from Supabase and Razorpay

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Application

```bash
npm run dev
```

## 📋 Features Implemented

### ✅ Authentication
- Email/Password authentication
- OTP (One-Time Password) login
- OAuth (Google & Facebook) login
- Protected routes
- Admin role management

### ✅ Database
- User profiles
- Services catalog
- User service applications
- Document management
- Support tickets
- Row Level Security (RLS) for data protection

### ✅ File Storage
- Document upload to Supabase Storage
- Secure file access with policies
- Document approval workflow

### ✅ Payment Gateway
- Razorpay integration
- Payment processing
- Payment status tracking

### ✅ Admin CRM
- User management
- Service management
- Document approval system
- Dashboard with analytics

### ✅ User Dashboard
- Service tracking
- Document upload
- Support tickets
- Profile management

## 🔧 Backend Requirements

For production, you'll need to create backend endpoints for:

### 1. Razorpay Order Creation
```javascript
// POST /api/create-order
// Body: { amount, currency }
// Returns: { orderId }
```

### 2. Razorpay Payment Verification
```javascript
// POST /api/verify-payment
// Body: { paymentId, orderId, signature }
// Returns: { verified: boolean }
```

You can use Node.js/Express, Python/Flask, or any backend framework. Example:

```javascript
// Node.js/Express example
const Razorpay = require('razorpay');
const crypto = require('crypto');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create order
app.post('/api/create-order', async (req, res) => {
  const { amount, currency } = req.body;
  const options = {
    amount: amount,
    currency: currency || 'INR',
    receipt: `receipt_${Date.now()}`
  };
  const order = await razorpay.orders.create(options);
  res.json({ orderId: order.id });
});

// Verify payment
app.post('/api/verify-payment', (req, res) => {
  const { paymentId, orderId, signature } = req.body;
  const text = orderId + '|' + paymentId;
  const generatedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(text)
    .digest('hex');
  
  if (generatedSignature === signature) {
    res.json({ verified: true });
  } else {
    res.json({ verified: false });
  }
});
```

## 🔐 Security Notes

1. **Never expose your Supabase service role key** in the frontend
2. **Never expose your Razorpay secret key** in the frontend
3. **Always verify payments on the backend** before updating database
4. **Use Row Level Security (RLS)** - already configured in the schema
5. **Validate all user inputs** on both frontend and backend

## 📝 Next Steps

1. **Set up your Supabase project** and run the SQL schema
2. **Configure environment variables** in `.env`
3. **Set up OAuth providers** (optional but recommended)
4. **Create backend API** for Razorpay (required for production)
5. **Test all features** in development mode
6. **Deploy to production** (Vercel, Netlify, etc.)

## 🆘 Troubleshooting

### Authentication Issues
- Check if Supabase URL and keys are correct
- Verify OAuth redirect URLs in Supabase settings
- Check browser console for errors

### Database Issues
- Ensure SQL schema was run successfully
- Check RLS policies are enabled
- Verify user has correct permissions

### Payment Issues
- Verify Razorpay key is correct
- Check if backend endpoints are set up
- Ensure payment verification is implemented

### Storage Issues
- Verify storage bucket exists
- Check storage policies
- Ensure file size limits are appropriate

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Razorpay Documentation](https://razorpay.com/docs)
- [React Documentation](https://react.dev)

## 🎉 You're All Set!

Your website now has:
- ✅ Full authentication system
- ✅ Database with RLS
- ✅ File storage
- ✅ Payment gateway integration
- ✅ Admin CRM portal
- ✅ User dashboard

Happy coding! 🚀









