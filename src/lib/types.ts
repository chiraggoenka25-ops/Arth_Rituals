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
      products: {
        Row: {
          id: string
          name: string
          price: number
          description: string | null
          image_url: string | null
          category: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          price: number
          description?: string | null
          image_url?: string | null
          category?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          price?: number
          description?: string | null
          image_url?: string | null
          category?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          customer_name: string
          phone_number: string
          address_line1: string
          area_locality: string
          city: string
          state: string
          pincode: string
          order_note: string | null
          total_amount: number
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          phone_number: string
          address_line1: string
          area_locality: string
          city: string
          state: string
          pincode: string
          order_note?: string | null
          total_amount: number
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          customer_name?: string
          phone_number?: string
          address_line1?: string
          area_locality?: string
          city?: string
          state?: string
          pincode?: string
          order_note?: string | null
          total_amount?: number
          status?: string
          created_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          product_name: string
          quantity: number
          price_at_purchase: number
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          product_name: string
          quantity: number
          price_at_purchase: number
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          price_at_purchase?: number
        }
      }
      reviews: {
        Row: {
          id: string
          customer_name: string
          message: string
          is_approved: boolean
          created_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          message: string
          is_approved?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          customer_name?: string
          message?: string
          is_approved?: boolean
          created_at?: string
        }
      }
    }
  }
}

export type Product = Database['public']['Tables']['products']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type Review = Database['public']['Tables']['reviews']['Row']
export type OrderItem = Database['public']['Tables']['order_items']['Row']

export interface CartItem extends Product {
  quantity: number
}
