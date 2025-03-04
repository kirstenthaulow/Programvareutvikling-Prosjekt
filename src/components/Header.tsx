import './Header.css';
import { useNavigate } from 'react-router-dom';
import { Home, Heart } from 'lucide-react';
import ProfileButton from './ProfileButton';

function Header() {
  const navigate = useNavigate();

  return (
    <nav>
      {/* <button id="homeButton" onClick={() => navigate('/courcesPage')}>
        <Home size={30} />{' '}
      </button>
      <button className="favButton" onClick={() => navigate('/favorites')}>
        {' '}
        <Heart size={20} id="star" /> Favorites{' '}
      </button>
      <ProfileButton /> */}
    </nav>
  );
}

export default Header;
