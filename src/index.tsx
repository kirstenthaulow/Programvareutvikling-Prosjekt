import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Note } from './types/global';
import { getMostFavoritedCourse, getRecommendations } from './utils/favorites';
import Header from './components/Header';
import NotesCard from './components/NotesCard';

function Index() {
  const [notes, setNotes] = useState<Note[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendedItems = async () => {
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
    };

    fetchRecommendedItems();
  }, [notes]);

  return (
    <>
      <Header />
      <div className="profile-container">
        <h1>Recommendations</h1>
        <div className="notesList">
          {notes.map((item, index) => (
            <NotesCard
              key={index}
              notesName={item.name}
              file={{ ...item, isFavorited: false }}
              onClick={() => navigate(`/${item.course_id}/${item.name}`)}
              onToggle={(isFavorited) => {
                setNotes((prevNotes) =>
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
}

export default Index;
