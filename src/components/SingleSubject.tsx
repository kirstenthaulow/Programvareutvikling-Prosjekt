
const SingleSubject = () => {
    const pdfs = ["oving1", "oving2", "oving3", "oving4", "oving5", "oving6", "oving7", "oving8"];

  return (
    <div>
    <div>
          
           <div className="notesList">
           {pdfs.map((course, index) => (
           <div key={index} className="subject">{course}</div>
           ))}
           </div>
   </div>
   
</div>
  );
};

export default SingleSubject;
