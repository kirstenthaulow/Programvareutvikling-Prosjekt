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
    <div>
      <h1
        className="text-4xl mb-6 text-center mt-8"
        style={{
          marginRight: open ? '8rem' : '0', // Same as CoursesPage!
        }}
      >
        Upload your note here!
      </h1>

      <div className="flex justify-center p-3.5">
        {' '}
        {/* Same pattern as CoursesPage */}
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
                Choose File
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <span className="text-gray-700">{fileName}</span>
            </div>
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full"
            >
              Upload File
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FileUpload;
