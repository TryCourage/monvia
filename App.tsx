import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (login: string, heslo: string): boolean => {
    if (login === 'admin' && heslo === 'admin') {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <main className="relative w-screen h-screen animated-gradient font-sans text-white overflow-hidden">
      {/* Container for Login Page with transition */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          !isLoggedIn ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <LoginPage onLogin={handleLogin} />
      </div>

      {/* Container for Dashboard Page with transition */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          isLoggedIn ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <DashboardPage onLogout={handleLogout} />
      </div>
    </main>
  );
};

export default App;