import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://lfutiwrszejljsizdkcp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmdXRpd3JzemVqbGpzaXpka2NwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkzMDY0MDgsImV4cCI6MjA2NDg4MjQwOH0.sUqlyLXk-kUneh_Ysq9qbBApH07G9eDY7E3sSFpXj2A';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };