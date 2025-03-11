import { useParams, useNavigate } from 'react-router-dom';
import { useState, ChangeEvent, FormEvent } from 'react';
import { deleteFile } from './utils/supabase';
import supabase from './utils/supabase';
import Header from './components/Header';
import './editNote.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
      <div className="mx-auto max-w-screen-md p-4">
        <h1 className="text-2xl font-bold mb-4">Edit Note</h1>

        <p className="mb-2">
          <strong>Course:</strong> {courseName}
        </p>
        <p className="mb-4">
          <strong>File:</strong> {fileName}
        </p>

        {/* Knapper for å åpne og slette fil */}
        <div className="flex gap-2 mb-6">
          <Button
            onClick={() => {
              const { data } = supabase.storage
                .from('Notater')
                .getPublicUrl(`${courseName}/${fileName}`);
              if (data?.publicUrl) {
                window.open(data.publicUrl, '_blank');
              }
            }}
          >
            Open File
          </Button>
          <Button
            variant="destructive"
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
          </Button>
        </div>

        {/* Skjema for å erstatte filen */}
        <div className="mb-2 font-medium">Replace file:</div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fileUpload" className="block text-sm font-medium">
              Select file
            </Label>
            <Input
              id="fileUpload"
              type="file"
              onChange={handleFileChange}
              className="mt-1"
            />
          </div>
          <Button type="submit">Upload File</Button>
        </form>
      </div>
    </>
  );
}

export default EditNote;
