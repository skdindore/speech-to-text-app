import React from 'react';
import { Heart, Code } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="company-info">
            <h4>LogsBee Infotech Pvt Ltd</h4>
            <p>Innovative solutions for modern businesses</p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h5>Product</h5>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#demo">Demo</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h5>Company</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h5>Support</h5>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#status">Status</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>
                Designed and Developed with <Heart size={16} className="heart-icon" /> by{' '}
                <strong>LogsBee Infotech Pvt Ltd</strong>
              </p>
            </div>
            
            <div className="footer-meta">
              <p>
                <Code size={16} className="code-icon" />
                Built with React.js
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
