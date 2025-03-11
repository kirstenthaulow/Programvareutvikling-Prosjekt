import * as React from 'react';

import { Button } from '@/components/ui/button';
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
  children?: React.ReactNode;
}

const NotesCard: React.FC<NotesCardProps> = ({
  notesName,
  onClick,
  children,
}) => {
  return (
    <Card
      className="w-[350px] shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow h-[250px] relative"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-2xl">{notesName}</CardTitle>
        <div className="absolute top-2 right-2">{children}</div>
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
