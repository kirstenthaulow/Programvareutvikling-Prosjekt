import { FileObject } from '@supabase/storage-js';

interface FileObjectWithFavorite extends FileObject {
    isFavorited: boolean;
    course_id: string;
}

interface Favorite extends FileObject {
    user_id: string;
    product_id: string;
    course_id: string;
}
interface Note extends FileObject {
    product_id: string;
    course_id: string;
}
interface Comment extends FileObject {
    author_id: string;
    comment: string;
    created_at: string;
    id: string;
}
