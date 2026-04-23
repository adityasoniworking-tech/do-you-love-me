import React, { useEffect } from 'react';

const Surprise = () => {
  useEffect(() => {
    const audio = new Audio('/i_love_u.mp3');
    audio.loop = true;
    audio.play().catch(e => console.log("Audio play failed, user interaction might be needed:", e));
    
    return () => {
      audio.pause();
    };
  }, []);

  return (
    <div 
      className="page-container" 
      style={{ backgroundImage: "url('https://t3.ftcdn.net/jpg/04/61/25/74/360_F_461257413_wwWhizcN09knu82xoDdcXtEbR0mHFqHt.jpg')" }}
    >
      <div className="glass-card">
        <h1 style={{ animation: 'fadeIn 2s ease-in-out' }}>I Love You ❤️</h1>
        <div className="floating-heart">💖</div>
      </div>
    </div>
  );
};

export default Surprise;
