import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import supabase from './utils/supabase';
import { SidebarContext } from '@/components/ui/sidebar';

function UploadFileGroups() {
  const { groupId } = useParams<{ groupId: string }>();
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('No file chosen');
  const navigate = useNavigate();

  const sidebarContext = React.useContext(SidebarContext);
  const open = sidebarContext ? sidebarContext.open : false;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
      setFileName(event.target.files[0].name);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || !groupId) {
      console.log('No file selected or no groupId provided');
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .upload(`${groupId}/${file.name}`, file);

      if (error) {
        console.error('Upload failed:', error.message);
      } else {
        console.log('Upload success:', data);

        navigate(`/sharedNotes/${groupId}`);
      }
    } catch (error) {
      console.error('Unexpected error:', error);
    }
  };

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        open ? 'ml-64' : 'ml-16'
      } px-8 py-12`}
    >
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Upload your note here!</h1>
        <p className="text-lg text-gray-700">
          Choose a file and upload it to group <strong>{groupId}</strong>.
        </p>
      </div>

      <div className="max-w-lg mx-auto bg-white p-8 rounded shadow">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center space-x-4">
            <label
              htmlFor="file-upload"
              className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded cursor-pointer"
            >
              Choose File
            </label>
            <span className="text-gray-700">{fileName}</span>
            <input
              id="file-upload"
              type="file"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded w-full"
          >
            Upload File
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadFileGroups;
