import { useParams, useNavigate } from 'react-router-dom';
import {
  useState,
  ChangeEvent,
  FormEvent,
  useEffect,
  useCallback,
} from 'react';
import { deleteFile, getFileByPath } from './utils/supabase';
import supabase from './utils/supabase';
import Header from './components/Header';
import Comments from './components/Comments';

function EditNote() {
  const { course: courseName, file: fileName } = useParams<{
    course: string;
    file: string;
  }>();
  const navigate = useNavigate();
  const [fileID, setFileID] = useState<string | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setNewFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newFile || !courseName || !fileName) {
      console.log('No file selected');
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .upload(`${courseName}/${newFile.name}`, newFile);

      if (error) {
        console.error('Upload failed:', error.message);
      } else {
        await deleteFile(courseName, fileName);
        navigate(`/${courseName}`);
        console.log('Upload success:', data);
      }
    } catch (error) {
      console.error('Unexpected error:', error);
    }
  };

  const fetchFileID = useCallback(async () => {
    if (courseName && fileName) {
      const file = await getFileByPath(courseName, fileName);
      if (file) {
        setFileID(file?.id);
      }
    }
  }, [courseName, fileName]);

  useEffect(() => {
    fetchFileID();
  }, [courseName, fileName, fetchFileID]);

  return (
    <>
      <Header />
      <div className="container mx-auto px-90 py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-6xl font-bold mb-10 text-center">EDIT NOTE</h1>

          <p className="text-4xl mb-8 text-center">
            <strong>Course:</strong> {courseName}
          </p>
          <p className="text-3xl mb-8 text-center">
            <strong>File:</strong> {fileName}
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-3 mb-6">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full md:w-auto"
              onClick={() => {
                const { data } = supabase.storage
                  .from('Notater')
                  .getPublicUrl(`${courseName}/${fileName}`);
                if (data) {
                  window.open(data.publicUrl, '_blank');
                }
              }}
            >
              Open File
            </button>

            <button
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 w-full md:w-auto"
              onClick={async () => {
                if (courseName && fileName) {
                  await deleteFile(courseName, fileName);
                  console.log(`Deleted '${fileName}' from '${courseName}'`);
                } else {
                  console.error('No course or file name provided');
                }
                navigate(`/${courseName}`);
              }}
            >
              Delete File
            </button>
          </div>

          <div className="mb-8">
            <p className="mb-2 font-medium text-center">Replace file:</p>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex items-center gap-4">
                <label className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
                  Velg fil
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <span className="text-gray-600 text-sm">
                  {newFile ? newFile.name : 'Ingen fil valgt'}
                </span>
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Upload File
              </button>
            </form>
          </div>

          {fileID && <Comments fileID={fileID} />}
        </div>
      </div>
    </>
  );
}

export default EditNote;
