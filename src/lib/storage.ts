import { supabase } from './supabase';
import { Document } from './supabase';

export async function uploadDocument(
  file: File,
  userId: string,
  userServiceId?: string
): Promise<{ data: Document | null; error: any }> {
  try {
    // Create unique file path
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${Date.now()}.${fileExt}`;
    const filePath = `documents/${fileName}`;

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      return { data: null, error: uploadError };
    }

    // Get public URL
    const { data: urlData } = supabase.storage.from('documents').getPublicUrl(filePath);

    // Create document record in database
    const { data: docData, error: docError } = await supabase
      .from('documents')
      .insert({
        user_id: userId,
        user_service_id: userServiceId,
        name: file.name,
        file_path: filePath,
        file_type: file.type,
        file_size: file.size,
        status: 'pending',
      })
      .select()
      .single();

    if (docError) {
      // If document record creation fails, try to delete uploaded file
      await supabase.storage.from('documents').remove([filePath]);
      return { data: null, error: docError };
    }

    return { data: docData, error: null };
  } catch (error: any) {
    return { data: null, error };
  }
}

export async function getDocuments(userId: string, userServiceId?: string): Promise<{ data: Document[] | null; error: any }> {
  let query = supabase
    .from('documents')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (userServiceId) {
    query = query.eq('user_service_id', userServiceId);
  }

  return await query;
}

export async function getDocumentUrl(filePath: string): Promise<string> {
  const { data } = supabase.storage.from('documents').getPublicUrl(filePath);
  return data.publicUrl;
}

export async function deleteDocument(documentId: string, filePath: string): Promise<{ error: any }> {
  // Delete from storage
  const { error: storageError } = await supabase.storage.from('documents').remove([filePath]);

  if (storageError) {
    return { error: storageError };
  }

  // Delete from database
  const { error: dbError } = await supabase.from('documents').delete().eq('id', documentId);

  return { error: dbError };
}









