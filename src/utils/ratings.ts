import { Rating } from '@/types/global';
import supabase from './supabase';

async function getRatings(product_id: string) {
  const { data, error } = await supabase
    .from('Ratings')
    .select('*')
    .eq('product_id', product_id);

  if (error) {
    throw new Error(`Error fetching ratings: ${error.message}`);
  }

  return data;
}

async function addRating(product_id: string, rating: number, comment: string) {
  const user = await supabase.auth.getUser();
  const userId = user.data.user?.id;
  if (!userId) {
    console.error('No user ID');
    return;
  }

  const { data, error } = await supabase.from('Ratings').insert([
    {
      product_id: product_id,
      rating: rating,
      comment: comment,
    },
  ]);

  if (error) {
    throw new Error(`Error adding rating: ${error.message}`);
  }

  return data;
}

async function deleteRating(rating_id: string) {
  const { error } = await supabase.from('Ratings').delete().eq('id', rating_id);
  if (error) {
    throw new Error(`Error deleting rating: ${error.message}`);
  }
}

async function averageRating(product_id: string) {
  const ratings = await getRatings(product_id);
  const total = ratings.reduce(
    (acc: number, rating: Rating) => acc + rating.rating,
    0
  );
  return total / ratings.length;
}

export { getRatings, addRating, deleteRating, averageRating };
