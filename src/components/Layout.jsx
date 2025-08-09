// src/components/Layout.jsx
import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children, deliveryPerson, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar deliveryPerson={deliveryPerson} onLogout={onLogout} />
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

export default Layout;