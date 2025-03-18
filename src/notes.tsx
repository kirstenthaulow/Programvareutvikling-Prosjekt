import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import { getFiles } from './utils/supabase';
import { getFavorited } from './utils/favorites';
import { FileObjectWithFavorite } from './types/global';
import NotesCard from '@/components/NotesCard';
import { averageRating } from './utils/ratings';
import Header from '@/components/Header';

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
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-6xl mb-6 font-bold mt-8 mb">{course}</h1>
        <div className="flex mb-6">
          <button
            className="px-5 py-2.5 bg-green-600 text-white border-none rounded-lg text-lg font-sans cursor-pointer transition-colors duration-300 ease-in-out hover:bg-green-700"
            onClick={() => navigate(`/fileUpload/${course}`)}
          >
            Upload File
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
