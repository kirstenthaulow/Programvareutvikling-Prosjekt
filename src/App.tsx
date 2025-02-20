import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './login';
import CourcesPage from './courcesPage';
import SingleSubjectPage from './SingleSubjectPage';
import FileUpload from './fileUpload';
import Profile from './profile';
import NavigateBar from './components/NavigateBar';
import EditNote from './editNote';
import Favorites from './favorites';

function App() {
  return (
    <div>
      <AppContent />
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <div>
      {/* Skjuler knappen på innloggingssiden */}
      {location.pathname !== '/login' && <NavigateBar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/courcesPage" element={<CourcesPage />} />
        <Route path="/:course" element={<SingleSubjectPage />} />
        <Route path="/:course/:file" element={<EditNote />} />
        <Route path="/fileUpload/:course" element={<FileUpload />} />
      </Routes>
    </div>
  );
}

export default App;
