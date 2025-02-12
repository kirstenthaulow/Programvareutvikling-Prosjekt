import { Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./login";
import CourcesPage from "./courcesPage";
import SingleSubjectPage from "./SingleSubjectPage";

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
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/singleSubjectPage" element={<SingleSubjectPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courcesPage" element={<CourcesPage />} />
      </Routes>
    </div>
  );
}

export default App;