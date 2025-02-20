import React from 'react';
import { FaStar } from 'react-icons/fa';
import { toggleFavorite } from '../utils/favorites';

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
    await toggleFavorite(isFavorited, course, file);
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
