import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AppSidebar } from '@/components/app-sidebar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import supabase from '../../utils/supabase';

export default function Page() {
  const [courses, setCourses] = useState<string[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>([]);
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

  async function fetchNotes(course: string) {
    const { data, error } = await supabase.storage
      .from(`Notater/${course}`)
      .list('', {
        limit: 100,
        offset: 0,
        sortBy: { column: 'name', order: 'asc' },
      });
    if (error) {
      console.error('error fetching notes', error);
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

  useEffect(() => {
    if (selectedCourse) {
      fetchNotes(selectedCourse).then((data) => {
        if (data) {
          setNotes(data.map((note) => note.name));
        }
      });
    }
  }, [selectedCourse]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {selectedCourse ? selectedCourse : 'Courses'}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4">
          {!selectedCourse ? (
            <>
              <h1 className="text-2xl font-bold">Available Courses</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-100 rounded-lg shadow cursor-pointer hover:bg-gray-200"
                    onClick={() => setSelectedCourse(course)}
                  >
                    {course}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold">Notes in {selectedCourse}</h1>
              <button
                className="mb-4 p-2 bg-gray-300 rounded"
                onClick={() => setSelectedCourse(null)}
              >
                Back to Courses
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {notes.map((note, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-100 rounded-lg shadow cursor-pointer hover:bg-gray-200"
                    onClick={() => navigate(`/notes/${note}`)}
                  >
                    {note}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
