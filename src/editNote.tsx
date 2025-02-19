import { useParams, useNavigate } from 'react-router-dom';
import { useState, ChangeEvent, FormEvent } from 'react';
import { deleteFile } from './supabase';
import supabase from './supabase';

function EditNote() {
  const { course: courseName } = useParams<{ course: string }>();
  const { file: fileName } = useParams<{ file: string }>();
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
      console.log("No file selected");
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from("Notater")
        .upload(`${courseName}/${file.name}`, file);

      if (error) {
        console.error("Upload failed:", error.message);
      } else {
        await deleteFile(courseName, fileName);
        navigate(`/${courseName}`);
        console.log("Upload success:", data);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <div>
      <h1>Edit Note</h1>
      <p>Course: {courseName}</p>
      <p>File: {fileName}</p>
      <button onClick={() => {
        const { data } = supabase.storage.from('Notater').getPublicUrl(`${courseName}/${fileName}`);
        if (data) {
          window.open(data.publicUrl, '_blank');
        }
      }} >Open File</button>
      <button
        onClick={async () => {
          if (courseName && fileName) {
            await deleteFile(courseName, fileName);
            console.log(`Deleted '${fileName}' from '${courseName}'`);
          } else {
            console.error("No course or file name provided");
          }
          navigate(`/${courseName}`);
        }}
      >
        Delete File
      </button>

      <div>
        <form onSubmit={handleSubmit}>
          <input type="file" onChange={handleFileChange} />
          <input type="submit" value="Upload File" />
        </form>
      </div>
    </div>
  );
}

export default EditNote;