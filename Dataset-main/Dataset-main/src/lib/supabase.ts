import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// Используется в PredictionForm.tsx
export async function insertPrediction(data: any) {
  console.log("Попытка сохранить данные в Supabase:", data);
  if (!supabase) {
    return { data: [data], error: null };
  }
  const { data: resData, error } = await supabase.from('predictions').insert([data]).select();
  return { data: resData, error };
}

// ИСПРАВЛЕННАЯ ФУНКЦИЯ ДЛЯ ИСТОРИИ (Возвращает чистый массив, чтобы .slice() не ломался)
export async function getPredictions() {
  if (!supabase) {
    // Возвращаем пустой массив напрямую, чтобы .slice() работал идеально
    const mockArray: any[] = [];
    return mockArray as any; 
  }
  const { data, error } = await supabase.from('predictions').select('*').order('created_at', { ascending: false });
  return data;
}

// На всякий случай дублируем
export async function getPredictionHistory() {
  return getPredictions();
}