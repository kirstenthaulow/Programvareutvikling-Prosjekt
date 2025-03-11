import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import Header from './components/Header';
import supabase from './utils/supabase';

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
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="bg-white rounded shadow p-15">
          <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
            <span role="img" aria-label="profile">
              👤
            </span>
            <span>Profile</span>
          </h1>
          <p className="mb-4 text-base">Email: {session.user.email}</p>

          <h2 className="mb-2 text-lg font-semibold">Shared notes</h2>
          <p className="text-sm text-gray-600 mb-6">
            Your shared notes will be shown here
          </p>

          <div className="flex justify-end">
            <button
              onClick={async () => {
                await supabase.auth.signOut();
                navigate('/login');
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
