import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../../styles/components/users/Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if token exists
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-title" onClick={() => navigate('/')}>
        My Website
      </div>
      <div className="header-buttons">
        {isLoggedIn ? (
          <button className="btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <button className="btn login-btn" onClick={() => navigate('/login')}>Login</button>
            <button className="btn signup-btn" onClick={() => navigate('/signup')}>Signup</button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
