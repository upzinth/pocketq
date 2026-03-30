'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentProfile, getCurrentUser } from '@/lib/supabase/queries';

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function createQueueTicketAction(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  const supabase = createClient();
  const customerName = String(formData.get('customerName') || '').trim();
  const serviceType = String(formData.get('serviceType') || '').trim();
  const priority = String(formData.get('priority') || 'normal').trim();
  const notes = String(formData.get('notes') || '').trim();

  if (!customerName || !serviceType) {
    return;
  }

  const ticketNumber = `Q${Date.now().toString().slice(-6)}`;

  const { data, error } = await supabase
    .from('queue_tickets')
    .insert({
      ticket_number: ticketNumber,
      customer_name: customerName,
      service_type: serviceType,
      priority,
      notes,
      estimated_wait_minutes: priority === 'vip' ? 3 : priority === 'urgent' ? 6 : 12,
      created_by: user.id
    })
    .select('id')
    .single();

  if (!error && data) {
    await supabase.from('queue_events').insert({
      ticket_id: data.id,
      event_type: 'created',
      created_by: user.id,
      payload: {
        ticketNumber,
        serviceType,
        priority
      }
    });
  }

  revalidatePath('/app/queue');
  revalidatePath('/dashboard');
}

export async function updateQueueTicketStatusAction(formData: FormData) {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();

  if (!user || !profile || !['admin', 'staff'].includes(profile.role)) {
    redirect('/login');
  }

  const supabase = createClient();
  const ticketId = String(formData.get('ticketId') || '');
  const nextStatus = String(formData.get('nextStatus') || 'waiting');
  const counterId = String(formData.get('counterId') || '');

  const patch: Record<string, string | null> = {
    status: nextStatus,
    counter_id: counterId || null
  };

  if (nextStatus === 'called') {
    patch.called_at = new Date().toISOString();
  }

  if (nextStatus === 'completed') {
    patch.completed_at = new Date().toISOString();
  }

  const { error } = await supabase.from('queue_tickets').update(patch).eq('id', ticketId);

  if (!error) {
    await supabase.from('queue_events').insert({
      ticket_id: ticketId,
      event_type: nextStatus === 'completed' ? 'completed' : 'updated',
      created_by: user.id,
      payload: {
        status: nextStatus,
        counterId: counterId || null
      }
    });
  }

  revalidatePath('/app/queue');
  revalidatePath('/dashboard');
  revalidatePath('/admin');
}

export async function createBlogPostAction(formData: FormData) {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();

  if (!user || !profile || !['admin', 'staff'].includes(profile.role)) {
    redirect('/login');
  }

  const title = String(formData.get('title') || '').trim();
  const excerpt = String(formData.get('excerpt') || '').trim();
  const content = String(formData.get('content') || '').trim();
  const coverImage = String(formData.get('coverImage') || '').trim();
  const status = String(formData.get('status') || 'draft').trim();

  if (!title || !content) {
    return;
  }

  const supabase = createClient();
  await supabase.from('blog_posts').insert({
    title,
    slug: slugify(title),
    excerpt,
    content,
    cover_image: coverImage || null,
    seo_title: `${title} | PocketQ`,
    seo_description: excerpt || title,
    status,
    published_at: status === 'published' ? new Date().toISOString() : null,
    author_id: user.id
  });

  revalidatePath('/blog');
  revalidatePath('/admin');
}

export async function updateProfileRoleAction(formData: FormData) {
  const profile = await getCurrentProfile();

  if (!profile || profile.role !== 'admin') {
    redirect('/login');
  }

  const supabase = createClient();
  const profileId = String(formData.get('profileId') || '');
  const role = String(formData.get('role') || 'customer');

  await supabase.from('profiles').update({ role }).eq('id', profileId);

  revalidatePath('/admin');
}
