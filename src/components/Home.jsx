import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="page-container" 
      style={{ backgroundImage: "url('https://i.pinimg.com/736x/c2/c6/33/c2c6333b701c53c1522e0bd09ee4123f.jpg')" }}
    >
      <div className="glass-card">
        <h1>Do You Love Me? ❤️</h1>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => navigate('/proposal')}>Yes ❤️</button>
          <button className="btn btn-secondary" onClick={() => navigate('/poetry')}>No 💔</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
