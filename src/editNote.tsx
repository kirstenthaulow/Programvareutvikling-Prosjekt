import { useParams, useNavigate } from 'react-router-dom';
import { useState, ChangeEvent, FormEvent } from 'react';
import { deleteFile } from './utils/supabase';
import supabase from './utils/supabase';
import Header from './components/Header';
import './editNote.css';
// import { SidebarProvider } from '@/components/ui/sidebar';
// import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

function EditNote() {
  const { course: courseName, file: fileName } = useParams<{
    course: string;
    file: string;
  }>();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]); // Store the selected file
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || !courseName || !fileName) {
      console.log('No file selected');
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .upload(`${courseName}/${file.name}`, file);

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

  return (
    <>
      <Header />
      <div className="editNoteContainer">
        <h1 className="editNoteHeader">Edit Note</h1>
        <p className="editNoteP">
          <strong>Course:</strong> {courseName}
        </p>
        <p className="editNoteFile">
          <strong>File:</strong> {fileName}
        </p>
        <button
          className="openFileButton"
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
          className="deleteFileButton"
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

        <p className="replace">
          {' '}
          <strong>Replace file: </strong>
        </p>
        <div className="chooseFile">
          <form onSubmit={handleSubmit}>
            <input type="file" onChange={handleFileChange} />
            <input className="submitEdit" type="submit" value="Upload File" />
          </form>
        </div>
      </div>
    </>
  );
}

export default EditNote;
