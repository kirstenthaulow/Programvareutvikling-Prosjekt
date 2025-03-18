import { useCallback, useEffect, useState } from 'react';
import { Favorite } from './types/global';
import { getFavorited } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

const Favorites = () => {
  const [files, setFiles] = useState<Favorite[]>([]);

  const fetchFavoritedFiles = useCallback(async () => {
    const favoritedFiles = await getFavorited();
    setFiles(favoritedFiles);
  }, []);

  useEffect(() => {
    fetchFavoritedFiles();
  }, [fetchFavoritedFiles]);

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-6xl mb-6 font-bold mt-8 mb">FAVORITES</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((item, index) => (
            <NotesCard
              key={index}
              file={{ ...item, isFavorited: true }}
              onToggle={(isFavorited) => {
                console.log('isFavorited', isFavorited);
                setFiles((prevNotes) =>
                  prevNotes.filter((note) => note.id !== item.id)
                );
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Favorites;
