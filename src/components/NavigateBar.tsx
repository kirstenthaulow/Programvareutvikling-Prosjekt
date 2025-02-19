import './NavigateBar.css';
import { useNavigate } from 'react-router-dom';
import { Home, Star } from 'lucide-react';
import ProfileButton from './ProfileButton';

function NavigateBar() {
  const navigate = useNavigate();

  return (
    <nav>
      <button id="homeButton" onClick={() => navigate('/courcesPage')}>
        <Home size={30} />{' '}
      </button>
      <button className="favButton" onClick={() => navigate('/courcesPage')}>
        {' '}
        <Star size={20} id="star" /> Favorites{' '}
      </button>
      <ProfileButton />
    </nav>
  );
}

export default NavigateBar;
