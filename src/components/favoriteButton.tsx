import supabase from '../supabase';
import { useParams } from 'react-router-dom';

function FavoriteButton(){
    const { course } = useParams<{ course: string }>();

    async function handleFavorite() {

        const { data, error } = await supabase.from('Favorites')
        .insert(
                {
                    //
                    //TODO:
                    // Gather the user id for the current session and insert in the table
                    //
                    user_id: (await supabase.auth.getUser()).data.user?.id,

                    //
                    //TODO:
                    //Collect the product id,
                    //This is done by using the parameters of the object to collect the object
                    //And if we have the object we have its id, we insert it into the table.
                    //
                    product_id: (await supabase.storage.from("Notater").info(`${course}/${file}`)).data?.id

                    //
                    //TODO:
                    //Later we will add a page where all our favorites are shown
                    //it will simply iterate through the subjects
                    //matching the user id with the favorites.
                    //then displaying them in order they were collected
                    //
                }
         )
        
        if (error) {
            console.error('Error inserting favorite:', error);
        } else {
            console.log('Favorite inserted:', data);
        }
    }

    return (
        <div>
            <label>
                <input type="checkbox" onClick={handleFavorite}></input>
            </label>
        </div>
    )
}
