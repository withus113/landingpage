import { CircleUser, Link, Camera } from 'lucide-react';
import logo from '../assets/logo.png';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <img src={logo} alt="Logo" className="logo-img" />
          </a>
          <p>Building high-performance digital experiences that drive growth.</p>
          <div className="social-links">
            <a href="#" className="footer-social-link"><CircleUser size={18} /> Profile</a>
            <a href="#" className="footer-social-link"><Link size={18} /> Projects</a>
            <a href="#" className="footer-social-link"><Camera size={18} /> Instagram</a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Legal</h3>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SKILLFLOW. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
