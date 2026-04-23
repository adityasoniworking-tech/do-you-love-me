import React, { useEffect } from 'react';

const Poetry = () => {
  useEffect(() => {
    const audio = new Audio('/hamari_adhuri_kahani.mp3');
    audio.loop = true;
    audio.play().catch(e => console.log("Audio play failed, user interaction might be needed:", e));
    
    return () => {
      audio.pause();
    };
  }, []);

  return (
    <div 
      className="page-container" 
      style={{ backgroundImage: "url('https://thumbs.dreamstime.com/b/heart-break-heartbroken-young-man-sitting-outdoors-feeling-sad-image-young-male-paerson-sitting-outdoors-hood-over-head-195708452.jpg')" }}
    >
      <div className="glass-card">
        <h1>Try Kar Ke Dekh!</h1>
        <p className="poetry-text">You are my life...💔</p>
        <p className="poetry-text">
          "Tere bina adhura sa lagta hai,<br />
          Jaise raat bina chand adhuri ho..."
        </p>
      </div>
    </div>
  );
};

export default Poetry;
