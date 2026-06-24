import { useState } from 'react';
import Auth from './Auth';
import Blog from './Blog';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleLogout = () => {
    localStorage.clear();
    setToken('');
  };

  return (
    <div>
      {token ? (
        <Blog token={token} handleLogout={handleLogout} />
      ) : (
        <Auth setToken={setToken} />
      )}
    </div>
  );
}