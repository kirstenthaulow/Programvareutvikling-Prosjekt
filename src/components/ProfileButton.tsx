import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../utils/supabase'; // Tilpass stien etter din prosjektstruktur
import { Session } from '@supabase/supabase-js';
import './ProfileButton.css'; // Sørg for å ha en CSS-fil

function ProfileButton() {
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

  if (!session) return null; // Skjuler knappen hvis brukeren ikke er innlogget

  return (
    <button className="profile-button" onClick={() => navigate('/profile')}>
      👤 Profile
    </button>
  );
}

export default ProfileButton;
