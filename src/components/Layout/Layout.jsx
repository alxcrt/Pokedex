import React from 'react';

import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="app-wrapper">
      <div className="content-wrapper">
        {children}
        <footer className="made-by">
          Made by <a href="https://alexcretu.com">Alex Cretu</a>
        </footer>
      </div>
    </div>
  );
}
