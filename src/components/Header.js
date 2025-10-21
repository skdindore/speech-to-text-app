import React, { useState } from 'react';
import { Menu, X, User, Users, Info, HelpCircle, Mic } from 'lucide-react';
import './Header.css';

const Header = ({ user, onUserProfileClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const menuItems = [
    { id: 'users', label: 'Users', icon: Users },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'help', label: 'Help', icon: HelpCircle }
  ];

  const handleMenuClick = (menuId) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Mic className="logo-icon" />
          <span className="logo-text">SpeechToText</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.id)}
              >
                <IconComponent size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="user-section">
          <button 
            className="user-profile-btn"
            onClick={onUserProfileClick}
          >
            <User size={20} />
            <span className="user-name">{user.name}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                className="mobile-nav-item"
                onClick={() => handleMenuClick(item.id)}
              >
                <IconComponent size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Menu Content */}
      {activeMenu && (
        <div className="menu-content">
          {activeMenu === 'users' && (
            <div className="menu-panel">
              <h3>Users</h3>
              <p>Manage user accounts and permissions</p>
            </div>
          )}
          {activeMenu === 'about' && (
            <div className="menu-panel">
              <h3>About Us</h3>
              <p>Learn more about our company and mission</p>
            </div>
          )}
          {activeMenu === 'help' && (
            <div className="menu-panel">
              <h3>Help & Support</h3>
              <p>Get help with using the application</p>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
