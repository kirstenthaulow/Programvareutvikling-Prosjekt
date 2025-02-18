import "./NavigateBar.css"; 
import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react"; 
import ProfileButton from "./ProfileButton";

function HeaderCourses() {
    //const navigate = useNavigate();

    return (
        <h1 className="header">Available Courses</h1>
      );
  }
  
  export default HeaderCourses;
  