import { createClient } from '@supabase/supabase-js'

const supabase = createClient("https://vjpqjszkebqlqaxhglqu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcHFqc3prZWJxbHFheGhnbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkyNjkzNDEsImV4cCI6MjA1NDg0NTM0MX0.9i4lZyo73Tj7APp3dGDcuxdVB_gfuZT8szBrUqtgxmc")

async function getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error('Error fetching user:', error);
    } else {
      return data;
    }
}

async function getFile(course: string, file: string) {
    const { data, error } = await supabase.storage
        .from('Notater')
        .info(`${course}/${file}`);
    if (error) {
        console.error('Error downloading file:', error);
    } else {
        return data;
    }
}

async function deleteFile(course: string, file: string) {
    const { data, error } = await supabase.storage
        .from('Notater')
        .remove([`${course}/${file}`]);
    if (error) {
        console.error('Error deleting file:', error);
    } else {
        console.log(data);
    }
}

export default supabase
export { getUser, getFile, deleteFile }