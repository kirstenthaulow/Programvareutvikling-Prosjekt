import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Note } from './types/global';
import { getMostFavoritedCourse, getRecommendations } from './utils/favorites';
import Heart from './components/Heart';
import Header from './components/Header';

const index = () => {
    const [note, setNote] = useState<Note[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRecommendedItems = async () => {
            const mostFavoritedCourse = await getMostFavoritedCourse();
            if (mostFavoritedCourse != null) {
                const recommendedItems = await getRecommendations(mostFavoritedCourse);
                setNote(recommendedItems.map((file) => (
                ...file,
                course_id: "fuck"
                )));
            }

        };

        fetchRecommendedItems();
    }, []);

    return (
        <>
            <Header />
            <div className="profile-container">
                <h1>Recommendations</h1>
                <div className="notesList">
                    {note.map((note, index) => (
                        <div
                            key={index}
                            className="subject"
                            onClick={() => navigate(`/${note.category}/${item.name}`)}
                        >
                            <Heart
                                isFavorited={note.liked}
                                course={note.course}
                                file={item.name}
                                onToggle={(isFavorited) => {
                                    setItems((prevItems) =>
                                        prevItems.map((i) =>
                                            i.name === item.name ? { ...i, liked: isFavorited } : i
                                        )
                                    );
                                }}
                            />
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default index;
