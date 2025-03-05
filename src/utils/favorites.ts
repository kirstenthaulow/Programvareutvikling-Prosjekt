import { Favorite } from '@/types/global';
import supabase, { getFileByID } from './supabase';

// Get rows in the favorites table for the current user
async function _getFavorited() {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;

    if (!userId) {
      console.error('User not authenticated');
      return [];
    }

    const { data, error } = await supabase
      .from('Favorites')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      throw new Error(`Error fetching favorites: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Get the favorited files for the current user and a course
async function getFavorited() {
  const favorited = await _getFavorited();
  const files = await Promise.all(
    favorited.map(async (favorite: Favorite) => {
      const fileInfo = await getFileByID(
        favorite.course_id,
        favorite.product_id
      );
      return {
        ...favorite,
        ...fileInfo,
      };
    })
  );
  return files;
}

const toggleFavorite = async (
  isFavorited: boolean,
  course: string,
  file: string
) => {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;

    const fileInfo = await supabase.storage
      .from('Notater')
      .info(`${course}/${file}`);
    const fileId = fileInfo.data?.id;

    if (userId && fileId) {
      if (isFavorited) {
        const { error } = await supabase
          .from('Favorites')
          .delete()
          .eq('user_id', userId)
          .eq('product_id', fileId);

        if (error) {
          console.error('Error deleting favorite:', error);
        }
      } else {
        const { error } = await supabase.from('Favorites').insert({
          user_id: userId,
          product_id: fileId,
          course_id: course,
        });

        if (error) {
          console.error('Error inserting favorite:', error);
        }
      }
    }
  } catch (error) {
    console.error('Unexpected error:', error);
  }
};

export { toggleFavorite, getFavorited };
