import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Favorite } from './types/global';
import { getFavorited } from './utils/supabase';
import Heart from './components/Heart';
import Header from './components/Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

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
          {files.map((file, index) => (
            <div
              key={index}
              className="subject"
              onClick={() => navigate(`/${file.course_id}/${file.name}`)}
            >
              <Heart
                isFavorited={true}
                course={file.course_id}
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
