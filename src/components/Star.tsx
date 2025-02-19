import React from 'react';
import { FaStar } from 'react-icons/fa';
import supabase from '../supabase';

interface StarProps {
  isFavorited: boolean;
  course: string;
  file: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const Star: React.FC<StarProps> = ({ isFavorited, course, file, onClick }) => {
  const handleClick = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    onClick(e);

    try {
      const user = await supabase.auth.getUser();
      const userId = user.data.user?.id;

      const fileInfo = await supabase.storage
        .from('Notater')
        .info(`${course}/${file}`);
      const fileId = fileInfo.data?.id;

      if (userId && fileId) {
        if (isFavorited) {
          const { error } = await supabase
            .from('Favorites')
            .delete()
            .eq('user_id', userId)
            .eq('product_id', fileId);

          if (error) {
            console.error('Error deleting favorite:', error);
          }
        } else {
          const { error } = await supabase.from('Favorites').insert({
            user_id: userId,
            product_id: fileId,
          });

          if (error) {
            console.error('Error inserting favorite:', error);
          }
        }
      }
    } catch (error) {
      console.error('Unexpected error:', error);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{ border: 'none', background: 'none', cursor: 'pointer' }}
    >
      <FaStar color={isFavorited ? 'gold' : 'gray'} size={24} />
    </button>
  );
};

export default Star;
