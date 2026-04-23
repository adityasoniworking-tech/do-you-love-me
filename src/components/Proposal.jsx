import React from 'react';
import { useNavigate } from 'react-router-dom';

const Proposal = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="page-container" 
      style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Srtk1kh0yH_0oOtsvWHb8hYen_P4R2sY5A&s')" }}
    >
      <div className="glass-card">
        <h1>Will You Be Part Of My Life? 💍</h1>
        <div onClick={() => navigate('/surprise')}>
          <img 
            className="ring-img" 
            src="https://t3.ftcdn.net/jpg/05/64/35/80/360_F_564358021_KBRaemBSj9FGjZlupRQsloTJIMo1MATC.jpg" 
            alt="Ring" 
          />
        </div>
        <p className="message">✨ If you accept my proposal, click on the ring to get a surprise! ✨</p>
      </div>
    </div>
  );
};

export default Proposal;
