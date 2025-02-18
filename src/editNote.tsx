import supabase from './supabase';
import { useParams } from 'react-router-dom';

function EditNote() {
  const { course } = useParams<{ course: string }>();
  const { file } = useParams<{ file: string }>();

    
    async function deleteUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.error('Error fetching user:', error);
      } else {
        console.log('User data:', data);
        console.log('User ID:', data?.user.id);
      }
    }

    console.log(course);
    console.log(file);
    
    return (
        <div>
            <h1>FileMod</h1>
            <button onClick={deleteUser}>Delete user</button>
        </div>
    );
}

export default EditNote;

