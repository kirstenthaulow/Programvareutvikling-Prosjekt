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
      <div className="profile-container">
        <h1>Favorites</h1>
        <div className="notesList">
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
