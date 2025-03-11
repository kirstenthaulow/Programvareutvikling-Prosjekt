import { Favorite, FileObjectWithFavorite, Note} from '@/types/global';
import supabase, { getFileByID, getFiles } from './supabase';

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

// Get course with the most favorited files
async function getMostFavoritedCourse() {
  const favorited = await _getFavorited();
  if (favorited.length === 0) {
    return null;
  }
  const courseCounts = favorited.reduce((acc: Record<string, number>, file) => {
    acc[file.course_id] = acc[file.course_id] ? acc[file.course_id] + 1 : 1;
    return acc;
  }, {});

  const course = Object.entries(courseCounts).reduce(
    (a, b) => (a[1] > b[1] ? a : b),
    ['', 0]
  )[0];

  return course;
}

// Toggle the favorite status of a file
const toggleFavorite = async (file: FileObjectWithFavorite) => {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;

    if (userId && file.id) {
      if (file.isFavorited) {
        const { error } = await supabase
          .from('Favorites')
          .delete()
          .eq('user_id', userId)
          .eq('product_id', file.id);

        if (error) {
          console.error('Error deleting favorite:', error);
        }
      } else {
        const { error } = await supabase.from('Favorites').insert({
          user_id: userId,
          product_id: file.id,
          course_id: file.course_id,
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

async function getRecommendations(course: string) {
    const files = await getFiles(course);
    const favoritedFiles = await getFavorited();
    const favoritedFilesId = favoritedFiles.map((favorite: Note) => (favorite.product_id));
    const filteredFiles = files.filter((f) => !favoritedFilesId.includes(f.id));

    return filteredFiles;

}
export { toggleFavorite, getFavorited, getMostFavoritedCourse, getRecommendations};
