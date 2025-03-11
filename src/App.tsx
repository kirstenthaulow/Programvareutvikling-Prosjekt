import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './login';
import CoursesPage from './courses';
import SingleCourse from './notes';
import FileUpload from './fileUpload';
import Profile from './profile';
import EditNote from './editNote';
import Favorites from './favorites';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
import Page from './app/dashboard/page';
import Index from './index';

function App() {
  const location = useLocation();
  const showSidebar = location.pathname !== '/login';

  return (
    <SidebarProvider>
      {showSidebar && <AppSidebar />}
      <div>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/index" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/coursesPage" element={<CoursesPage />} />
          <Route path="/:course" element={<SingleCourse />} />
          <Route path="/:course/:file" element={<EditNote />} />
          <Route path="/fileUpload/:course" element={<FileUpload />} />
          <Route path="/dashboard" element={<Page />} />
        </Routes>
      </div>
    </SidebarProvider>
  );
}

export default App;
