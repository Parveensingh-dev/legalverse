import { supabase, UserService, Service, SupportTicket } from './supabase';

// User Services
export async function getUserServices(userId: string): Promise<{ data: UserService[] | null; error: any }> {
  return await supabase
    .from('user_services')
    .select(`
      *,
      service:services (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
}

export async function createUserService(
  userId: string,
  serviceId: string
): Promise<{ data: UserService | null; error: any }> {
  const { data, error } = await supabase
    .from('user_services')
    .insert({
      user_id: userId,
      service_id: serviceId,
      status: 'pending',
      progress: 0,
      payment_status: 'pending',
    })
    .select()
    .single();

  return { data, error };
}

export async function updateUserServiceStatus(
  serviceId: string,
  status: UserService['status'],
  progress?: number
): Promise<{ error: any }> {
  const updateData: any = { status, updated_at: new Date().toISOString() };
  if (progress !== undefined) {
    updateData.progress = progress;
  }

  const { error } = await supabase
    .from('user_services')
    .update(updateData)
    .eq('id', serviceId);

  return { error };
}

export async function updatePaymentStatus(
  serviceId: string,
  paymentId: string,
  paymentStatus: 'paid' | 'refunded'
): Promise<{ error: any }> {
  const { error } = await supabase
    .from('user_services')
    .update({
      payment_id: paymentId,
      payment_status: paymentStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', serviceId);

  return { error };
}

// Services
export async function getServices(): Promise<{ data: Service[] | null; error: any }> {
  return await supabase.from('services').select('*').order('created_at', { ascending: false });
}

export async function getService(serviceId: string): Promise<{ data: Service | null; error: any }> {
  return await supabase.from('services').select('*').eq('id', serviceId).single();
}

// Support Tickets
export async function createSupportTicket(
  userId: string,
  subject: string,
  message: string
): Promise<{ data: SupportTicket | null; error: any }> {
  const { data, error } = await supabase
    .from('support_tickets')
    .insert({
      user_id: userId,
      subject,
      message,
      status: 'open',
    })
    .select()
    .single();

  return { data, error };
}

export async function getUserTickets(userId: string): Promise<{ data: SupportTicket[] | null; error: any }> {
  return await supabase
    .from('support_tickets')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
}

// Admin functions
export async function getAllUsers(): Promise<{ data: any[] | null; error: any }> {
  return await supabase.from('users').select('*').order('created_at', { ascending: false });
}

export async function getAllUserServices(): Promise<{ data: UserService[] | null; error: any }> {
  return await supabase
    .from('user_services')
    .select(`
      *,
      service:services (*),
      user:users (id, email, full_name, phone)
    `)
    .order('created_at', { ascending: false });
}

export async function getAllDocuments(): Promise<{ data: any[] | null; error: any }> {
  return await supabase
    .from('documents')
    .select(`
      *,
      user:users (id, email, full_name),
      user_service:user_services (id, service:services (name))
    `)
    .eq('status', 'pending')
    .order('created_at', { ascending: false });
}

export async function updateDocumentStatus(
  documentId: string,
  status: 'approved' | 'rejected',
  adminNotes?: string
): Promise<{ error: any }> {
  const { error } = await supabase
    .from('documents')
    .update({
      status,
      admin_notes: adminNotes,
    })
    .eq('id', documentId);

  return { error };
}









