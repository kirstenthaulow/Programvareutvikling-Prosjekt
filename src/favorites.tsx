import { useEffect, useState, useCallback } from 'react';
import supabase from './supabase';
import { FileObject } from '@supabase/storage-js';
import { FileObjectWithFavorite } from './types/global';
import { toggleFavorite } from './utils/favorites';

const Favorites = () => {
  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);

  const fetchFavorited = useCallback(async () => {
    try {
      const user = await supabase.auth.getUser();
      const userId = user.data.user?.id;

      if (!userId) {
        console.error('User not authenticated');
        return [];
      }

      const { data, error } = await supabase
        .from('Favorites')
        .select('product_id')
        .eq('user_id', userId);

      if (error) {
        throw new Error(`Error fetching favorites: ${error.message}`);
      }

      return data.map(
        (favorite: { product_id: string }) => favorite.product_id
      );
    } catch (error) {
      console.error(error);
      return [];
    }
  }, []);

  const fetchFolders = useCallback(async () => {
    try {
      const { data, error } = await supabase.storage.from('Notater').list('');

      if (error) {
        throw new Error(`Error fetching folders: ${error.message}`);
      }

      return data.map((folder: { name: string }) => folder.name);
    } catch (error) {
      console.error(error);
      return [];
    }
  }, []);

  const fetchFiles = useCallback(async (course: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .list(course);

      if (error) {
        throw new Error(`Error fetching files: ${error.message}`);
      }

      return data.map((file: FileObject) => ({
        ...file,
        course,
      }));
    } catch (error) {
      console.error(error);
      return [];
    }
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [folders, favoritedFiles] = await Promise.all([
        fetchFolders(),
        fetchFavorited(),
      ]);

      const filesData = await Promise.all(
        folders.map((folder: string) => fetchFiles(folder))
      ).then((data) => data.flat());

      if (filesData && favoritedFiles) {
        setFiles(
          filesData
            .filter((file) => favoritedFiles.includes(file.id))
            .map((file) => ({
              ...file,
              isFavorited: true,
            }))
        );
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, [fetchFolders, fetchFavorited, fetchFiles]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleUnfavorite = async (file: FileObjectWithFavorite) => {
    try {
      await toggleFavorite(file.isFavorited, file.course, file.name);
      setFiles((prevFiles) => prevFiles.filter((f) => f.id !== file.id));
    } catch (error) {
      console.error('Error unfavoriting file:', error);
    }
  };

  return (
    <div>
      <h1>Favorites</h1>
      <ul className="notesList">
        {files.map((file) => (
          <li key={file.id} className="subject">
            {file.name}
            <button onClick={() => handleUnfavorite(file)}>Unfavorite</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Favorites;
