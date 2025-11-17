
import { createClient } from '@supabase/supabase-js'
export const supabaseUrl = 'https://ocxlsxwaozlamqlfujac.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jeGxzeHdhb3psYW1xbGZ1amFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2NTE5MTIsImV4cCI6MjA3NDIyNzkxMn0.3PBdEjxuut2ctz-mkMlqWWmiyiic0t0m_FB1A7YYGmY"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;