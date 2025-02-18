import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import supabase from '../supabase';
import './uploadFileButton.css';

const SingleSubjectPage = () => {
  const { course } = useParams<{ course: string }>();
  const [pdfs, setPdfs] = useState<string[]>([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    async function fetchPdfs() {
      const { data, error } = await supabase
        .storage
        .from('Notater')
        .list(`${course}`);
      if (error) {
        console.log('error', error);
      } else {
        setPdfs(data.map((file) => file.name));
      }
    }

    if (course) {
      fetchPdfs();
    }
  }, [course]);
  
  return (
    <>
      <div>
        <h1> {course}</h1>
        <div className="notesList">
          {pdfs.map((pdf, index) => (
            <div key={index} className="subject" onClick={() => navigate(`/${course}/${pdf}`)}>
              {pdf}
            </div>
          ))}
        </div>
        <button 
          className="uploadFileButton" 
          onClick={() => navigate("/fileUpload")} 
        >
          Upload File
        </button>
      </div>
    </>
  );
};

export default SingleSubjectPage;
