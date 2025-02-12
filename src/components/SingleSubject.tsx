import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Searchbar from "./Searchbar";
import supabase from '../supabase';

const SingleSubjectPage = () => {
  const { course } = useParams<{ course: string }>();
  const [pdfs, setPdfs] = useState<string[]>([]);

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

  console.log(pdfs);
  
  return (
    <>
      <Searchbar />
      <div>
        <div className="notesList">
          {pdfs.map((pdf, index) => (
            <div key={index} className="subject">
              {pdf}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SingleSubjectPage;