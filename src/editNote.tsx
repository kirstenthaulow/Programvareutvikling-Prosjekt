import { useParams, useNavigate } from 'react-router-dom';
import {
  useState,
  ChangeEvent,
  FormEvent,
  useEffect,
  useCallback,
} from 'react';
import { deleteFile, getFileByPath } from './utils/supabase';
import supabase from './utils/supabase';
import Header from './components/Header';
import { addComment, getComments, deleteComment } from './utils/comments';
import { Comment } from './types/global';

function EditNote() {
  const { course: courseName, file: fileName } = useParams<{
    course: string;
    file: string;
  }>();
  const navigate = useNavigate();
  const [fileID, setFileID] = useState<string | null>(null);
  const [newFile, setNewFile] = useState<File | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setNewFile(event.target.files[0]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newFile || !courseName || !fileName) {
      console.log('No file selected');
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from('Notater')
        .upload(`${courseName}/${newFile.name}`, newFile);

      if (error) {
        console.error('Upload failed:', error.message);
      } else {
        await deleteFile(courseName, fileName);
        navigate(`/${courseName}`);
        console.log('Upload success:', data);
      }
    } catch (error) {
      console.error('Unexpected error:', error);
    }
  };

  const fetchComments = useCallback(async () => {
    if (courseName && fileName) {
      const file = await getFileByPath(courseName, fileName);
      if (file) {
        setFileID(file?.id);
        const commentsData = await getComments(file?.id);
        setComments(
          commentsData.map((comment: Comment) => ({
            ...comment,
          }))
        );
      }
    }
  }, [courseName, fileName]);

  async function removeComment(comment: Comment) {
    await deleteComment(comment.id);
    await fetchComments();
  }

  const handleCommentSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) {
      console.error('Comment is empty');
      return;
    }
    if (!fileID) {
      console.error('No file ID');
      return;
    }

    await addComment(fileID, trimmed);
    await fetchComments();
    setCommentInput('');
  };

  useEffect(() => {
    fetchComments();
  }, [courseName, fileName, fetchComments]);

  return (
    <>
      <Header />
      <div className="container mx-auto px-90 py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-6xl font-bold mb-10 text-center">EDIT NOTE</h1>

          <p className="text-4xl mb-8 text-center">
            <strong>Course:</strong> {courseName}
          </p>
          <p className="text-3xl mb-8 text-center">
            <strong>File:</strong> {fileName}
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-3 mb-6">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full md:w-auto"
              onClick={() => {
                const { data } = supabase.storage
                  .from('Notater')
                  .getPublicUrl(`${courseName}/${fileName}`);
                if (data) {
                  window.open(data.publicUrl, '_blank');
                }
              }}
            >
              Open File
            </button>

            <button
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 w-full md:w-auto"
              onClick={async () => {
                if (courseName && fileName) {
                  await deleteFile(courseName, fileName);
                  console.log(`Deleted '${fileName}' from '${courseName}'`);
                } else {
                  console.error('No course or file name provided');
                }
                navigate(`/${courseName}`);
              }}
            >
              Delete File
            </button>
          </div>

          <div className="mb-8">
            <p className="mb-2 font-medium text-center">Replace file:</p>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex items-center gap-4">
                <label className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
                  Velg fil
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <span className="text-gray-600 text-sm">
                  {newFile ? newFile.name : 'Ingen fil valgt'}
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

          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4 text-center">
              Comments
            </h2>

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

            <div className="flex flex-col gap-4">
              {comments.length === 0 ? (
                <p className="text-gray-500 text-center">No comments yet.</p>
              ) : (
                comments.map((comment, index) => (
                  <div key={index} className="border p-3 rounded-md shadow-sm">
                    <p className="text-gray-800">{comment.comment}</p>
                    <p className="text-gray-500 text-sm">
                      {new Date(comment.created_at).toLocaleString()}
                    </p>
                    <button
                      onClick={removeComment.bind(null, comment)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditNote;
