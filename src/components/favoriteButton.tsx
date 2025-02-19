import supabase from '../supabase';
import { useParams } from 'react-router-dom';

function favoriteButton(){

    async function handleFavorite() {
        const { course, note } = useParams<{ course: string, note: string }>();

        const { data, error } = await supabase.from('Favorites')
        .insert(
                {
                    //
                    //TODO:
                    // Gather the user id for the current session and insert in the table
                    //
                    user_id: supabase.auth.user().id,

                    //
                    //TODO:
                    //Collect the product id,
                    //This is done by using the parameters of the object to collect the object
                    //And if we have the object we have its id, we insert it into the table.
                    //
                    product_id: supabase.storage

                    //
                    //TODO:
                    //Later we will add a page where all our favorites are shown
                    //it will simply iterate through the subjects
                    //matching the user id with the favorites.
                    //then displaying them in order they were collected
                    //
                }
         )
    }

    return (
    <div>
        <label>
            <input type="checkbox" onClick={handleFavorite}>
        </label>
    </div>
    )
}
