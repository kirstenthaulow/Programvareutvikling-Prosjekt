import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Session } from '@supabase/supabase-js';
import supabase from './utils/supabase';
import { toast } from "react-toastify";

function Profile() {
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleDeleteAccount = async () => {
    setLoading(true);

    const { data: user, error } = await supabase.auth.getUser();

    if (error || !user?.user) {
      toast.error("Error fetching user data.");
      setLoading(false);
      return;
    }

    const response = await fetch("YOUR_EDGE_FUNCTION_URL", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId: user.user.id }),
    });

    const result = await response.json();

    if (response.ok) {
      toast.success("Account deleted successfully.");
      await supabase.auth.signOut();
      window.location.href = "/"; // Redirect to homepage after deletion
    } else {
      toast.error(`Error: ${result.error}`);
    }

    setLoading(false);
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
    <div className="container mx-auto py-8 px-90">
      {/* Større max-width og mer padding for større "ramme" */}
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <span role="img" aria-label="profile">
            👤
          </span>
          <span>Profile</span>
        </h1>

        <div className="mb-8">
          <div className="p-4 bg-gray-50 rounded-lg mb-4">
            <p className="text-lg">
              <strong>Email:</strong> {session.user.email}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-lg">
              <strong>Account ID:</strong> {session.user.id.substring(0, 8)}...
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Shared notes</h2>
          <div className="p-6 border border-gray-200 rounded-lg bg-gray-50 text-center">
            <p className="text-gray-600">
              Your shared notes will be shown here
            </p>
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
