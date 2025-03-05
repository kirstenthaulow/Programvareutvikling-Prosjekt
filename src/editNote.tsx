// import { useParams, useNavigate } from 'react-router-dom';
// import { useState, ChangeEvent, FormEvent } from 'react';
// import { deleteFile } from './utils/supabase';
// import supabase from './utils/supabase';
// import Header from './components/Header';

// function EditNote() {
//   const { course: courseName, file: fileName } = useParams<{
//     course: string;
//     file: string;
//   }>();
//   const navigate = useNavigate();
//   const [file, setFile] = useState<File | null>(null);

//   const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
//     if (event.target.files && event.target.files.length > 0) {
//       setFile(event.target.files[0]); // Lagre valgt fil i state
//     }
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (!file || !courseName || !fileName) {
//       console.log('No file selected');
//       return;
//     }

//     try {
//       // Last opp ny fil
//       const { data, error } = await supabase.storage
//         .from('Notater')
//         .upload(`${courseName}/${file.name}`, file);

//       if (error) {
//         console.error('Upload failed:', error.message);
//       } else {
//         // Slett gammel fil og gå tilbake til kurs-siden
//         await deleteFile(courseName, fileName);
//         navigate(`/${courseName}`);
//         console.log('Upload success:', data);
//       }
//     } catch (error) {
//       console.error('Unexpected error:', error);
//     }
//   };

//   return (
//     <>
//       <Header />
//       <div className="mx-4 mt-6 w-300">
//         <h1 className="text-6xl font-bold mb-10 text-center">EDIT NOTE</h1>

//         <p className="text-4xl mb-8 text-center">
//           <strong>Course:</strong> {courseName}
//         </p>
//         <p className="text-3xl mb-8 text-center">
//           <strong>File:</strong> {fileName}
//         </p>

//         {/* Knapper for å åpne eller slette filen */}
//         <div className="flex flex-col md:flex-row items-start gap-3 mb-6 ">
//           <button
//             className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//             onClick={() => {
//               const { data } = supabase.storage
//                 .from('Notater')
//                 .getPublicUrl(`${courseName}/${fileName}`);
//               if (data) {
//                 window.open(data.publicUrl, '_blank');
//               }
//             }}
//           >
//             Open File
//           </button>

//           <button
//             className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//             onClick={async () => {
//               if (courseName && fileName) {
//                 await deleteFile(courseName, fileName);
//                 console.log(`Deleted '${fileName}' from '${courseName}'`);
//                 navigate(`/${courseName}`);
//               } else {
//                 console.error('No course or file name provided');
//               }
//             }}
//           >
//             Delete File
//           </button>
//         </div>

//         {/* Skjema for å erstatte filen */}
//         <div className="mb-4 w-300">
//           <p className="mb-2 font-medium w-300">Replace file:</p>
//           <form
//             onSubmit={handleSubmit}
//             className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
//           >
//             <div className="flex items-center gap-4">
//               {/* Skjult fil-input, label fungerer som knapp */}
//               <label className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
//                 Velg fil
//                 <input
//                   type="file"
//                   onChange={handleFileChange}
//                   className="hidden"
//                 />
//               </label>

//               {/* Viser valgt fil eller «Ingen fil valgt» */}
//               <span className="text-gray-600 text-sm">
//                 {file ? file.name : 'Ingen fil valgt'}
//               </span>
//             </div>

//             <button
//               type="submit"
//               className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
//             >
//               Upload File
//             </button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }

// export default EditNote;
import { useParams, useNavigate } from "react-router-dom"
import { useState, ChangeEvent, FormEvent } from "react"
import { deleteFile } from "./utils/supabase"
import supabase from "./utils/supabase"
import Header from "./components/Header"

function EditNote() {
  const { course: courseName, file: fileName } = useParams<{
    course: string
    file: string
  }>()
  const navigate = useNavigate()
  const [file, setFile] = useState<File | null>(null)

  // Lokal state for kommentarer
  const [commentInput, setCommentInput] = useState("")
  const [comments, setComments] = useState<string[]>([]) // Holder alle skrevne kommentarer

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0])
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!file || !courseName || !fileName) {
      console.log("No file selected")
      return
    }

    try {
      const { data, error } = await supabase.storage
        .from("Notater")
        .upload(`${courseName}/${file.name}`, file)

      if (error) {
        console.error("Upload failed:", error.message)
      } else {
        await deleteFile(courseName, fileName)
        navigate(`/${courseName}`)
        console.log("Upload success:", data)
      }
    } catch (error) {
      console.error("Unexpected error:", error)
    }
  }

  // Lokal "submit" for kommentar
  const handleCommentSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = commentInput.trim()
    if (!trimmed) return

    // Legg til kommentaren i local state
    setComments((prev) => [...prev, trimmed])
    setCommentInput("")
  }

  return (
    <>
      <Header />
      <div className="mx-4 mt-6">
        <h1 className="text-6xl font-bold mb-10 text-center">EDIT NOTE</h1>

        <p className="text-4xl mb-8 text-center">
          <strong>Course:</strong> {courseName}
        </p>
        <p className="text-3xl mb-8 text-center">
          <strong>File:</strong> {fileName}
        </p>

        {/* Knapper for å åpne eller slette filen */}
        <div className="flex flex-col md:flex-row items-start gap-3 mb-6">
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            onClick={() => {
              const { data } = supabase.storage
                .from("Notater")
                .getPublicUrl(`${courseName}/${fileName}`)
              if (data) {
                window.open(data.publicUrl, "_blank")
              }
            }}
          >
            Open File
          </button>

          <button
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            onClick={async () => {
              if (courseName && fileName) {
                await deleteFile(courseName, fileName)
                console.log(`Deleted '${fileName}' from '${courseName}'`)
              } else {
                console.error("No course or file name provided")
              }
              navigate(`/${courseName}`)
            }}
          >
            Delete File
          </button>
        </div>

        {/* Skjema for å erstatte filen */}
        <div className="mb-8">
          <p className="mb-2 font-medium">Replace file:</p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
          >
            <div className="flex items-center gap-4">
              {/* Skjult fil-input, label fungerer som knapp */}
              <label className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
                Velg fil
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {/* Viser valgt fil eller «Ingen fil valgt» */}
              <span className="text-gray-600 text-sm">
                {file ? file.name : "Ingen fil valgt"}
              </span>
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Upload File
            </button>
          </form>
        </div>

        {/* --- Kommentarfelt (kun lokal state) --- */}
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4 text-center">Comments</h2>

          {/* Ny kommentar */}
          <form
            onSubmit={handleCommentSubmit}
            className="flex flex-col gap-2 mb-6"
          >
            <textarea
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Write a comment..."
              className="border p-2 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            <button
              type="submit"
              className="self-end px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Submit
            </button>
          </form>

          {/* Vise alle kommentarer */}
          <div className="flex flex-col gap-4">
            {comments.length === 0 ? (
              <p className="text-gray-500 text-center">No comments yet.</p>
            ) : (
              comments.map((comment, index) => (
                <div
                  key={index}
                  className="border p-3 rounded-md shadow-sm"
                >
                  <p className="text-gray-800">{comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default EditNote
