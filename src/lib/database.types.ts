export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      app_users: {
        Row: {
          birthday: string | null
          created_at: string
          firstname: string
          id: string
          lastname: string
          mail: string | null
          role: Database["public"]["Enums"]["app_user_role"]
        }
        Insert: {
          birthday?: string | null
          created_at?: string
          firstname: string
          id: string
          lastname: string
          mail?: string | null
          role?: Database["public"]["Enums"]["app_user_role"]
        }
        Update: {
          birthday?: string | null
          created_at?: string
          firstname?: string
          id?: string
          lastname?: string
          mail?: string | null
          role?: Database["public"]["Enums"]["app_user_role"]
        }
        Relationships: []
      }
      club_alerts: {
        Row: {
          action_link: string
          active: boolean
          created_at: string
          detail: string
          id: number
          location: string
          title: string
          type: Database["public"]["Enums"]["club_alert_type"]
        }
        Insert: {
          action_link?: string
          active?: boolean
          created_at?: string
          detail?: string
          id?: number
          location?: string
          title: string
          type?: Database["public"]["Enums"]["club_alert_type"]
        }
        Update: {
          action_link?: string
          active?: boolean
          created_at?: string
          detail?: string
          id?: number
          location?: string
          title?: string
          type?: Database["public"]["Enums"]["club_alert_type"]
        }
        Relationships: []
      }
      club_events: {
        Row: {
          created_at: string
          details: string
          end_at: string | null
          id: number
          name: string
          open_start: boolean
          start_at: string
        }
        Insert: {
          created_at?: string
          details?: string
          end_at?: string | null
          id?: number
          name: string
          open_start?: boolean
          start_at: string
        }
        Update: {
          created_at?: string
          details?: string
          end_at?: string | null
          id?: number
          name?: string
          open_start?: boolean
          start_at?: string
        }
        Relationships: []
      }
      club_teams: {
        Row: {
          category_key: string
          created_at: string
          id: number
          image_path: string | null
          members: string[]
          name: string
          result_link: string
          team_leader: string
        }
        Insert: {
          category_key: string
          created_at?: string
          id?: number
          image_path?: string | null
          members?: string[]
          name: string
          result_link?: string
          team_leader?: string
        }
        Update: {
          category_key?: string
          created_at?: string
          id?: number
          image_path?: string | null
          members?: string[]
          name?: string
          result_link?: string
          team_leader?: string
        }
        Relationships: []
      }
      royalty_houses: {
        Row: {
          adult_first_knight: string
          adult_king: string
          adult_robin_hood: string | null
          adult_second_knight: string
          created_at: string
          id: number
          image_caption: string | null
          image_src: string | null
          year: number
          youth_first_knight: string
          youth_king: string
          youth_second_knight: string
        }
        Insert: {
          adult_first_knight: string
          adult_king: string
          adult_robin_hood?: string | null
          adult_second_knight: string
          created_at?: string
          id?: number
          image_caption?: string | null
          image_src?: string | null
          year: number
          youth_first_knight: string
          youth_king: string
          youth_second_knight: string
        }
        Update: {
          adult_first_knight?: string
          adult_king?: string
          adult_robin_hood?: string | null
          adult_second_knight?: string
          created_at?: string
          id?: number
          image_caption?: string | null
          image_src?: string | null
          year?: number
          youth_first_knight?: string
          youth_king?: string
          youth_second_knight?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_app_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      app_user_role: "member" | "reporter" | "admin"
      club_alert_type: "success" | "info" | "warning" | "error"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]

export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]

export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]

export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T]
