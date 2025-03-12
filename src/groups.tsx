import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

function Groups() {
  const navigate = useNavigate();

  const [groupName, setGroupName] = useState('');
  const [createdCode, setCreatedCode] = useState('');

  const [joinCode, setJoinCode] = useState('');

  interface Group {
    id: string;
    name: string;
  }
  const [myGroups, setMyGroups] = useState<Group[]>([]);

  const fetchMyGroups = useCallback(async () => {
    // TODO: supabase
    const data = [{ id: '123', name: 'Test Group' }];
    setMyGroups(data);
  }, []);

  useEffect(() => {
    fetchMyGroups();
  }, [fetchMyGroups]);

  const handleCreateGroup = async () => {
    // TODO: groupname in supabase
    console.log('Create group:', groupName);

    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setCreatedCode(code);

    setGroupName('');
  };

  const handleJoinGroup = async () => {
    console.log('Join group with code:', joinCode);

    setJoinCode('');
  };

  return (
    <div className="container mx-auto py-8 px-45">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">GROUPS</h1>

        {/* Create/Join Group */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Create Group */}
          <div className="p-4 border rounded">
            <h2 className="text-xl font-semibold mb-4">Create a Group</h2>

            <div className="mb-4">
              <label className="block mb-1 font-medium">Group Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Enter group name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
            </div>

            <button
              onClick={handleCreateGroup}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md"
            >
              Create Group
            </button>

            {createdCode && (
              <div className="mt-4 p-4 border rounded bg-green-50 text-green-800">
                <p className="font-semibold">
                  Share this code with your friends to join group:
                </p>
                <p className="text-lg mt-1">{createdCode}</p>
              </div>
            )}
          </div>

          {/* Join Group */}
          <div className="p-4 border rounded">
            <h2 className="text-xl font-semibold mb-4">Join a Group</h2>
            <label className="block mb-1 font-medium">Group Code</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4"
              placeholder="Enter group code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
            />
            <button
              onClick={handleJoinGroup}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
            >
              Join Group
            </button>
          </div>
        </div>

        {/* My groups */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">My groups:</h2>
          {myGroups.length === 0 ? (
            <p className="text-gray-600">You are not in any groups yet.</p>
          ) : (
            <ul className="list-disc ml-5">
              {myGroups.map((group) => (
                <li key={group.id} className="mb-2">
                  {/* Klikk for å gå til sharedNotes.tsx */}
                  <button
                    onClick={() => navigate(`/sharedNotes/${group.id}`)}
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    {group.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={() => navigate('/profile')}
            className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-md"
          >
            Back to Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Groups;
