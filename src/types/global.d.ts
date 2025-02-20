import { FileObject } from '@supabase/storage-js';

interface FileObjectWithFavorite extends FileObject {
  isFavorited: boolean;
  course: string;
}
