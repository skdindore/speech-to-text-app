import React, { useState, useRef, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import SpeechToText from './SpeechToText';
import UserProfile from './UserProfile';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [showUserProfile, setShowUserProfile] = useState(false);

  return (
    <div className="dashboard">
      <Header 
        user={user} 
        onUserProfileClick={() => setShowUserProfile(true)}
      />
      
      <main className="main-content">
        <SpeechToText />
      </main>
      
      <Footer />
      
      {showUserProfile && (
        <UserProfile 
          user={user} 
          onClose={() => setShowUserProfile(false)}
          onLogout={onLogout}
        />
      )}
    </div>
  );
};

export default Dashboard;
