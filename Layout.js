import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser, setCurrentUser } from '../utils/storage';
import Logo from './Logo';
import './Layout.css';

const Layout = ({ children }) => {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  if (!user) {
    return null;
  }

  const getNavItems = () => {
    if (user.role === 'admin') {
      return [
        { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/admin/users', label: 'Users', icon: '👥' },
        { path: '/admin/farmers', label: 'Farmer Approval', icon: '✅' },
        { path: '/admin/products', label: 'Products', icon: '📦' },
        { path: '/admin/orders', label: 'Orders', icon: '🛒' },
        { path: '/admin/reports', label: 'Reports', icon: '📝' }
      ];
    } else if (user.role === 'farmer') {
      return [
        { path: '/farmer/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/farmer/profile', label: 'Profile', icon: '👤' },
        { path: '/farmer/products', label: 'Products', icon: '📦' },
        { path: '/farmer/orders', label: 'Orders', icon: '🛒' },
        { path: '/farmer/report-issue', label: 'Report Issue', icon: '📝' }
      ];
    } else if (user.role === 'consumer') {
      return [
        { path: '/consumer/dashboard', label: 'Products', icon: '🛍️' },
        { path: '/consumer/profile', label: 'Profile', icon: '👤' },
        { path: '/consumer/cart', label: 'Cart', icon: '🛒' },
        { path: '/consumer/orders', label: 'Orders', icon: '📋' },
        { path: '/consumer/report-issue', label: 'Report Issue', icon: '📝' }
      ];
    }
    return [];
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <Link to={`/${user.role}/dashboard`} className="nav-logo">
            <Logo size="medium" />
          </Link>
          
          <div className="nav-menu">
            {getNavItems().map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="nav-user">
            <span className="user-name">{user.name}</span>
            <span className="user-role">{user.role}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
