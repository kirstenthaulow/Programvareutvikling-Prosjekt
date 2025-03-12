import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import supabase from './utils/supabase';
import { toast } from 'react-toastify';

function Profile() {
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  const handleDeleteAccount = async () => {
    if (!session) return;
    await supabase.rpc('delete_user');
    await supabase.auth.signOut();
    navigate('/login');
    toast.info('Account deleted');
  };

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
    <div className="container mx-auto py-12 px-4 px-60">
      {/* Økt bredde: max-w-5xl, og litt mer padding (p-10) */}
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-md p-10">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <span role="img" aria-label="profile">
            👤
          </span>
          <span>Profile</span>
        </h1>

        <div className="space-y-6">
          <div>
            <div className="p-4 bg-gray-50 rounded-lg mb-4">
              <p className="text-lg">
                <strong>Email:</strong> {session.user.email}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-lg break-all">
                <strong>Account ID:</strong> {session.user.id}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Shared notes</h2>
            <div className="p-6 border border-gray-200 rounded-lg bg-gray-50 text-center mb-6">
              <p className="text-gray-600">
                Your shared notes will be shown here
              </p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => navigate('/groups')} // Naviger til groups.tsx
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors"
              >
                Create or Join Groups
              </button>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              onClick={() => {
                console.log('Delete Account clicked');
              }}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md transition-colors"
            >
              Delete Account
            </button>

            <button
              onClick={async () => {
                await supabase.auth.signOut();
                navigate('/login');
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={handleDeleteAccount}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md transition-colors"
          >
            Delete Account
          </button>

          <button
            onClick={async () => {
              await supabase.auth.signOut();
              navigate('/login');
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
