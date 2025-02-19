import { useEffect, useState } from 'react';
import supabase from '../supabase';
import { useNavigate } from 'react-router-dom';
import Star from './Star';  // Sørg for at denne stien er riktig

const Subject = () => {
  const [courses, setCourses] = useState<any[]>([]);  // Oppdatert for å håndtere objekter
  const [favorites, setFavorites] = useState<string[]>([]);
  const navigate = useNavigate();

  async function fetchFolderList() {
    const { data, error } = await supabase
      .storage
      .from('Notater')
      .list('', {
        limit: 100,
        offset: 0,
        sortBy: { column: 'name', order: 'asc' },
      });
    if (error) {
      console.error('error', error);
      return [];
    } else {
      return data || [];
    }
  }

  useEffect(() => {
    fetchFolderList().then((data) => {
      if (data) {
        setCourses(data.map((folder) => ({ ...folder, isFavorited: false })));
      }
    });
  }, []);

  const toggleFavorite = (courseName: string) => {
    const updatedCourses = courses.map(course =>
      course.name === courseName ? { ...course, isFavorited: !course.isFavorited } : course
    );
    setCourses(updatedCourses);
  };

  return (
    <div>
      <div className="notesList">
        {courses.map((course, index) => (
          <div key={index} className="subject" onClick={() => navigate(`/singleSubjectPage/${course.name}`)}>
            <Star isFavorited={course.isFavorited} onClick={(e) => {
              e.stopPropagation();  // Forhindrer navigasjon når stjernen klikkes
              toggleFavorite(course.name);
            }} />
            {course.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subject;
