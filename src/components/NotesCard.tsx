import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Heart from './Heart';
import { FileObjectWithFavorite } from '@/types/global';

interface NotesCardProps {
  file: FileObjectWithFavorite;
  onToggle: (isFavorited: boolean) => void;
  averageRating?: number;
}

const NotesCard: React.FC<NotesCardProps> = ({
  file,
  onToggle,
  averageRating = 0,
}) => {
  const navigate = useNavigate();

  // Define the handleStarClick function
  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    navigate(`/${file.course_id}/${file.name}/rating`);
  };

  return (
    <Card
      className="w-[350px] shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow h-[250px] relative"
      onClick={() => navigate(`/${file.course_id}/${file.name}`)}
    >
      <CardHeader>
        <CardTitle className="text-2xl">{file.name}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col h-full justify-between">
        <CardDescription className="text-1xl">
        </CardDescription>

        {/* Heart and star */}
        <div className="flex gap-3 justify-end items-center">
          <Heart file={file} onToggle={onToggle} />
          <button
            onClick={handleStarClick}
            className="relative w-16 h-16 border-white-300 rounded-full flex items-center justify-center hover:bg-white-100 transition group"
          >
            {/* Star icon */}
            <Star
              fill="#fddb5b"
              stroke="black"
              strokeWidth={1.0}
              className="w-13 h-13 group-hover:fill-[#fbbf24] transition-colors duration-200"
            />
            {/* Rating inside star */}
            <span className="absolute inset-0 flex items-center justify-center text-black font-bold text-sm pointer-events-none">
              {averageRating.toFixed(1)}
            </span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotesCard;
