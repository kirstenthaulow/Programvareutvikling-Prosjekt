import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import supabase from './utils/supabase';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import SubjectCard from '@/components/SubjectCard';
import { SidebarContext } from '@/components/ui/sidebar';
import React from 'react';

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
      <h1
        className="text-6xl mb-6 text-center mt-8 mb"
        style={{
          marginRight: React.useContext(SidebarContext)?.open ? '8rem' : '0',
        }}
      >
        AVAILABLE COURSES
      </h1>
      <div>
        <div className="flex flex-wrap gap-4 p-3.5">
          {courses.map((course, index) => (
            <SubjectCard
              key={index}
              subjectName={course}
              onClick={() => navigate(`/${course}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default CoursesPage;
