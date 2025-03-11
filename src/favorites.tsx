import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Favorite } from './types/global';
import { getFavorited } from './utils/favorites';
import Heart from './components/Heart';
import Header from './components/Header';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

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
      <h1 className="text-6xl mb-6 text-center mt-8">Favorites</h1>

      <div className="flex flex-wrap gap-4 p-3.5">
        {files.map((file, index) => (
          <Card
            key={index}
            onClick={() => navigate(`/${file.course_id}/${file.name}`)}
            className="
              relative 
              p-4 
              w-64 
              h-64 
              cursor-pointer 
              hover:bg-gray-100 
              rounded-lg 
              shadow
            "
          >
            <CardHeader className="p-0 mb-2">
              <CardTitle className="text-lg font-semibold">
                {file.name}
              </CardTitle>
              <CardDescription className="text-sm text-gray-500">
                Course: {file.course_id}
              </CardDescription>
            </CardHeader>

            <div className="absolute bottom-2 left-2 text-sm text-muted-foreground">
              Click to open note
            </div>

            <div
              className="absolute bottom-2 right-2"
              onClick={(e) => e.stopPropagation()}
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
            </div>
          </Card>
        ))}
      </div>
    </>
  );
};

export default Favorites;
