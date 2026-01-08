  # Legal Services Website Frontend

A fully functional legal services website with authentication, payment gateway, document management, and admin CRM portal.

## 🚀 Features

- ✅ **Authentication System**
  - Email/Password login
  - OTP (One-Time Password) login
  - OAuth (Google & Facebook) integration
  - Protected routes
  - Admin role management

- ✅ **Payment Gateway**
  - Razorpay integration
  - Payment processing
  - Payment status tracking

- ✅ **Document Management**
  - Secure file upload to Supabase Storage
  - Document approval workflow
  - File access control

- ✅ **Admin CRM Portal**
  - User management
  - Service management
  - Document approval system
  - Analytics dashboard

- ✅ **User Dashboard**
  - Service tracking
  - Document upload
  - Support tickets
  - Profile management

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Components**: Radix UI + Tailwind CSS
- **Backend Services**: Supabase (Auth, Database, Storage)
- **Payment**: Razorpay
- **State Management**: React Context API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Legal Services Website Frontend"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your Supabase and Razorpay credentials (see [Integration Guide](./INTEGRATION_GUIDE.md))

4. **Set up Supabase**
   - Create a Supabase project at [https://app.supabase.com](https://app.supabase.com)
   - Run the SQL schema from `supabase-schema.sql` in your Supabase SQL Editor
   - Configure OAuth providers (optional)

5. **Set up Razorpay**
   - Create a Razorpay account at [https://razorpay.com](https://razorpay.com)
   - Get your API keys from the dashboard
   - Set up backend endpoints for payment verification (see [Integration Guide](./INTEGRATION_GUIDE.md))

6. **Run the development server**
   ```bash
   npm run dev
   ```

## 📚 Documentation

- **[Integration Guide](./INTEGRATION_GUIDE.md)** - Complete setup instructions for Supabase and Razorpay
- **[Database Schema](./supabase-schema.sql)** - SQL schema for Supabase database

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Radix UI components
│   └── ...
├── contexts/           # React contexts (Auth, etc.)
├── lib/                # Utility functions
│   ├── supabase.ts    # Supabase client & types
│   ├── database.ts    # Database operations
│   ├── storage.ts     # File storage operations
│   └── payments.ts    # Payment gateway integration
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── UserDashboard.tsx
│   └── AdminDashboard.tsx
└── ...
```

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## 🎯 Quick Start Guide

1. **Set up Supabase**
   - Sign up at [supabase.com](https://app.supabase.com)
   - Create a new project
   - Run `supabase-schema.sql` in SQL Editor
   - Copy your project URL and anon key

2. **Set up Razorpay**
   - Sign up at [razorpay.com](https://razorpay.com)
   - Get your API keys
   - Set up backend for payment verification

3. **Configure Environment**
   - Create `.env` file with your credentials
   - Install dependencies: `npm install`
   - Run: `npm run dev`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

## 🔒 Security Notes

- Never expose Supabase service role key in frontend
- Never expose Razorpay secret key in frontend
- Always verify payments on backend
- Row Level Security (RLS) is enabled on all tables

## 🆘 Troubleshooting

### Authentication Issues
- Verify Supabase URL and keys are correct
- Check OAuth redirect URLs in Supabase settings
- Ensure database schema is properly set up

### Payment Issues
- Verify Razorpay key is correct
- Ensure backend endpoints are set up
- Check payment verification implementation

### Database Issues
- Ensure SQL schema was run successfully
- Check RLS policies are enabled
- Verify user permissions

## 📖 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Razorpay Documentation](https://razorpay.com/docs)
- [React Documentation](https://react.dev)
- [Original Figma Design](https://www.figma.com/design/aeZldKxMGChk7rA8maj77I/Legal-Services-Website-Frontend)

## 🎉 Features Implemented

✅ Complete authentication system (Email, OTP, OAuth)  
✅ User and admin dashboards  
✅ Document upload and management  
✅ Payment gateway integration  
✅ Admin CRM portal  
✅ Support ticket system  
✅ Service tracking and management  
✅ Row Level Security (RLS)  
✅ File storage with access control  

## 📄 License

This project is private and proprietary.

---

**Need Help?** Check the [Integration Guide](./INTEGRATION_GUIDE.md) for detailed setup instructions.
  