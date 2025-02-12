import { createClient } from '@supabase/supabase-js'

const supabase = createClient("https://vjpqjszkebqlqaxhglqu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcHFqc3prZWJxbHFheGhnbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkyNjkzNDEsImV4cCI6MjA1NDg0NTM0MX0.9i4lZyo73Tj7APp3dGDcuxdVB_gfuZT8szBrUqtgxmc")

export default supabase