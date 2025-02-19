import SingleSubject from "./components/SingleSubject";
import { useParams, useNavigate } from 'react-router-dom';

function SingleSubjectPage() {
  const { course } = useParams<{ course: string }>();
  const navigate = useNavigate();

  return (
    <div>
      <h1>{course}</h1>
      <button
        className="uploadFileButton"
        onClick={() => navigate(`/fileUpload/${course}`)}
        style={{ marginBottom: '20px' }}
      >
        Upload File
      </button>
      <SingleSubject />
    </div>
    
  );
}

export default SingleSubjectPage;