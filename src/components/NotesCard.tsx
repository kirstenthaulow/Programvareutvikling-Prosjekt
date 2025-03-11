import * as React from 'react';
import { Star } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface NotesCardProps {
  notesName: string;
  onClick: () => void;
  onStarClick: () => void;
  averageRating?: number;
}

const NotesCard: React.FC<NotesCardProps> = ({
  notesName,
  onClick,
  onStarClick,
  averageRating = 0,
}) => {
  return (
    <Card
      className="w-[350px] shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow h-[250px] relative"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-2xl">{notesName}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-1xl">
          Her skal fagnavnet komme
        </CardDescription>
      </CardContent>

      {/* ⭐ Star in bottom right with hover effect */}
      <div className="absolute bottom-3 right-3">
        <div
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click
            onStarClick();
          }}
          className="relative w-16 h-16 cursor-pointer group" // Add group for hover
        >
          {/* Star icon */}
          <Star
            fill="#fddb5b" // Normal color
            stroke="black" // Black outline
            strokeWidth={1.0}
            className="w-full h-full group-hover:fill-[#fbbf24] transition-colors duration-200" // Darker on hover
          />
          {/* Rating inside star */}
          <span className="absolute inset-0 flex items-center justify-center text-black font-bold text-sm pointer-events-none">
            {averageRating.toFixed(1)}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default NotesCard;
