export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.4';
  };
  public: {
    Tables: {
      blog_posts: {
        Row: {
          author_id: string | null;
          content: string;
          cover_image: string | null;
          created_at: string;
          excerpt: string | null;
          id: string;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          status: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          author_id?: string | null;
          content: string;
          cover_image?: string | null;
          created_at?: string;
          excerpt?: string | null;
          id?: string;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          author_id?: string | null;
          content?: string;
          cover_image?: string | null;
          created_at?: string;
          excerpt?: string | null;
          id?: string;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          status?: string;
          title?: string;
          updated_at?: string;
        };
      };
      profiles: {
        Row: {
          created_at: string;
          email: string | null;
          full_name: string | null;
          id: string;
          role: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id: string;
          role?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          full_name?: string | null;
          id?: string;
          role?: string;
          updated_at?: string;
        };
      };
      queue_events: {
        Row: {
          created_at: string;
          created_by: string | null;
          event_type: string;
          id: string;
          payload: Json;
          ticket_id: string;
        };
        Insert: {
          created_at?: string;
          created_by?: string | null;
          event_type: string;
          id?: string;
          payload?: Json;
          ticket_id: string;
        };
        Update: {
          created_at?: string;
          created_by?: string | null;
          event_type?: string;
          id?: string;
          payload?: Json;
          ticket_id?: string;
        };
      };
      queue_tickets: {
        Row: {
          called_at: string | null;
          completed_at: string | null;
          counter_id: string | null;
          created_at: string;
          created_by: string | null;
          customer_name: string;
          estimated_wait_minutes: number;
          id: string;
          notes: string | null;
          priority: string;
          service_type: string;
          status: string;
          ticket_number: string;
          updated_at: string;
        };
        Insert: {
          called_at?: string | null;
          completed_at?: string | null;
          counter_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          customer_name: string;
          estimated_wait_minutes?: number;
          id?: string;
          notes?: string | null;
          priority?: string;
          service_type: string;
          status?: string;
          ticket_number: string;
          updated_at?: string;
        };
        Update: {
          called_at?: string | null;
          completed_at?: string | null;
          counter_id?: string | null;
          created_at?: string;
          created_by?: string | null;
          customer_name?: string;
          estimated_wait_minutes?: number;
          id?: string;
          notes?: string | null;
          priority?: string;
          service_type?: string;
          status?: string;
          ticket_number?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: { Args: { user_id: string }; Returns: boolean };
      is_staff_or_admin: { Args: { user_id: string }; Returns: boolean };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type PublicSchema = Database['public'];
export type BlogPost = PublicSchema['Tables']['blog_posts']['Row'];
export type Profile = PublicSchema['Tables']['profiles']['Row'];
export type QueueTicket = PublicSchema['Tables']['queue_tickets']['Row'];
export type QueueEvent = PublicSchema['Tables']['queue_events']['Row'];
