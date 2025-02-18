import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getUser, getFile } from './supabase';
import { User } from '@supabase/supabase-js';
import { Camelize, FileObjectV2 } from '@supabase/storage-js';

function EditNote() {
  const { course: courseName } = useParams<{ course: string }>();
  const { file: fileName } = useParams<{ file: string }>();
  const [user, setUser] = useState<User>();
  const [file, setFileData] = useState<Camelize<FileObjectV2> | null>(null);

  useEffect(() => {
    async function fetchUser() {
      const userData = await getUser();
      if (userData) {
        setUser(userData.user);
      }
    }

    async function fetchFile() {
      if (!courseName || !fileName) return;
      const fileData = await getFile(courseName, fileName);
      if (fileData) {
        setFileData(fileData);
      } 
    }

    fetchUser();
    fetchFile();
  }, [courseName, fileName]);
  
  console.log(file);
  return (
    <div>
      <h1>Edit Note</h1>
      <p>Course: {courseName}</p>
      <p>File: {fileName}</p>
      {user && <p>User: {user.email}</p>}
      {file && <p>File Data: {JSON.stringify(file)}</p>}
      <button>Delete user</button>
    </div>
  );
}

export default EditNote;