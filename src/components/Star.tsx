// src/components/Star.tsx
import React from 'react';
import { FaStar } from 'react-icons/fa';

interface StarProps {
  isFavorited: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const Star: React.FC<StarProps> = ({ isFavorited, onClick }) => (
  <button
    onClick={onClick}
    style={{ border: 'none', background: 'none', cursor: 'pointer' }}
  >
    <FaStar color={isFavorited ? 'gold' : 'gray'} size={24} />
  </button>
);

export default Star;
