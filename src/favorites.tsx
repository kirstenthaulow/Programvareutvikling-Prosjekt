import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileObject } from '@supabase/storage-js';
import { FileObjectWithFavorite } from './types/global';
import supabase from './supabase';
import Heart from './components/Heart';
import Header from './components/Header';
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

const Favorites = () => {
  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);
  const navigate = useNavigate();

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

  return (
    <>
      <Header />
      <div className="profile-container">
        <h1>Favorites</h1>
        <div className="notesList">
          {files.map((file, index) => (
            <div
              key={index}
              className="subject"
              onClick={() => navigate(`/${file.course}/${file.name}`)}
            >
              <Heart
                isFavorited={file.isFavorited}
                course={file.course || ''}
                file={file.name}
                onToggle={(isFavorited) => {
                  if (!isFavorited) {
                    setFiles((prevFiles) =>
                      prevFiles.filter((f) => f.name !== file.name)
                    );
                  }
                }}
              />
              {file.name}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Favorites;
