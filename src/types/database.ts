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
      users: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          blood_type: string
          address: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          email: string
          phone: string
          blood_type: string
          address: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string
          blood_type?: string
          address?: string
          created_at?: string
          updated_at?: string
        }
      }
      blood_donors: {
        Row: {
          id: string
          user_id: string
          last_donation_date: string | null
          health_status: string
          availability_status: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          last_donation_date?: string | null
          health_status: string
          availability_status?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          last_donation_date?: string | null
          health_status?: string
          availability_status?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      blood_requirements: {
        Row: {
          id: string
          patient_name: string
          blood_type: string
          quantity: number
          hospital_name: string
          urgency_level: 'urgent' | 'normal'
          contact_person: string
          contact_number: string
          description: string
          status: 'pending' | 'fulfilled'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          patient_name: string
          blood_type: string
          quantity: number
          hospital_name: string
          urgency_level: 'urgent' | 'normal'
          contact_person: string
          contact_number: string
          description: string
          status?: 'pending' | 'fulfilled'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          patient_name?: string
          blood_type?: string
          quantity?: number
          hospital_name?: string
          urgency_level?: 'urgent' | 'normal'
          contact_person?: string
          contact_number?: string
          description?: string
          status?: 'pending' | 'fulfilled'
          created_at?: string
          updated_at?: string
        }
      }
      donations: {
        Row: {
          id: string
          donor_id: string
          requirement_id: string
          donation_date: string
          quantity_donated: number
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          donor_id: string
          requirement_id: string
          donation_date: string
          quantity_donated: number
          status: string
          created_at?: string
        }
        Update: {
          id?: string
          donor_id?: string
          requirement_id?: string
          donation_date?: string
          quantity_donated?: number
          status?: string
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          message: string
          type: string
          read_status: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          message: string
          type: string
          read_status?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          message?: string
          type?: string
          read_status?: boolean
          created_at?: string
        }
      }
    }
  }
}
