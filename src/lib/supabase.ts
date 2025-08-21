import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fallback values for deployment
const fallbackUrl = 'https://your-project.supabase.co';
const fallbackKey = 'your-anon-key';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not found. Using fallback values for demo.');
}

export const supabase = createClient(
  supabaseUrl || fallbackUrl, 
  supabaseAnonKey || fallbackKey
);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          image_url?: string | null;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          name: string;
          description: string;
          price: number;
          sale_price: number | null;
          category_id: string | null;
          material: string;
          stock_quantity: number;
          images: string[];
          is_featured: boolean;
          is_active: boolean;
          weight: number | null;
          dimensions: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          price: number;
          sale_price?: number | null;
          category_id?: string | null;
          material: string;
          stock_quantity?: number;
          images?: string[];
          is_featured?: boolean;
          is_active?: boolean;
          weight?: number | null;
          dimensions?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          price?: number;
          sale_price?: number | null;
          category_id?: string | null;
          material?: string;
          stock_quantity?: number;
          images?: string[];
          is_featured?: boolean;
          is_active?: boolean;
          weight?: number | null;
          dimensions?: string | null;
          created_at?: string;
        };
      };
      cart_items: {
        Row: {
          id: string;
          user_id: string | null;
          product_id: string | null;
          quantity: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          product_id?: string | null;
          quantity?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          product_id?: string | null;
          quantity?: number;
          created_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          total_amount: number;
          status: string;
          shipping_address: any;
          payment_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          total_amount: number;
          status?: string;
          shipping_address: any;
          payment_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          total_amount?: number;
          status?: string;
          shipping_address?: any;
          payment_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
};