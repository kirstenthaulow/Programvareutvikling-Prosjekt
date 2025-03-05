import supabase from './supabase';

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

export { toggleFavorite };
