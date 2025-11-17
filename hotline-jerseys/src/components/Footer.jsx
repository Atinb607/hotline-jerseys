import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer Top Section */}
        <div className="footer-top">
          {/* Column 1 - About */}
          <div className="footer-column">
            <h3 className="footer-title">About Hotline</h3>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          {/* Column 2 - Shop */}
          <div className="footer-column">
            <h3 className="footer-title">Shop</h3>
            <ul className="footer-list">
              <li><Link to="/fan-jerseys">Fan Jerseys</Link></li>
              <li><Link to="/player-jerseys">Player Jerseys</Link></li>
              <li><Link to="/retro-collection">Retro Collection</Link></li>
              <li><Link to="/national-teams">National Teams</Link></li>
            </ul>
          </div>

          {/* Column 3 - Support */}
          <div className="footer-column">
            <h3 className="footer-title">Support</h3>
            <ul className="footer-list">
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns & Exchanges</Link></li>
              <li><Link to="/size-guide">Size Guide</Link></li>
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div className="footer-column">
            <h3 className="footer-title">Legal</h3>
            <ul className="footer-list">
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><Link to="/cookie-policy">Cookie Policy</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
            </ul>
          </div>

          {/* Column 5 - Connect */}
          <div className="footer-column">
            <h3 className="footer-title">Connect</h3>
            <p className="footer-description">Follow us on social media for exclusive updates and offers.</p>
            <div className="social-icons-compact">
              <a href="https://www.instagram.com/p/DQ6avh_iVk5/?igsh=MXc4aXgwMXl6am9jaA==" target="_blank" rel="noopener noreferrer" className="social-link-compact instagram">
                <FaInstagram />
              </a>
              <a href="https://chat.whatsapp.com/FYf6NC6g0sCEXDQAlFSJQT" target="_blank" rel="noopener noreferrer" className="social-link-compact whatsapp">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; {currentYear} <span>Hotline Jerseys</span>. All rights reserved.
            </p>
            <p className="footer-credits">
              Designed with <span>❤️</span> for passionate football fans worldwide.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
