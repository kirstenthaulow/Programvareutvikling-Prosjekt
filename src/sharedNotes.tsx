import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { FileObjectWithFavorite } from './types/global';
import NotesCard from '@/components/NotesCard';
import Header from '@/components/Header';

interface GroupData {
  id: string;
  name: string;
  code: string; // the random code
}

// for demo
const groupData: GroupData[] = [
  {
    id: '123',
    name: 'Test Group',
    code: 'ABC123',
  },
  {
    id: '456',
    name: 'Awesome Group',
    code: 'XYZ789',
  },
];

function SharedNotes() {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();

  const [groupCode, setGroupCode] = useState<string>('');
  const [groupName, setGroupName] = useState<string>('');

  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);

  const fetchData = useCallback(async (groupId: string) => {
    try {
      const foundGroup = groupData.find((g) => g.id === groupId);
      if (foundGroup) {
        setGroupName(foundGroup.name);
        setGroupCode(foundGroup.code);
      } else {
        console.error('Group not found in dummy data');
      }

      const filesData: FileObjectWithFavorite[] = [
        {
          id: 'file1',
          name: 'GroupNote1.pdf',
          isFavorited: false,
          course_id: 'course1',
          bucket_id: 'bucket1',
          owner: 'owner1',
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          size: 12345,
          type: 'pdf',
        },
        {
          id: 'file2',
          name: 'GroupNote2.docx',
          isFavorited: false,
          course_id: 'course2',
          bucket_id: 'bucket2',
          owner: 'owner2',
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          size: 67890,
          type: 'docx',
        },
      ];

      setFiles(filesData);
    } catch (error) {
      console.error('Error fetching group files:', error);
    }
  }, []);

  useEffect(() => {
    if (groupId) {
      fetchData(groupId);
    }
  }, [groupId, fetchData]);

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-4xl font-bold mb-3">{groupName || groupId}</h1>

        {groupCode && (
          <p className="text-lg text-gray-600 mb-6">
            Group code: <span className="font-mono">{groupCode}</span>
          </p>
        )}

        <div className="flex mb-6">
          <button
            className="px-5 py-2.5 bg-green-600 text-white border-none rounded-lg text-lg font-sans cursor-pointer transition-colors duration-300 ease-in-out hover:bg-green-700"
            onClick={() => navigate(`/uploadFileGroups/${groupId}`)}
          >
            Upload File
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((file, index) => (
            <NotesCard
              key={index}
              file={file}
              onToggle={(isFavorited) => {
                setFiles((prevFiles) =>
                  prevFiles.map((f) =>
                    f.id === file.id ? { ...f, isFavorited } : f
                  )
                );
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default SharedNotes;
