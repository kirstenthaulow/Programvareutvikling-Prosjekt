import { useState, useEffect } from 'react'
import { createClient, Session } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { useNavigate } from 'react-router-dom'
import './login.css'

const supabase = createClient("https://vjpqjszkebqlqaxhglqu.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcHFqc3prZWJxbHFheGhnbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkyNjkzNDEsImV4cCI6MjA1NDg0NTM0MX0.9i4lZyo73Tj7APp3dGDcuxdVB_gfuZT8szBrUqtgxmc")

function Login() {
  const [session, setSession] = useState<Session | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) {
        navigate('/courcesPage')
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) {
        navigate('/login')
      }
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  if (!session) {
    return (<Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />)
  } 
  /* else {
    return (
      <div className="container">
        <h1>🔐 Welcome to My Notes</h1>
        <a>Logged in successfully!</a>
      </div>
    )
  } */
}

export default Login;