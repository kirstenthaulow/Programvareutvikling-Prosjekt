import Header from './components/Header';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { getFavorited, getFiles } from './utils/supabase';
import Heart from './components/Heart';
import './components/uploadFileButton.css';
import { FileObjectWithFavorite } from './types/global';

function Notes() {
  const { course } = useParams<{ course: string }>();
  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);
  const navigate = useNavigate();

  // const fetchFavorited = useCallback(async () => {
  //   try {
  //     const user = await supabase.auth.getUser();
  //     const userId = user.data.user?.id;

  //     if (userId) {
  //       const { data, error } = await supabase
  //         .from('Favorites')
  //         .select('product_id')
  //         .eq('user_id', userId)
  //         .eq('course_id', course);
  //       if (error) {
  //         console.error('Error fetching favorites:', error);
  //         return [];
  //       }
  //       return data.map(
  //         (favorite: { product_id: string }) => favorite.product_id
  //       );
  //     }
  //   } catch (error) {
  //     console.error('Unexpected error:', error);
  //     return [];
  //   }
  // }, [course]);

  // const fetchFiles = useCallback(async (course: string) => {
  //   const { data, error } = await supabase.storage.from('Notater').list(course);
  //   if (error) {
  //     console.error('Error fetching files:', error);
  //     return [];
  //   }
  //   return data.map((file: FileObject) => ({
  //     ...file,
  //     course,
  //   }));
  // }, []);

  const fetchData = useCallback(async (course: string) => {
    try {
      const [filesData, favoritedFiles] = await Promise.all([
        getFiles(course),
        getFavorited(),
      ]);
      const favoritedIDs = favoritedFiles.map(
        (favorite) => favorite.product_id
      );

      if (filesData && favoritedFiles) {
        setFiles(
          filesData.map((file) => ({
            ...file,
            isFavorited: favoritedIDs.includes(file.id),
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, []);

  useEffect(() => {
    if (course) {
      fetchData(course);
    }
  }, [course, fetchData]);

  return (
    <>
      <Header />
      <div>
        <h1>{course}</h1>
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
