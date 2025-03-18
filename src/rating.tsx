import { useParams } from 'react-router-dom';
import Header from './components/Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import Ratings from './components/Ratings';
import { useCallback, useEffect, useState } from 'react';
import { getFileByPath } from './utils/supabase';

function Rating() {
  const { course: courseName, file: fileName } = useParams<{
    course: string;
    file: string;
  }>();
  const [fileID, setFileID] = useState<string | null>(null);

  const fetchFileID = useCallback(async () => {
    if (courseName && fileName) {
      const file = await getFileByPath(courseName, fileName);
      if (file) {
        setFileID(file.id);
      }
    }
  }, [courseName, fileName]);

  useEffect(() => {
    fetchFileID();
  }, [fetchFileID]);

  return (
    <SidebarProvider>
  <div className="flex flex-1 h-screen"> {/* Wrapper for sidebar + content */}
    <AppSidebar />
    <div className="flex flex-col flex-1">
      <Header />
      <div className="container mx-auto px-6 py-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-6xl font-bold mb-10 text-center">RATE NOTE</h1>

          <p className="text-4xl mb-8 text-center">
            <strong>Course:</strong> {courseName}
          </p>
          <p className="text-3xl mb-8 text-center">
            <strong>File:</strong> {fileName}
          </p>

          <div className="bg-white p-6 rounded-lg w-full">
            {fileID && <Ratings fileID={fileID} />}
          </div>
        </div>
      </div>
    </div>
  </div>
</SidebarProvider>
  );
}

export default Rating;
