export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      assistant_quota: {
        Row: {
          bucket: string
          used: number
          window_start: string
        }
        Insert: {
          bucket: string
          used?: number
          window_start: string
        }
        Update: {
          bucket?: string
          used?: number
          window_start?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      book_orders: {
        Row: {
          address: string | null
          book_id: string
          city: string | null
          created_at: string
          currency: string
          email: string
          format: string
          full_name: string
          governorate: string | null
          id: string
          phone: string | null
          quantity: number
          status: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          book_id: string
          city?: string | null
          created_at?: string
          currency?: string
          email: string
          format: string
          full_name: string
          governorate?: string | null
          id?: string
          phone?: string | null
          quantity?: number
          status?: string
          unit_price: number
        }
        Update: {
          address?: string | null
          book_id?: string
          city?: string | null
          created_at?: string
          currency?: string
          email?: string
          format?: string
          full_name?: string
          governorate?: string | null
          id?: string
          phone?: string | null
          quantity?: number
          status?: string
          unit_price?: number
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          kind: string
          message: string
          name: string
          reference: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          kind: string
          message: string
          name: string
          reference?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          kind?: string
          message?: string
          name?: string
          reference?: string | null
          status?: string
        }
        Relationships: []
      }
      interest_signups: {
        Row: {
          attendee_role: string
          book: string
          created_at: string
          email: string
          id: string
          name: string | null
        }
        ComputedFields: never
        Insert: {
          attendee_role: string
          book: string
          created_at?: string
          email: string
          id?: string
          name?: string | null
        }
        Update: {
          attendee_role?: string
          book?: string
          created_at?: string
          email?: string
          id?: string
          name?: string | null
        }
        Relationships: []
      }
      learning_progress: {
        Row: {
          completed_at: string | null
          content_id: string
          content_type: string
          position_seconds: number
          progress_percent: number
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          content_id: string
          content_type: string
          position_seconds?: number
          progress_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          content_id?: string
          content_type?: string
          position_seconds?: number
          progress_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      program_feedback: {
        Row: {
          clarity: number
          created_at: string
          facilitator: number
          helped: string | null
          id: string
          improve: string | null
          outcome_after: number
          outcome_before: number
          program_id: string
          recommend: number
          safety: number
          unmet_distress: boolean
          usefulness: number
        }
        ComputedFields: never
        Insert: {
          clarity: number
          created_at?: string
          facilitator: number
          helped?: string | null
          id?: string
          improve?: string | null
          outcome_after: number
          outcome_before: number
          program_id: string
          recommend: number
          safety: number
          unmet_distress: boolean
          usefulness: number
        }
        Update: {
          clarity?: number
          created_at?: string
          facilitator?: number
          helped?: string | null
          id?: string
          improve?: string | null
          outcome_after?: number
          outcome_before?: number
          program_id?: string
          recommend?: number
          safety?: number
          unmet_distress?: boolean
          usefulness?: number
        }
        Relationships: []
      }
      program_bookings: {
        Row: {
          attendee_role: string
          cohort_start: string
          created_at: string
          email: string
          full_name: string
          id: string
          notes: string | null
          phone: string | null
          program_id: string
        }
        ComputedFields: never
        Insert: {
          attendee_role: string
          cohort_start: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          notes?: string | null
          phone?: string | null
          program_id: string
        }
        Update: {
          attendee_role?: string
          cohort_start?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          notes?: string | null
          phone?: string | null
          program_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      purge_expired_form_data: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      take_assistant_quota: {
        Args: { p_global_limit: number; p_visitor: string; p_visitor_limit: number }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
