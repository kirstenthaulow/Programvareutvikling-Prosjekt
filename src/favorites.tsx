import { useEffect, useState } from 'react';
import { Favorite } from './types/global';
import { getFavorited } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

const Favorites = () => {
  const [files, setFiles] = useState<Favorite[]>([]);

  useEffect(() => {
    const fetchFavoritedFiles = async () => {
      const favoritedFiles = await getFavorited();
      setFiles(favoritedFiles);
    };

    fetchFavoritedFiles();
  }, []);

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-4xl font-bold mb-6">FAVORITES:</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((item, index) => (
            <NotesCard
              key={index}
              file={{ ...item, isFavorited: false }}
              onToggle={(isFavorited) => {
                setFiles((prevNotes) =>
                  prevNotes.map((f) =>
                    f.name === item.name ? { ...f, isFavorited } : f
                  )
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
