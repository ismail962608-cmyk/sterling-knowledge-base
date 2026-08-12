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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      api_clients: {
        Row: {
          allowed_resort_ids: string[]
          contact_email: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          notes: string
          organization: string
          updated_at: string
        }
        Insert: {
          allowed_resort_ids?: string[]
          contact_email?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string
          organization?: string
          updated_at?: string
        }
        Update: {
          allowed_resort_ids?: string[]
          contact_email?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string
          organization?: string
          updated_at?: string
        }
        Relationships: []
      }
      api_request_log: {
        Row: {
          client_id: string | null
          created_at: string
          duration_ms: number
          id: string
          ip_address: string
          method: string
          path: string
          status_code: number
          token_id: string | null
          user_agent: string
        }
        Insert: {
          client_id?: string | null
          created_at?: string
          duration_ms?: number
          id?: string
          ip_address?: string
          method?: string
          path: string
          status_code: number
          token_id?: string | null
          user_agent?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          duration_ms?: number
          id?: string
          ip_address?: string
          method?: string
          path?: string
          status_code?: number
          token_id?: string | null
          user_agent?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_request_log_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "api_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_request_log_token_id_fkey"
            columns: ["token_id"]
            isOneToOne: false
            referencedRelation: "api_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      api_tokens: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          last_used_at: string | null
          name: string
          rate_limit_per_minute: number
          request_count: number
          revoked_at: string | null
          scopes: string[]
          token_hash: string
          token_prefix: string
          updated_at: string
        }
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name?: string
          rate_limit_per_minute?: number
          request_count?: number
          revoked_at?: string | null
          scopes?: string[]
          token_hash: string
          token_prefix: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name?: string
          rate_limit_per_minute?: number
          request_count?: number
          revoked_at?: string | null
          scopes?: string[]
          token_hash?: string
          token_prefix?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_tokens_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "api_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_name: string
          changes: Json
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          resort_id: string | null
          resort_name: string
          summary: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_name?: string
          changes?: Json
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          resort_id?: string | null
          resort_name?: string
          summary?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_name?: string
          changes?: Json
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          resort_id?: string | null
          resort_name?: string
          summary?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id: string
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      resort_activities: {
        Row: {
          category: string
          charge: string
          created_at: string
          description: string
          duration: string
          id: string
          max_pax: number
          min_pax: number
          name: string
          resort_id: string
          sort_order: number
          timing: string
        }
        Insert: {
          category?: string
          charge?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          max_pax?: number
          min_pax?: number
          name?: string
          resort_id: string
          sort_order?: number
          timing?: string
        }
        Update: {
          category?: string
          charge?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          max_pax?: number
          min_pax?: number
          name?: string
          resort_id?: string
          sort_order?: number
          timing?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_activities_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_banquet_charges: {
        Row: {
          charge: string
          created_at: string
          gst: string
          head: string
          id: string
          resort_id: string
          sort_order: number
        }
        Insert: {
          charge?: string
          created_at?: string
          gst?: string
          head?: string
          id?: string
          resort_id: string
          sort_order?: number
        }
        Update: {
          charge?: string
          created_at?: string
          gst?: string
          head?: string
          id?: string
          resort_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "resort_banquet_charges_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_banquets: {
        Row: {
          area_sqft: number
          breadth_ft: number
          classroom: number
          cluster: number
          created_at: string
          height_ft: number
          id: string
          lawn_attached: boolean
          length_ft: number
          location: string
          name: string
          prefunction_sqft: number
          resort_id: string
          round_table: number
          sort_order: number
          theater: number
          u_shape: number
          washroom_attached: boolean
        }
        Insert: {
          area_sqft?: number
          breadth_ft?: number
          classroom?: number
          cluster?: number
          created_at?: string
          height_ft?: number
          id?: string
          lawn_attached?: boolean
          length_ft?: number
          location?: string
          name?: string
          prefunction_sqft?: number
          resort_id: string
          round_table?: number
          sort_order?: number
          theater?: number
          u_shape?: number
          washroom_attached?: boolean
        }
        Update: {
          area_sqft?: number
          breadth_ft?: number
          classroom?: number
          cluster?: number
          created_at?: string
          height_ft?: number
          id?: string
          lawn_attached?: boolean
          length_ft?: number
          location?: string
          name?: string
          prefunction_sqft?: number
          resort_id?: string
          round_table?: number
          sort_order?: number
          theater?: number
          u_shape?: number
          washroom_attached?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "resort_banquets_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_change_requests: {
        Row: {
          after_data: Json
          before_data: Json
          changed_fields: string[]
          created_at: string
          id: string
          operation: string
          record_id: string | null
          record_label: string
          requested_by: string | null
          requester_name: string
          resort_id: string
          resort_name: string
          review_note: string
          reviewed_at: string | null
          reviewed_by: string | null
          section: string
          status: Database["public"]["Enums"]["content_status"]
          table_name: string
          updated_at: string
        }
        Insert: {
          after_data?: Json
          before_data?: Json
          changed_fields?: string[]
          created_at?: string
          id?: string
          operation?: string
          record_id?: string | null
          record_label?: string
          requested_by?: string | null
          requester_name?: string
          resort_id: string
          resort_name?: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          section?: string
          status?: Database["public"]["Enums"]["content_status"]
          table_name: string
          updated_at?: string
        }
        Update: {
          after_data?: Json
          before_data?: Json
          changed_fields?: string[]
          created_at?: string
          id?: string
          operation?: string
          record_id?: string | null
          record_label?: string
          requested_by?: string | null
          requester_name?: string
          resort_id?: string
          resort_name?: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          section?: string
          status?: Database["public"]["Enums"]["content_status"]
          table_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_change_requests_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_cities: {
        Row: {
          city: string
          created_at: string
          distance_km: string
          id: string
          resort_id: string
          sort_order: number
          transport: string
          travel_time: string
        }
        Insert: {
          city?: string
          created_at?: string
          distance_km?: string
          id?: string
          resort_id: string
          sort_order?: number
          transport?: string
          travel_time?: string
        }
        Update: {
          city?: string
          created_at?: string
          distance_km?: string
          id?: string
          resort_id?: string
          sort_order?: number
          transport?: string
          travel_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_cities_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_compset: {
        Row: {
          created_at: string
          distance: string
          id: string
          name: string
          resort_id: string
          sort_order: number
          usp: string
          we_win_on: string
        }
        Insert: {
          created_at?: string
          distance?: string
          id?: string
          name?: string
          resort_id: string
          sort_order?: number
          usp?: string
          we_win_on?: string
        }
        Update: {
          created_at?: string
          distance?: string
          id?: string
          name?: string
          resort_id?: string
          sort_order?: number
          usp?: string
          we_win_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_compset_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_contacts: {
        Row: {
          created_at: string
          designation: string
          email: string
          id: string
          is_spoc: boolean
          mobile: string
          name: string
          resort_id: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          designation?: string
          email?: string
          id?: string
          is_spoc?: boolean
          mobile?: string
          name?: string
          resort_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          designation?: string
          email?: string
          id?: string
          is_spoc?: boolean
          mobile?: string
          name?: string
          resort_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "resort_contacts_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_content: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          images: Json
          resort_id: string
          review_note: string
          reviewed_at: string | null
          reviewed_by: string | null
          section: string
          sort_order: number
          status: Database["public"]["Enums"]["content_status"]
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          images?: Json
          resort_id: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          section?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          images?: Json
          resort_id?: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          section?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resort_content_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_dining: {
        Row: {
          avg_spend: number
          buffet_price: string
          covers: number
          created_at: string
          cuisine: string
          entertainment: string
          id: string
          location: string
          name: string
          outlet_type: string
          remarks: string
          resort_id: string
          service_style: string
          sort_order: number
          timing: string
          usp: string
        }
        Insert: {
          avg_spend?: number
          buffet_price?: string
          covers?: number
          created_at?: string
          cuisine?: string
          entertainment?: string
          id?: string
          location?: string
          name?: string
          outlet_type?: string
          remarks?: string
          resort_id: string
          service_style?: string
          sort_order?: number
          timing?: string
          usp?: string
        }
        Update: {
          avg_spend?: number
          buffet_price?: string
          covers?: number
          created_at?: string
          cuisine?: string
          entertainment?: string
          id?: string
          location?: string
          name?: string
          outlet_type?: string
          remarks?: string
          resort_id?: string
          service_style?: string
          sort_order?: number
          timing?: string
          usp?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_dining_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          question: string
          resort_id: string
          sort_order: number
        }
        Insert: {
          answer?: string
          created_at?: string
          id?: string
          question?: string
          resort_id: string
          sort_order?: number
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          question?: string
          resort_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "resort_faqs_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_gallery: {
        Row: {
          caption: string
          category: string
          created_at: string
          id: string
          image_path: string
          resort_id: string
          sort_order: number
        }
        Insert: {
          caption?: string
          category?: string
          created_at?: string
          id?: string
          image_path?: string
          resort_id: string
          sort_order?: number
        }
        Update: {
          caption?: string
          category?: string
          created_at?: string
          id?: string
          image_path?: string
          resort_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "resort_gallery_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_managers: {
        Row: {
          created_at: string
          id: string
          resort_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          resort_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          resort_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_managers_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_places: {
        Row: {
          cost_pp: string
          created_at: string
          description: string
          distance_km: string
          duration: string
          id: string
          name: string
          remarks: string
          resort_id: string
          sort_order: number
        }
        Insert: {
          cost_pp?: string
          created_at?: string
          description?: string
          distance_km?: string
          duration?: string
          id?: string
          name?: string
          remarks?: string
          resort_id: string
          sort_order?: number
        }
        Update: {
          cost_pp?: string
          created_at?: string
          description?: string
          distance_km?: string
          duration?: string
          id?: string
          name?: string
          remarks?: string
          resort_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "resort_places_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_profile: {
        Row: {
          approach_note: string
          check_in: string
          check_out: string
          destination_brief: string
          destination_video_url: string
          doctor_response: string
          dos_donts: string[]
          driver_accommodation: string
          fact_sheet_url: string
          handicap_friendly: string
          has_pool: boolean
          has_spa: boolean
          hospital_distance: string
          how_to_reach: string
          parking: string
          pet_policy: string
          resort_brief: string
          resort_id: string
          resort_video_url: string
          senior_friendly: string
          smoking_policy: string
          star_category: string
          total_area: string
          total_rooms: number
          updated_at: string
          usp_points: string[]
          weddings: string
          wifi: string
        }
        Insert: {
          approach_note?: string
          check_in?: string
          check_out?: string
          destination_brief?: string
          destination_video_url?: string
          doctor_response?: string
          dos_donts?: string[]
          driver_accommodation?: string
          fact_sheet_url?: string
          handicap_friendly?: string
          has_pool?: boolean
          has_spa?: boolean
          hospital_distance?: string
          how_to_reach?: string
          parking?: string
          pet_policy?: string
          resort_brief?: string
          resort_id: string
          resort_video_url?: string
          senior_friendly?: string
          smoking_policy?: string
          star_category?: string
          total_area?: string
          total_rooms?: number
          updated_at?: string
          usp_points?: string[]
          weddings?: string
          wifi?: string
        }
        Update: {
          approach_note?: string
          check_in?: string
          check_out?: string
          destination_brief?: string
          destination_video_url?: string
          doctor_response?: string
          dos_donts?: string[]
          driver_accommodation?: string
          fact_sheet_url?: string
          handicap_friendly?: string
          has_pool?: boolean
          has_spa?: boolean
          hospital_distance?: string
          how_to_reach?: string
          parking?: string
          pet_policy?: string
          resort_brief?: string
          resort_id?: string
          resort_video_url?: string
          senior_friendly?: string
          smoking_policy?: string
          star_category?: string
          total_area?: string
          total_rooms?: number
          updated_at?: string
          usp_points?: string[]
          weddings?: string
          wifi?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_profile_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: true
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_reviews: {
        Row: {
          comment: string
          created_at: string
          created_by: string | null
          guest_name: string
          id: string
          images: Json
          rating: number
          resort_id: string
          response: string
          review_note: string
          reviewed_at: string | null
          reviewed_by: string | null
          sort_order: number
          source: string
          status: Database["public"]["Enums"]["content_status"]
          stay_period: string
          title: string
          updated_at: string
        }
        Insert: {
          comment?: string
          created_at?: string
          created_by?: string | null
          guest_name?: string
          id?: string
          images?: Json
          rating?: number
          resort_id: string
          response?: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          source?: string
          status?: Database["public"]["Enums"]["content_status"]
          stay_period?: string
          title?: string
          updated_at?: string
        }
        Update: {
          comment?: string
          created_at?: string
          created_by?: string | null
          guest_name?: string
          id?: string
          images?: Json
          rating?: number
          resort_id?: string
          response?: string
          review_note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          source?: string
          status?: Database["public"]["Enums"]["content_status"]
          stay_period?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_reviews_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_rooms: {
        Row: {
          amenities: string
          balcony: boolean
          bedroom_size_sqft: number
          created_at: string
          description: string
          id: string
          inventory: number
          king_beds: number
          max_occupancy: string
          name: string
          queen_beds: number
          resort_id: string
          sort_order: number
          total_size_sqft: number
          twin_beds: number
          view: string
        }
        Insert: {
          amenities?: string
          balcony?: boolean
          bedroom_size_sqft?: number
          created_at?: string
          description?: string
          id?: string
          inventory?: number
          king_beds?: number
          max_occupancy?: string
          name?: string
          queen_beds?: number
          resort_id: string
          sort_order?: number
          total_size_sqft?: number
          twin_beds?: number
          view?: string
        }
        Update: {
          amenities?: string
          balcony?: boolean
          bedroom_size_sqft?: number
          created_at?: string
          description?: string
          id?: string
          inventory?: number
          king_beds?: number
          max_occupancy?: string
          name?: string
          queen_beds?: number
          resort_id?: string
          sort_order?: number
          total_size_sqft?: number
          twin_beds?: number
          view?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_rooms_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resort_seasonality: {
        Row: {
          created_at: string
          highlight: string
          id: string
          max_temp: number
          min_temp: number
          month: string
          month_no: number
          resort_id: string
          season_type: string
          snowfall: boolean
          wear: string
        }
        Insert: {
          created_at?: string
          highlight?: string
          id?: string
          max_temp?: number
          min_temp?: number
          month?: string
          month_no?: number
          resort_id: string
          season_type?: string
          snowfall?: boolean
          wear?: string
        }
        Update: {
          created_at?: string
          highlight?: string
          id?: string
          max_temp?: number
          min_temp?: number
          month?: string
          month_no?: number
          resort_id?: string
          season_type?: string
          snowfall?: boolean
          wear?: string
        }
        Relationships: [
          {
            foreignKeyName: "resort_seasonality_resort_id_fkey"
            columns: ["resort_id"]
            isOneToOne: false
            referencedRelation: "resorts"
            referencedColumns: ["id"]
          },
        ]
      }
      resorts: {
        Row: {
          address: string
          city: string
          contact: string
          created_at: string
          created_by: string | null
          hero_image_url: string | null
          id: string
          is_active: boolean
          is_published: boolean
          name: string
          slug: string
          state: string
          summary: string
          tags: string[]
          updated_at: string
          updated_by: string | null
          zone: string
        }
        Insert: {
          address?: string
          city?: string
          contact?: string
          created_at?: string
          created_by?: string | null
          hero_image_url?: string | null
          id?: string
          is_active?: boolean
          is_published?: boolean
          name: string
          slug: string
          state?: string
          summary?: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
          zone?: string
        }
        Update: {
          address?: string
          city?: string
          contact?: string
          created_at?: string
          created_by?: string | null
          hero_image_url?: string | null
          id?: string
          is_active?: boolean
          is_published?: boolean
          name?: string
          slug?: string
          state?: string
          summary?: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
          zone?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      manages_resort: {
        Args: { _resort_id: string; _user_id: string }
        Returns: boolean
      }
      review_change_request: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "manager" | "marketing"
      content_status: "draft" | "pending" | "approved" | "rejected"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "manager", "marketing"],
      content_status: ["draft", "pending", "approved", "rejected"],
    },
  },
} as const
