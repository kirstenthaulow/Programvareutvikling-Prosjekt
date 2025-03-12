import { useState, useEffect, FormEvent, useCallback } from 'react';
import { addComment, getComments, deleteComment } from '@/utils/comments';
import { Comment } from '@/types/global';

interface CommentsProps {
  fileID: string;
}

const Comments: React.FC<CommentsProps> = ({ fileID }) => {
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);

  const fetchComments = useCallback(async () => {
    const commentsData = await getComments(fileID);
    setComments(commentsData.map((comment: Comment) => ({ ...comment })));
  }, [fileID]);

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

    await addComment(fileID, trimmed);
    await fetchComments();
    setCommentInput('');
  };

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">Comments</h2>

      <form onSubmit={handleCommentSubmit} className="flex flex-col gap-2 mb-6">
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
                onClick={() => removeComment(comment)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Comments;
