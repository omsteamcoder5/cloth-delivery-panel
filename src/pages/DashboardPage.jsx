import { useState } from 'react';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';

export default function DashboardPage({ deliveryPerson, onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar deliveryPerson={deliveryPerson} onLogout={onLogout} />
      <Dashboard deliveryPerson={deliveryPerson} />
    </div>
  );
}