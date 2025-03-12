import { useEffect, useState, useCallback } from 'react';
import { Note } from './types/global';
import { getMostFavoritedCourse, getRecommendations } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

function Index() {
  const [notes, setNotes] = useState<Note[]>([]);

  const fetchRecommendedItems = useCallback(async () => {
    const mostFavoritedCourse = await getMostFavoritedCourse();
    console.log(mostFavoritedCourse);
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
      <div className="profile-container">
        <h1>Recommendations</h1>
        <div className="notesList">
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
