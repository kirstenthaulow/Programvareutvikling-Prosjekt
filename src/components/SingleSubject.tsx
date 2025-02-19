import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import supabase from '../supabase';
import Star from './Star'; // Ensure this import path is correct
import './uploadFileButton.css';

const SingleSubjectPage = () => {
  const { course } = useParams<{ course: string }>();
  const [pdfs, setPdfs] = useState<{ name: string, isFavorited: boolean }[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPdfs(course: string) {
      const { data, error } = await supabase
        .storage
        .from('Notater')
        .list(course);
      if (error) {
        console.log('error', error);
      } else {
        setPdfs(data.map((file) => ({ name: file.name, isFavorited: false })));
      }
    }

    if (course) {
      fetchPdfs(course);
    }
  }, [course]);

  const toggleFavorite = (fileName: string) => {
    const updatedPdfs = pdfs.map(pdf =>
      pdf.name === fileName ? { ...pdf, isFavorited: !pdf.isFavorited } : pdf
    );
    setPdfs(updatedPdfs);
  };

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
      <div className="notesList">
        {pdfs.map((pdf, index) => (
          <div key={index} className="subject" onClick={() => navigate(`/${course}/${pdf.name}`)}>
            <Star 
              isFavorited={pdf.isFavorited} 
              course={course == undefined ? '' : course}
              file={pdf.name} 
              onClick={(e) => {
                e.stopPropagation();  // Prevent navigation when the star is clicked
                toggleFavorite(pdf.name);
              }} 
            />
            {pdf.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SingleSubjectPage;