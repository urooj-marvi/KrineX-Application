import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Login from './components/Login'
import Register from './components/Register'
import FactoryDashboard from './components/FactoryDashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      // Navigate to appropriate dashboard based on role
      if (userData.role === 'factory-manager') {
        setCurrentPage('factory-dashboard');
      }
    }
  }, []);

  const handleLogin = (role, userData) => {
    setUser(userData);
    if (role === 'factory-manager') {
      setCurrentPage('factory-dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'login':
        return <Login onNavigate={setCurrentPage} onLogin={handleLogin} />;
      case 'register':
        return <Register onNavigate={setCurrentPage} />;
      case 'factory-dashboard':
        return <FactoryDashboard user={user} onLogout={handleLogout} />;
      default:
        return (
          <>
            <Navbar onNavigate={setCurrentPage} />
            <Hero />
            <About />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  )
}

export default App
