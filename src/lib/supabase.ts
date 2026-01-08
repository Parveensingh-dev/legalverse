import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Supabase configuration
// Get these from your Supabase project dashboard: https://app.supabase.com
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// Create Supabase client with placeholder values if credentials are missing
// This prevents the app from crashing, but Supabase features won't work until credentials are added
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Check if credentials are configured
export const isSupabaseConfigured = () => {
  return supabaseUrl !== 'https://placeholder.supabase.co' && 
         supabaseAnonKey !== 'placeholder-key' &&
         supabaseUrl !== '' && 
         supabaseAnonKey !== '';
};

if (!isSupabaseConfigured()) {
  console.warn('⚠️ Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file');
  console.warn('The app will run but authentication and database features will not work until credentials are configured.');
}

// Database types
export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  created_at: string;
}

export interface UserService {
  id: string;
  user_id: string;
  service_id: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  progress: number;
  payment_status: 'pending' | 'paid' | 'refunded';
  payment_id?: string;
  created_at: string;
  updated_at: string;
  service?: Service;
}

export interface Document {
  id: string;
  user_id: string;
  user_service_id?: string;
  name: string;
  file_path: string;
  file_type: string;
  file_size: number;
  status: 'pending' | 'approved' | 'rejected';
  admin_notes?: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  created_at: string;
  updated_at: string;
}

