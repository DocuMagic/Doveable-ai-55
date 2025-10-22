
import React from 'react';
import type { User } from '../types';
import Header from './Header';
import AIBuilder from './AIBuilder';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header user={user} onLogout={onLogout} />
      <main className="flex-1 overflow-hidden">
        <AIBuilder />
      </main>
    </div>
  );
};

export default Dashboard;
