import React from 'react';
import './Logo.css';

const Logo = ({ size = 'medium' }) => {
  return (
    <div className={`logo logo-${size}`}>
      <img 
        src="https://via.placeholder.com/150x50/4CAF50/FFFFFF?text=FarmDirect" 
        alt="FarmDirect " 
        className="logo-img"
      />
    </div>
  );
};

export default Logo;
