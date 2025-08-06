import React from 'react';

const Header = ({ title }) => {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>Use React Developer Tools to debug this application</p>
    </header>
  );
};

export default Header;
