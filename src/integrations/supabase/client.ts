import { createClient } from '@supabase/supabase-js'

// Supabase is not connected in this sandbox environment.
// The client is initialized with dummy credentials to satisfy imports,
// but all application logic falls back to localStorage/mock data.
const supabaseUrl = 'https://placeholder.supabase.co'
const supabaseAnonKey = 'placeholder_key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
