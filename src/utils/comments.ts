import supabase from './supabase';

async function getComments(product_id: string) {
  const { data, error } = await supabase
    .from('Comments')
    .select('comment')
    .eq('product_id', product_id);

  if (error) {
    throw new Error(`Error fetching comments: ${error.message}`);
  }

  return data;
}

export { getComments as getFileComments };
