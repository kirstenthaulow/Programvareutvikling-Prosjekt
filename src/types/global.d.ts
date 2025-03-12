import { FileObject } from '@supabase/storage-js';

interface FileObjectWithFavorite extends FileObject {
  isFavorited: boolean;
  course_id: string;
  averageRating?: number;
}

interface Favorite extends FileObject {
  user_id: string;
  product_id: string;
  course_id: string;
}
interface Note extends FileObject {
  course_id: string;
}
interface Comment extends FileObject {
  id: string;
  author_id: string;
  comment: string;
  created_at: string;
}

interface Rating extends Comment {
  rating: number;
}
