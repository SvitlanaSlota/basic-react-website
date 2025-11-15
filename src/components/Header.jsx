import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-logo-title">
        <span className="header-logo">LOGO</span>
        <span className="header-title">Blog name</span>
      </div>
      
      <nav>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;