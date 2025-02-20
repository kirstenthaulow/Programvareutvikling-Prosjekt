import React from 'react';
import { FaStar } from 'react-icons/fa';
import { toggleFavorite } from '../utils/favorites';

interface StarProps {
  isFavorited: boolean;
  course: string;
  file: string;
  onToggle: (isFavorited: boolean) => void;
}

const Star: React.FC<StarProps> = ({ isFavorited, course, file, onToggle }) => {
  const handleClick = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    await toggleFavorite(isFavorited, course, file);
    onToggle(!isFavorited);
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
