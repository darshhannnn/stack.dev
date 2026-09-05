import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** True when env vars are present and non-placeholder */
export const isSupabaseConfigured: boolean = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your-anon-key'),
)

/** Supabase client — null when credentials are not configured */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

export type Database = {
  public: {
    Tables: {
      user_projects: {
        Row: {
          id: string
          user_id: string
          category: string
          users: string
          hosting: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_projects']['Row'], 'id' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['user_projects']['Insert']>
      }
      roadmap_progress: {
        Row: {
          id: string
          user_id: string
          category: string
          task_ids: string[]
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['roadmap_progress']['Row'], 'id' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['roadmap_progress']['Insert']>
      }
      chat_messages: {
        Row: {
          id: string
          user_id: string
          message_id: string
          role: 'user' | 'bot' | 'system'
          text: string
          timestamp: number
          suggestions: string[]
          cards_json: unknown
          context_category: string | null
          context_users: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['chat_messages']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['chat_messages']['Insert']>
      }
    }
  }
}
