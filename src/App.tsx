import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './login';
import CoursesPage from './courses';
import SingleCourse from './notes';
import FileUpload from './fileUpload';
import Profile from './profile';
import EditNote from './editNote';
import Favorites from './favorites';
import { SidebarProvider } from '@/components/ui/sidebar';
import Groups from './groups';
import Rating from './rating';
import SharedNotes from './sharedNotes';
import { AppSidebar } from '@/components/app-sidebar';
import UploadFileGroups from './uploadFileGroups';
import Page from './app/dashboard/page';
import Index from './index';
import Header from './components/Header';

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <SidebarProvider>
      {isLoginPage ? (
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      ) : (
        <div className="flex min-h-screen">
          <AppSidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="flex-1 p-4 overflow-auto">
              <div className="max-w-6xl mx-auto w-full h-full">
                <Routes>
                  <Route path="/" element={<Navigate to="/index" />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/index" element={<Index />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/coursesPage" element={<CoursesPage />} />
                  <Route path="/groups" element={<Groups />} />
                  <Route path="/sharednotes" element={<Groups />} />
                  <Route path="/:course" element={<SingleCourse />} />
                  <Route path="/:course/:file" element={<EditNote />} />
                  <Route path="/fileUpload/:course" element={<FileUpload />} />
                  <Route path="/:course/:file/rating" element={<Rating />} />
                  <Route path="/:course/:profile/groups" element={<Rating />} />
                  <Route
                    path="/sharedNotes/:groupId"
                    element={<SharedNotes />}
                  />
                  <Route path="/dashboard" element={<Page />} />
                  <Route
                    path="/uploadFileGroups/:groupId"
                    element={<UploadFileGroups />}
                  />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      )}
    </SidebarProvider>
  );
}

export default App;
