import { createClient } from '@supabase/supabase-js';
import "./login.css";
import Searchbar from "./components/Searchbar";

const supabase = createClient("https://vjpqjszkebqlqaxhglqu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcHFqc3prZWJxbHFheGhnbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkyNjkzNDEsImV4cCI6MjA1NDg0NTM0MX0.9i4lZyo73Tj7APp3dGDcuxdVB_gfuZT8szBrUqtgxmc")


function fileUpload() {
    return (

    <>
    <Searchbar />

    <div>
        <form action="connectSupaBase()">
            <input type="file" />
            <input type="submit" />
        </form>
    </div>
    </>
    );
}

async function connectSupaBase(file) {
    const { data, error } = await supabase.storage.from('notater').upload('TDT4140/', file)
    if (error) {
    console.log("FAILURE")
  } else {
    console.log("SUCCESS")
  }

}

export default fileUpload;
