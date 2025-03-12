import { useState, useEffect, FormEvent, useCallback } from 'react';
import { addRating, getRatings, deleteRating } from '@/utils/ratings';
import { Rating } from '@/types/global';

interface RatingsProps {
  fileID: string;
}

const Ratings: React.FC<RatingsProps> = ({ fileID }) => {
  const [ratingInput, setRatingInput] = useState<number | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [ratings, setRatings] = useState<Rating[]>([]);

  const fetchRatings = useCallback(async () => {
    const ratingsData = await getRatings(fileID);
    setRatings(ratingsData.map((rating: Rating) => ({ ...rating })));
  }, [fileID]);

  async function removeRating(rating: Rating) {
    await deleteRating(rating.id);
    await fetchRatings();
  }

  const handleRatingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (ratingInput === null) {
      console.error('Rating cannot be empty');
      return;
    }

    await addRating(fileID, ratingInput, commentInput);
    await fetchRatings();
    setRatingInput(null);
    setCommentInput('');
  };

  useEffect(() => {
    fetchRatings();
  }, [fetchRatings]);

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center">Ratings</h2>

      <form onSubmit={handleRatingSubmit} className="flex flex-col gap-2 mb-6">
        <div className="flex justify-center mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`text-2xl ${
                ratingInput != null && star <= ratingInput
                  ? 'text-yellow-500'
                  : 'text-gray-400'
              }`}
              onClick={() => setRatingInput(star)}
            >
              ★
            </button>
          ))}
        </div>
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
        {ratings.length === 0 ? (
          <p className="text-gray-500 text-center">No ratings yet.</p>
        ) : (
          ratings.map((rating, index) => (
            <div key={index} className="border p-3 rounded-md shadow-sm">
              <div className="flex items-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-xl ${
                      star <= rating.rating
                        ? 'text-yellow-500'
                        : 'text-gray-400'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-800">{rating.comment}</p>
              <p className="text-gray-500 text-sm">
                {new Date(rating.created_at).toLocaleString()}
              </p>
              <button
                onClick={() => removeRating(rating)}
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

export default Ratings;
