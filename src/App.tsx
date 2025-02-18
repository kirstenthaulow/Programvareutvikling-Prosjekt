import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import Login from "./login";
import CourcesPage from "./courcesPage";
import SingleSubjectPage from "./SingleSubjectPage";
import FileUpload from "./fileUpload";
import Profile from "./profile";
import ProfileButton from "./components/ProfileButton";
import EditNote from "./editNote";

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
      {location.pathname !== "/login" && <ProfileButton />}

      <nav>
        <ul>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/courcesPage">Courses</Link></li>
          <li><Link to="/singleSubjectPage">Single Subject</Link></li>
          <li><Link to="/fileUpload">File Upload</Link></li>
          <li><Link to="/profile">Profile</Link></li>

        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/:course" element={<SingleSubjectPage />} />
        <Route path="/:course/:file" element={<EditNote />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courcesPage" element={<CourcesPage />} />
        <Route path="/fileUpload" element={<FileUpload />} />
        <Route path="/:course/FileUpload" element={<FileUpload />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
