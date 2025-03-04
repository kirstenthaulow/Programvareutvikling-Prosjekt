import { createClient } from '@supabase/supabase-js';
import { FileObject } from '@supabase/storage-js';
import { Favorite } from '../types/global';

const supabase = createClient(
  'https://vjpqjszkebqlqaxhglqu.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcHFqc3prZWJxbHFheGhnbHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkyNjkzNDEsImV4cCI6MjA1NDg0NTM0MX0.9i4lZyo73Tj7APp3dGDcuxdVB_gfuZT8szBrUqtgxmc'
);

async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.error('Error fetching user:', error);
  } else {
    return data;
  }
}

async function getFiles(course_id: string) {
  const { data, error } = await supabase.storage
    .from('Notater')
    .list(course_id);
  if (error) {
    console.error('Error fetching files:', error);
    return [];
  }
  return data.map((file: FileObject) => ({
    ...file,
    course_id,
  }));
}

async function getFileByPath(course_id: string, file: string) {
  const { data, error } = await supabase.storage
    .from('Notater')
    .info(`${course_id}/${file}`);
  if (error) {
    console.error('Error downloading file:', error);
  } else {
    return data;
  }
}

async function getFileByID(course_id: string, product_id: string) {
  const { data, error } = await supabase.storage
    .from('Notater')
    .list(course_id);

  if (error) {
    throw new Error(`Error fetching file: ${error.message}`);
  }

  return data.find((file) => file.id === product_id);
}

async function deleteFile(course: string, file: string) {
  const { data, error } = await supabase.storage
    .from('Notater')
    .remove([`${course}/${file}`]);
  if (error) {
    console.error('Error deleting file:', error);
  } else {
    console.log(data);
  }
}

// Get rows in the favorites table for the current user
async function _getFavorited() {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;

    if (!userId) {
      console.error('User not authenticated');
      return [];
    }

    const { data, error } = await supabase
      .from('Favorites')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      throw new Error(`Error fetching favorites: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Get the favorited files for the current user and a course
async function getFavorited() {
  const favorited = await _getFavorited();
  const files = await Promise.all(
    favorited.map(async (favorite: Favorite) => {
      const fileInfo = await getFileByID(
        favorite.course_id,
        favorite.product_id
      );
      return {
        ...favorite,
        ...fileInfo,
      };
    })
  );
  return files;
}

export default supabase;
export {
  getUser,
  getFiles,
  getFileByPath,
  getFileByID,
  deleteFile,
  getFavorited,
};
