import { useEffect, useState, useCallback } from 'react';
import { Note } from './types/global';
import { getMostFavoritedCourse, getRecommendations } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

function Index() {
  const [notes, setNotes] = useState<Note[]>([]);

  const fetchRecommendedItems = useCallback(async () => {
    const mostFavoritedCourse = await getMostFavoritedCourse();
    if (mostFavoritedCourse != null) {
      const recommendedItems = await getRecommendations(mostFavoritedCourse);
      setNotes(
        recommendedItems.map((item: Note) => ({
          ...item,
        }))
      );
    }
  }, []);

  useEffect(() => {
    fetchRecommendedItems();
  }, [fetchRecommendedItems]);

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-6xl mb-6 font-bold text-center mt-8 mb">
          RECOMMENDATIONS
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((item, index) => (
            <NotesCard
              key={index}
              file={{ ...item, isFavorited: false }}
              onToggle={(isFavorited) => {
                setNotes((prevNotes) =>
                  prevNotes.map((f) =>
                    f.name === item.name ? { ...f, isFavorited } : f
                  )
                );
                fetchRecommendedItems();
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Index;
