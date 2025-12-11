export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          display_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
          plan: 'free' | 'basic' | 'premium'
          renewal_date: string | null
          provider_receipt: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
          plan: 'free' | 'basic' | 'premium'
          renewal_date?: string | null
          provider_receipt?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          status?: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
          plan?: 'free' | 'basic' | 'premium'
          renewal_date?: string | null
          provider_receipt?: Json | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'subscriptions_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          }
        ]
      }
      trips: {
        Row: {
          id: string
          user_id: string
          country: string
          start_date: string
          end_date: string
          budget: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          country: string
          start_date: string
          end_date: string
          budget?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          country?: string
          start_date?: string
          end_date?: string
          budget?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'trips_user_id_fkey'
            columns: ['user_id']
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          }
        ]
      }
      preferences: {
        Row: {
          id: string
          trip_id: string
          travel_types: string[] | null
          interests: string[] | null
          activity_levels: string[] | null
          custom_tags: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          travel_types?: string[] | null
          interests?: string[] | null
          activity_levels?: string[] | null
          custom_tags?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          travel_types?: string[] | null
          interests?: string[] | null
          activity_levels?: string[] | null
          custom_tags?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'preferences_trip_id_fkey'
            columns: ['trip_id']
            referencedRelation: 'trips'
            referencedColumns: ['id']
          }
        ]
      }
      trip_plans: {
        Row: {
          id: string
          trip_id: string
          plan_json: Json
          generated_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          plan_json: Json
          generated_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          trip_id?: string
          plan_json?: Json
          generated_at?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'trip_plans_trip_id_fkey'
            columns: ['trip_id']
            referencedRelation: 'trips'
            referencedColumns: ['id']
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
