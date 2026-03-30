import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';
import type { BlogPost, Profile, QueueTicket } from '@/lib/supabase/types';

export const getCurrentUser = cache(async () => {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return user;
});

export const getCurrentProfile = cache(async (): Promise<Profile | null> => {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();

  return data ?? null;
});

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (error) {
    return [];
  }

  return data ?? [];
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    return null;
  }

  return data;
}

export async function getQueueTickets(): Promise<QueueTicket[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('queue_tickets')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    return [];
  }

  return data ?? [];
}

export async function getQueueOverview() {
  const tickets = await getQueueTickets();

  const nowServing = tickets.filter((ticket) => ticket.status === 'serving' || ticket.status === 'called');
  const waiting = tickets.filter((ticket) => ticket.status === 'waiting');
  const completed = tickets.filter((ticket) => ticket.status === 'completed');

  return {
    tickets,
    nowServing,
    waiting,
    completed
  };
}
