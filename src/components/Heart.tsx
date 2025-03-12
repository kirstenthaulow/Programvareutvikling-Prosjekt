import React from 'react';
import { FaHeart } from 'react-icons/fa'; // Bytt ut FaStar med FaHeart
import { toggleFavorite } from '../utils/favorites';
import { FileObjectWithFavorite } from '@/types/global';

interface HeartProps {
  file: FileObjectWithFavorite;
  onToggle: (isFavorited: boolean) => void;
}

const Heart: React.FC<HeartProps> = ({ file, onToggle }) => {
  const handleClick = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    await toggleFavorite(file);
    onToggle(!file.isFavorited);
  };

  return (
    <button
      onClick={handleClick}
      style={{ border: 'none', background: 'none', cursor: 'pointer' }}
    >
      <FaHeart
        color={file.isFavorited ? 'red' : 'gray'}
        size={32} // <-- Juster størrelsen her (32px for større hjerte)
      />
    </button>
  );
};

export default Heart;
