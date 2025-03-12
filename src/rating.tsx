import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from './components/Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

function Rating() {
  const { course: courseName, file: fileName } = useParams<{
    course: string;
    file: string;
  }>();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);

  const handleStarClick = (star: number) => {
    setRating(star);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <div className="flex flex-1 justify-center items-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
            <h1 className="text-2xl font-bold mb-4">Rate the Note</h1>
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className={`text-2xl ${
                    star <= rating ? 'text-yellow-500' : 'text-gray-400'
                  }`}
                  onClick={() => handleStarClick(star)}
                >
                  ★
                </button>
              ))}
            </div>
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Submit Rating
            </button>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default Rating;
