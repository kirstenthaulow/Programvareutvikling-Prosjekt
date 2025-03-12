import { useState, ChangeEvent, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import supabase from './utils/supabase';
import { SidebarContext } from '@/components/ui/sidebar';
import React from 'react';

function FileUpload() {
  const { course } = useParams<{ course: string }>();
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
    if (!file) {
      console.log('No file selected');
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .upload(`${course}/${file.name}`, file);

      if (error) {
        console.error('Upload failed:', error.message);
      } else {
        console.log('Upload success:', data);
        navigate(`/${course}`);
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
          Choose a file and upload it to {course} folder.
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

export default FileUpload;
