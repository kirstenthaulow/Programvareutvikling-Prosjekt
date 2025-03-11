import supabase from './supabase';

async function getComments(product_id: string) {
  const { data, error } = await supabase
    .from('Comments')
    .select('*')
    .eq('product_id', product_id);

  if (error) {
    throw new Error(`Error fetching comments: ${error.message}`);
  }

  return data;
}

async function addComment(product_id: string, comment: string) {
  const user = await supabase.auth.getUser();
  const userId = user.data.user?.id;
  if (!userId) {
    console.error('No user ID');
    return;
  }

  const { data, error } = await supabase
    .from('Comments')
    .insert([{ author_id: userId, product_id: product_id, comment: comment }]);

  if (error) {
    throw new Error(`Error adding comment: ${error.message}`);
  }

  return data;
}

async function deleteComment(comment_id: string) {
  const { error } = await supabase
    .from('Comments')
    .delete()
    .eq('id', comment_id);
  if (error) {
    throw new Error(`Error deleting comment: ${error.message}`);
  }
}

export { getComments, addComment, deleteComment };
