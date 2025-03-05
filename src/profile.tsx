import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import Header from './components/Header';
import supabase from './utils/supabase';
import './profile.css';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

function Profile() {
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!session) {
    navigate('/login');
    return null;
  }

  return (
    <>
      <Header />
      <div className="profile-container">
        <h1>👤 Profile</h1>
        <p>Email: {session.user.email}</p>
        <div>
          <h2> Shared notes </h2>
          <div id="containerNotesAccount">
            {' '}
            Your shared notes will be shown here{' '}
          </div>
        </div>
        <button
          onClick={() => supabase.auth.signOut().then(() => navigate('/login'))}
        >
          Log Out
        </button>
      </div>
    </>
  );
}

export default Profile;
