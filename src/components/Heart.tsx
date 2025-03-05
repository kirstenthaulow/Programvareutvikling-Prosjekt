import React from 'react';
import { FaHeart } from 'react-icons/fa'; // Bytt ut FaStar med FaHeart
import { toggleFavorite } from '../utils/favorites';

interface HeartProps {
  isFavorited: boolean;
  course: string;
  file: string;
  onToggle: (isFavorited: boolean) => void;
}

const Heart: React.FC<HeartProps> = ({
  isFavorited,
  course,
  file,
  onToggle,
}) => {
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
      <FaHeart color={isFavorited ? 'red' : 'gray'} size={24} />
    </button>
  );
};

export default Heart;
