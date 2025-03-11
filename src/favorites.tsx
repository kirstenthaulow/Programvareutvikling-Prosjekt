import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Favorite } from './types/global';
import { getFavorited } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

const Favorites = () => {
  const [files, setFiles] = useState<Favorite[]>([]);
  const navigate = useNavigate();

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
              notesName={item.name}
              file={{ ...item, isFavorited: false }}
              onClick={() => navigate(`/${item.course_id}/${item.name}`)}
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
