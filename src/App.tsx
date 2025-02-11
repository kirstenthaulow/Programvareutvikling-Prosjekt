import { Routes, Route } from "react-router-dom";
import SingleSubject from "./SingleSubject";
import Login from "./login";
import CourcesPage from "./courcesPage";

function App() {
  return (
    <Routes>
      <Route path="/singleSubject" element={<SingleSubject />} />
      <Route path="/login" element={<Login />} />
      <Route path="/courcesPage" element={<CourcesPage/>} />
    </Routes>
  );
}

export default App;
