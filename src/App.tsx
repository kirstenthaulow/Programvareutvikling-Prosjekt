import { Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./login";
import CourcesPage from "./courcesPage";
import SingleSubjectPage from "./SingleSubjectPage";
import FileUpload from "./fileUpload";

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/courcesPage">Courses</Link>
          </li>
          <li>
            <Link to="/singleSubjectPage">Single Subject</Link>
          </li>
            <li>
                <Link to="/fileUpload">fileUpload</Link>
            </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/singleSubjectPage/:course" element={<SingleSubjectPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courcesPage" element={<CourcesPage />} />
        <Route path="/fileUpload" element={<FileUpload />}  />
      </Routes>
    </div>
  );
}

export default App;
