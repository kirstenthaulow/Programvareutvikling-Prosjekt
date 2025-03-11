import * as React from 'react';
import { Button } from '@/components/ui/button';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface SubjectCardProps {
  subjectName: string;
  onClick: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subjectName, onClick }) => {
  return (
    <Card
      className="w-[350px] shadow-lg border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow h-[300px]"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-2xl">{subjectName}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-1xl">
          {' '}
          Her skal fagnavnet komme
        </CardDescription>
      </CardContent>
    </Card>
  );
};

export default SubjectCard;
