import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import supabase from './supabase';
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

function CoursesPage() {
  const [courses, setCourses] = useState<string[]>([]); // Oppdatert for å håndtere objekter
  const navigate = useNavigate();

  async function fetchFolderList() {
    const { data, error } = await supabase.storage.from('Notater').list('', {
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
        setCourses(data.map((folder) => folder.name));
      }
    });
  }, []);

  return (
    <>
      <Header />
      <h1 className="header">Available Courses</h1>
      <div>
        <div className="notesList">
          {courses.map((course, index) => (
            <div
              key={index}
              className="subject"
              onClick={() => navigate(`/${course}`)}
            >
              {course}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CoursesPage;
