import Header from './components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import supabase from './supabase';
import Heart from './components/Heart';
import './components/uploadFileButton.css';
import { FileObject } from '@supabase/storage-js';
import { FileObjectWithFavorite } from './types/global';
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

function Notes() {
  const { course } = useParams<{ course: string }>();
  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);
  const navigate = useNavigate();

  const fetchFavorited = useCallback(async () => {
    try {
      const user = await supabase.auth.getUser();
      const userId = user.data.user?.id;

      if (userId) {
        const { data, error } = await supabase
          .from('Favorites')
          .select('product_id')
          .eq('user_id', userId);
        if (error) {
          console.error('Error fetching favorites:', error);
          return [];
        }
        return data.map(
          (favorite: { product_id: string }) => favorite.product_id
        );
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      return [];
    }
  }, []);

  const fetchFiles = useCallback(async (course: string) => {
    const { data, error } = await supabase.storage.from('Notater').list(course);
    if (error) {
      console.error('Error fetching files:', error);
      return [];
    }
    return data.map((file: FileObject) => ({
      ...file,
      course,
    }));
  }, []);

  const fetchData = useCallback(
    async (course: string) => {
      try {
        const [filesData, favoritedFiles] = await Promise.all([
          fetchFiles(course),
          fetchFavorited(),
        ]);

        if (filesData && favoritedFiles) {
          setFiles(
            filesData.map((file) => ({
              ...file,
              isFavorited: favoritedFiles.includes(file.id),
            }))
          );
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    },
    [fetchFiles, fetchFavorited]
  );

  useEffect(() => {
    if (course) {
      fetchData(course);
    }
  }, [course, fetchData]);

  return (
    <>
      <Header />
      <div>
        <h1 className="text-4xl mb-6">{course}</h1>
        <button
          className="uploadFileButton"
          onClick={() => navigate(`/fileUpload/${course}`)}
          style={{ marginBottom: '20px' }}
        >
          Upload File
        </button>
        <div className="notesList">
          {files.map((file, index) => (
            <div
              key={index}
              className="subject"
              onClick={() => navigate(`/${course}/${file.name}`)}
            >
              <Heart
                isFavorited={file.isFavorited}
                course={course || ''}
                file={file.name}
                onToggle={(isFavorited) => {
                  // The isFavorited argument is passed from the heart callback function
                  // and is NOT the same as the isFavorited from the file object
                  // equal to the isFavorited prop passed to the Heart component.
                  // They just have the same name.
                  setFiles((prevFiles) =>
                    prevFiles.map((f) =>
                      f.name === file.name ? { ...f, isFavorited } : f
                    )
                  );
                }}
              />
              {file.name}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Notes;
