import { useEffect, useState } from 'react';
import supabase from '../supabase';
import { useNavigate } from 'react-router-dom';

const Subject = () => {
  const [courses, setCourses] = useState<string[]>([]);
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
      console.log('error', error);
      return [];
    } else {
      return data;
    }
  }

  useEffect(() => {
    fetchFolderList().then((data) => {
      if (data) {
        setCourses(data.map((folder) => folder.name));
      }
    });
  }, []);

  return (
    <div>
      <div>
        <div className="notesList">
          {courses.map((course: string, index: number) => (
            <div key={index} className="subject" onClick={() => navigate(`/singleSubjectPage/${course}`)}>
              {course}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subject;