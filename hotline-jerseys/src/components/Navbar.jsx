import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button (only shows when menu is closed) */}
      {!open && (
        <div
          className="nav-fab glass"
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
        <div className="nav-menu glass">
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
          <Link to="/shop-by-national-team" onClick={() => setOpen(false)}>
            Shop by National Team
          </Link>
          
          {/* Close button as last option */}
          <div className="menu-close-btn" onClick={() => setOpen(false)}>
            <div className="close-icon">
              <span></span>
              <span></span>
            </div>
            <span className="close-text">Close</span>
          </div>
        </div>
      )}
    </>
  );
}
