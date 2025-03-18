import { FileObject } from '@supabase/storage-js';
import supabase, { getUser, getFiles } from './supabase';

async function getGroup(group_id) {

}
async function getGroupNotes(course_id: string) {
  const { data, error } = await supabase
    .from('GroupNote')
    .select('*')
    .eq('group_id', group_id)
    ;
  if (error) {
    console.error('Error fetching files:', error);
    return [];
  }
  return data.map((file: FileObject) => ({
    ...file,
    course_id,
  }));
}


