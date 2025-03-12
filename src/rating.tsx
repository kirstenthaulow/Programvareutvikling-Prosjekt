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
        setFileID(file?.id);
      }
    }
  }, [courseName, fileName]);

  useEffect(() => {
    fetchFileID();
  }, [courseName, fileName, fetchFileID]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <div className="flex flex-1 justify-center items-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
            <h1 className="text-2xl font-bold mb-4">Rate the Note</h1>
            {fileID && <Ratings fileID={fileID} />}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default Rating;
