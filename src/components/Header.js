import React from 'react';

const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">🔍</div>
            <div className="logo-text">Fake News Detector</div>
          </div>
          <div className="tagline">Using NLP to identify misinformation</div>
        </div>
      </div>
    </header>
  );
};

export default Header;