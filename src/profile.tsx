import { useEffect, useState } from 'react';
import supabase from './supabase';
import { Session } from '@supabase/supabase-js';
import { useNavigate } from 'react-router-dom';
import './profile.css'; // Husk å lage en CSS-fil
import Header from './components/Header';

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
