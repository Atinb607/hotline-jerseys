import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Scroll listener to change color based on background
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Change to dark when scrolled past 80vh (into featured section)
      if (scrollY > window.innerHeight * 0.8) {
        setIsDark(true);
      } else {
        setIsDark(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Hamburger Button (only shows when menu is closed) */}
      {!open && (
        <div 
          className={`nav-fab glass ${isDark ? 'nav-dark' : ''}`}
          onClick={() => setOpen(true)}
        >
          <div className="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}

      {/* Expanded Menu */}
      {open && (
        <nav className={`nav-menu glass ${isDark ? 'nav-dark' : ''}`}>
          <Link to="/fan-jerseys" onClick={() => setOpen(false)}>
            Fan Jerseys
          </Link>
          <Link to="/player-jerseys" onClick={() => setOpen(false)}>
            Player Jerseys
          </Link>
          <Link to="/retro-collection" onClick={() => setOpen(false)}>
            Retro Collection
          </Link>
          <Link to="/shop-by-club" onClick={() => setOpen(false)}>
            Shop by Club
          </Link>
          <Link to="/national-teams" onClick={() => setOpen(false)}>
            National Teams
          </Link>
          <Link to="/about" onClick={() => setOpen(false)}>
            About
          </Link>

          {/* Close button at bottom */}
          <div className="menu-close-btn" onClick={() => setOpen(false)}>
            <span className="close-text">Close</span>
            <div className="close-icon">
              <span></span>
              <span></span>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
