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
import Header from './components/Header';
import Rating from './rating';


function App() {
  // const location = useLocation();
  // const showSidebar = location.pathname !== '/login';

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        {' '}
        {/* Main layout: sidebar + content */}
        <AppSidebar />
        {/* Main content area */}
        <div className="flex flex-col flex-1 min-h-screen">
          {' '}
          {/* <== Important: flex-1 + min-h-screen */}
          <Header /> {/* Optional, remove if not needed */}
          <div className="flex-1 p-4">
            {' '}
            {/* Makes sure pages take full height */}
            <Routes>
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/index" element={<Index />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/coursesPage" element={<CoursesPage />} />
              <Route path="/:course" element={<SingleCourse />} />
              <Route path="/:course/:file" element={<EditNote />} />
              <Route path="/fileUpload/:course" element={<FileUpload />} />
              <Route path="/dashboard" element={<Page />} />
              <Route path="/rating/:course" element={<Rating />} /> 
            </Routes>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default App;
