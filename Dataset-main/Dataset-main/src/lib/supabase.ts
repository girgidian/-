import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getHouses() {
  const { data, error } = await supabase
    .from('houses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPredictions() {
  const { data, error } = await supabase
    .from('predictions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) throw error;
  return data;
}

export async function insertPrediction(
  input: {
    area_sqft: number;
    bedrooms: number;
    bathrooms: number;
    year_built: number;
    location_grade: number;
    predicted_price: number;
    actual_price?: number;
  }
) {
  const { data, error } = await supabase
    .from('predictions')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data;
}
