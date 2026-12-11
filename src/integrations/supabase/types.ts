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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      beta_applications: {
        Row: {
          approve_token: string | null
          approve_token_used_at: string | null
          context: string
          created_at: string | null
          email: string
          email_normalized: string
          expectations: string | null
          id: string
          level: string
          name: string
        }
        ComputedFields: never
        Insert: {
          approve_token?: string | null
          approve_token_used_at?: string | null
          context: string
          created_at?: string | null
          email: string
          email_normalized: string
          expectations?: string | null
          id?: string
          level: string
          name: string
        }
        Update: {
          approve_token?: string | null
          approve_token_used_at?: string | null
          context?: string
          created_at?: string | null
          email?: string
          email_normalized?: string
          expectations?: string | null
          id?: string
          level?: string
          name?: string
        }
        Relationships: []
      }
      beta_invitations: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          product_id: string | null
          source: Database["public"]["Enums"]["user_source"]
          tmp_name: string | null
          token: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at: string
          id?: string
          product_id?: string | null
          source?: Database["public"]["Enums"]["user_source"]
          tmp_name?: string | null
          token: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          product_id?: string | null
          source?: Database["public"]["Enums"]["user_source"]
          tmp_name?: string | null
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      features: {
        Row: {
          created_at: string | null
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id: string
          label: string
        }
        Update: {
          created_at?: string | null
          id?: string
          label?: string
        }
        Relationships: []
      }
      feedbacks: {
        Row: {
          circles: NonNullable<Json>
          context: NonNullable<Json>
          created_at: string | null
          email: string | null
          feature_id: string
          id: string
          message: string
          screenshot_url: string | null
          user_id: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          circles?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string | null
          email?: string | null
          feature_id: string
          id?: string
          message: string
          screenshot_url?: string | null
          user_id?: string | null
          video_url?: string | null
        }
        Update: {
          circles?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string | null
          email?: string | null
          feature_id?: string
          id?: string
          message?: string
          screenshot_url?: string | null
          user_id?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feedbacks_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "features"
            referencedColumns: ["id"]
          },
        ]
      }
      ncxt_products: {
        Row: {
          brand_name: string | null
          created_at: string
          domain: string | null
          id: string
          landing_pag_url: string | null
          name: string | null
        }
        ComputedFields: never
        Insert: {
          brand_name?: string | null
          created_at?: string
          domain?: string | null
          id?: string
          landing_pag_url?: string | null
          name?: string | null
        }
        Update: {
          brand_name?: string | null
          created_at?: string
          domain?: string | null
          id?: string
          landing_pag_url?: string | null
          name?: string | null
        }
        Relationships: []
      }
      nocode_saas_asset: {
        Row: {
          color_rgb: string | null
          created_at: string
          icon_url: string | null
          id: number
          name: string | null
        }
        ComputedFields: never
        Insert: {
          color_rgb?: string | null
          created_at?: string
          icon_url?: string | null
          id?: number
          name?: string | null
        }
        Update: {
          color_rgb?: string | null
          created_at?: string
          icon_url?: string | null
          id?: number
          name?: string | null
        }
        Relationships: []
      }
      pinnpm_packages: {
        Row: {
          created_at: string | null
          days_since_update: number | null
          description: string | null
          downloads: string | null
          has_typescript: boolean | null
          icon_color: string | null
          icon_url: string | null
          id: string
          is_deprecated: boolean | null
          keywords: string[] | null
          last_npm_fetch: string | null
          maintenance_last_checked: string | null
          maintenance_score: number | null
          name: string
          npms_final_score: number | null
          pin_count: number | null
          popularity_score: number | null
          quality_score: number | null
          security_details: Json | null
          security_last_checked: string | null
          security_score: number | null
          tag: string
          trust_level: string | null
          trust_score: number | null
          updated_at: string | null
          weekly_downloads: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          days_since_update?: number | null
          description?: string | null
          downloads?: string | null
          has_typescript?: boolean | null
          icon_color?: string | null
          icon_url?: string | null
          id?: string
          is_deprecated?: boolean | null
          keywords?: string[] | null
          last_npm_fetch?: string | null
          maintenance_last_checked?: string | null
          maintenance_score?: number | null
          name: string
          npms_final_score?: number | null
          pin_count?: number | null
          popularity_score?: number | null
          quality_score?: number | null
          security_details?: Json | null
          security_last_checked?: string | null
          security_score?: number | null
          tag?: string
          trust_level?: string | null
          trust_score?: number | null
          updated_at?: string | null
          weekly_downloads?: number | null
        }
        Update: {
          created_at?: string | null
          days_since_update?: number | null
          description?: string | null
          downloads?: string | null
          has_typescript?: boolean | null
          icon_color?: string | null
          icon_url?: string | null
          id?: string
          is_deprecated?: boolean | null
          keywords?: string[] | null
          last_npm_fetch?: string | null
          maintenance_last_checked?: string | null
          maintenance_score?: number | null
          name?: string
          npms_final_score?: number | null
          pin_count?: number | null
          popularity_score?: number | null
          quality_score?: number | null
          security_details?: Json | null
          security_last_checked?: string | null
          security_score?: number | null
          tag?: string
          trust_level?: string | null
          trust_score?: number | null
          updated_at?: string | null
          weekly_downloads?: number | null
        }
        Relationships: []
      }
      pinnpm_user_favorites: {
        Row: {
          comments: string | null
          created_at: string | null
          id: string
          package_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          created_at?: string | null
          id?: string
          package_id: string
          user_id?: string | null
        }
        Update: {
          comments?: string | null
          created_at?: string | null
          id?: string
          package_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pinnpm_fk_user_favorites_package_id"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pinnpm_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pinnpm_fk_user_favorites_package_id"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pinnpm_view_popular_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pinnpm_fk_user_favorites_package_id"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "pinnpm_view_user_favorites"
            referencedColumns: ["id"]
          },
        ]
      }
      pinnpm_user_preferences: {
        Row: {
          created_at: string | null
          id: string
          settings: NonNullable<Json>
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          settings?: NonNullable<Json>
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          settings?: NonNullable<Json>
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      stripe_customers: {
        Row: {
          created_at: string | null
          customer_id: string
          deleted_at: string | null
          id: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_id: string
          deleted_at?: string | null
          id?: never
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          customer_id?: string
          deleted_at?: string | null
          id?: never
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      stripe_orders: {
        Row: {
          amount_subtotal: number
          amount_total: number
          checkout_session_id: string
          created_at: string | null
          currency: string
          customer_id: string
          deleted_at: string | null
          id: number
          payment_intent_id: string
          payment_status: string
          status: Database["public"]["Enums"]["stripe_order_status"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_subtotal: number
          amount_total: number
          checkout_session_id: string
          created_at?: string | null
          currency: string
          customer_id: string
          deleted_at?: string | null
          id?: never
          payment_intent_id: string
          payment_status: string
          status?: Database["public"]["Enums"]["stripe_order_status"]
          updated_at?: string | null
        }
        Update: {
          amount_subtotal?: number
          amount_total?: number
          checkout_session_id?: string
          created_at?: string | null
          currency?: string
          customer_id?: string
          deleted_at?: string | null
          id?: never
          payment_intent_id?: string
          payment_status?: string
          status?: Database["public"]["Enums"]["stripe_order_status"]
          updated_at?: string | null
        }
        Relationships: []
      }
      stripe_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: number | null
          current_period_start: number | null
          customer_id: string
          deleted_at: string | null
          id: number
          payment_method_brand: string | null
          payment_method_last4: string | null
          price_id: string | null
          status: Database["public"]["Enums"]["stripe_subscription_status"]
          subscription_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: number | null
          current_period_start?: number | null
          customer_id: string
          deleted_at?: string | null
          id?: never
          payment_method_brand?: string | null
          payment_method_last4?: string | null
          price_id?: string | null
          status: Database["public"]["Enums"]["stripe_subscription_status"]
          subscription_id?: string | null
          updated_at?: string | null
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: number | null
          current_period_start?: number | null
          customer_id?: string
          deleted_at?: string | null
          id?: never
          payment_method_brand?: string | null
          payment_method_last4?: string | null
          price_id?: string | null
          status?: Database["public"]["Enums"]["stripe_subscription_status"]
          subscription_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string | null
          newsletter_opted_in: boolean
          onboarding_progress: Json | null
          role: Database["public"]["Enums"]["user_role"]
          source: Database["public"]["Enums"]["user_source"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id: string
          last_name?: string | null
          newsletter_opted_in?: boolean
          onboarding_progress?: Json | null
          role?: Database["public"]["Enums"]["user_role"]
          source?: Database["public"]["Enums"]["user_source"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string | null
          newsletter_opted_in?: boolean
          onboarding_progress?: Json | null
          role?: Database["public"]["Enums"]["user_role"]
          source?: Database["public"]["Enums"]["user_source"]
          updated_at?: string
        }
        Relationships: []
      }
      users_products: {
        Row: {
          created_at: string
          plan: string
          product_id: string
          trial_ends_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          plan: string
          product_id: string
          trial_ends_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          plan?: string
          product_id?: string
          trial_ends_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_products_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      phc_products: {
        Row: {
          created_at: string | null
          description: string | null
          id: string | null
          nom: string | null
          tags: string[] | null
          updated_at: string | null
          user_id: string | null
          vote_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string | null
          nom?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string | null
          vote_count?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string | null
          nom?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string | null
          vote_count?: number | null
        }
        Relationships: []
      }
      phc_products_with_details: {
        Row: {
          created_at: string | null
          creator_avatar: string | null
          creator_email: string | null
          creator_username: string | null
          description: string | null
          id: string | null
          nom: string | null
          tags: string[] | null
          updated_at: string | null
          user_id: string | null
          vote_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      phc_votes: {
        Row: {
          created_at: string | null
          product_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          product_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          product_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pinnpm_view_package_stats: {
        Row: {
          avg_pins_per_package: number | null
          max_pins: number | null
          package_count: number | null
          tag: string | null
          total_pins: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      pinnpm_view_popular_packages: {
        Row: {
          created_at: string | null
          description: string | null
          downloads: string | null
          id: string | null
          keywords: string[] | null
          name: string | null
          pin_count: number | null
          tag: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          downloads?: string | null
          id?: string | null
          keywords?: string[] | null
          name?: string | null
          pin_count?: number | null
          tag?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          downloads?: string | null
          id?: string | null
          keywords?: string[] | null
          name?: string | null
          pin_count?: number | null
          tag?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pinnpm_view_user_favorites: {
        Row: {
          created_at: string | null
          days_since_update: number | null
          description: string | null
          downloads: string | null
          has_typescript: boolean | null
          icon_color: string | null
          icon_url: string | null
          id: string | null
          is_deprecated: boolean | null
          keywords: string[] | null
          last_npm_fetch: string | null
          maintenance_last_checked: string | null
          maintenance_score: number | null
          name: string | null
          npms_final_score: number | null
          pin_count: number | null
          pinned_at: string | null
          popularity_score: number | null
          quality_score: number | null
          security_details: Json | null
          security_last_checked: string | null
          security_score: number | null
          tag: string | null
          trust_level: string | null
          trust_score: number | null
          updated_at: string | null
          user_id: string | null
          weekly_downloads: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      stripe_user_orders: {
        Row: {
          amount_subtotal: number | null
          amount_total: number | null
          checkout_session_id: string | null
          currency: string | null
          customer_id: string | null
          order_date: string | null
          order_id: number | null
          order_status:
            | Database["public"]["Enums"]["stripe_order_status"]
            | null
          payment_intent_id: string | null
          payment_status: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      stripe_user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          current_period_end: number | null
          current_period_start: number | null
          customer_id: string | null
          payment_method_brand: string | null
          payment_method_last4: string | null
          price_id: string | null
          subscription_id: string | null
          subscription_status:
            | Database["public"]["Enums"]["stripe_subscription_status"]
            | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      pinnpm_add_user_favorite: {
        Args: {
          downloads_param: string
          package_name_param: string
          package_tag_param: string
          user_id_param: string
        }
        Returns: {
          downloads: string
          id: string
          package_name: string
          package_tag: string
          pinned_at: string
          user_id: string
        }[]
      }
      pinnpm_get_user_favorites: {
        Args: { user_id_param: string }
        Returns: {
          downloads: string
          id: string
          package_name: string
          package_tag: string
          pinned_at: string
          user_id: string
        }[]
      }
      pinnpm_get_user_preferences: {
        Args: { user_id_param: string }
        Returns: {
          created_at: string
          id: string
          settings: Json
          updated_at: string
          user_id: string
        }[]
      }
      pinnpm_remove_user_favorite: {
        Args: { package_name_param: string; user_id_param: string }
        Returns: boolean
      }
      pinnpm_upsert_user_preferences: {
        Args: { settings_param: Json; user_id_param: string }
        Returns: Json
      }
      validate_invite_token: { Args: { p_token: string }; Returns: boolean }
    }
    Enums: {
      stripe_order_status: "pending" | "completed" | "canceled"
      stripe_subscription_status:
        | "not_started"
        | "incomplete"
        | "incomplete_expired"
        | "trialing"
        | "active"
        | "past_due"
        | "canceled"
        | "unpaid"
        | "paused"
      user_role: "user" | "admin"
      user_source:
        | "organic"
        | "invitation"
        | "appsumo"
        | "producthunt"
        | "slack-approve"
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
    Enums: {
      stripe_order_status: ["pending", "completed", "canceled"],
      stripe_subscription_status: [
        "not_started",
        "incomplete",
        "incomplete_expired",
        "trialing",
        "active",
        "past_due",
        "canceled",
        "unpaid",
        "paused",
      ],
      user_role: ["user", "admin"],
      user_source: [
        "organic",
        "invitation",
        "appsumo",
        "producthunt",
        "slack-approve",
      ],
    },
  },
} as const
