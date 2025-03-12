import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { getFiles } from './utils/supabase';
import { getFavorited } from './utils/favorites';
import { FileObjectWithFavorite } from './types/global';
import NotesCard from '@/components/NotesCard';
import { averageRating } from './utils/ratings';

function Notes() {
  const { course } = useParams<{ course: string }>();
  const [files, setFiles] = useState<FileObjectWithFavorite[]>([]);
  const navigate = useNavigate();

  const fetchData = useCallback(async (course: string) => {
    try {
      const [filesData, favoritedFiles] = await Promise.all([
        getFiles(course),
        getFavorited(),
      ]);
      const favoritedIDs = favoritedFiles.map(
        (favorite) => favorite.product_id
      );
      const allFiles = await Promise.all(
        filesData.map(async (file) => ({
          ...file,
          isFavorited: favoritedIDs.includes(file.id),
          averageRating: (await averageRating(file.id)) || 0,
        }))
      );

      if (filesData && favoritedFiles) {
        setFiles(allFiles);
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
      <div>
        <h1 className="text-4xl mb-6 ml-3.5 mt-6 text-center">{course}</h1>
        <button
          className="ml-4 px-5 py-2.5 bg-green-600 text-white border-none rounded-lg text-lg font-sans cursor-pointer transition-colors duration-300 ease-in-out hover:bg-green-700"
          onClick={() => navigate(`/fileUpload/${course}`)}
          style={{ marginBottom: '20px' }}
        >
          Upload File
        </button>
        <div className="notesList ml-3.5">
          {files.map((file, index) => (
            <NotesCard
              key={index}
              file={file}
              onToggle={(isFavorited) => {
                setFiles((prevFiles) =>
                  prevFiles.map((f) =>
                    f.name === file.name ? { ...f, isFavorited } : f
                  )
                );
              }}
              averageRating={file.averageRating}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Notes;
