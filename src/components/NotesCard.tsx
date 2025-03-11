import * as React from 'react';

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
  notesName: string;
  file: FileObjectWithFavorite;
  onClick: () => void;
  onToggle: (isFavorited: boolean) => void;
  onStarClick: () => void;
  averageRating?: number;
}

const NotesCard: React.FC<NotesCardProps> = ({
  notesName,
  file,
  onClick,
  onToggle,
}) => {
  return (
    <Card
      className="w-[350px] shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow h-[250px] relative"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-2xl">{notesName}</CardTitle>
        <div className="absolute top-2 right-2">
          <Heart file={file} onToggle={onToggle} />
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-1xl">
          Her skal fagnavnet komme
        </CardDescription>
      </CardContent>
    </Card>
  );
};

export default NotesCard;
