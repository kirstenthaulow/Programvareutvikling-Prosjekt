import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './login';
import CoursesPage from './courses';
import SingleSubjectPage from './singleCourse';
import FileUpload from './fileUpload';
import Profile from './profile';
import EditNote from './editNote';
import Favorites from './favorites';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/courcesPage" element={<CoursesPage />} />
        <Route path="/:course" element={<SingleSubjectPage />} />
        <Route path="/:course/:file" element={<EditNote />} />
        <Route path="/fileUpload/:course" element={<FileUpload />} />
      </Routes>
    </div>
  );
}

export default App;
