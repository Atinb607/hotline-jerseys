import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import "./Header.css";

export default function Header() {
  const headerRef = useRef(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initial fade-in animation
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.2 }
    );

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
    <header className="main-header" ref={headerRef}>
      <Link to="/" className={`header-blur ${isDark ? 'header-dark' : ''}`}>
        <h1>HOTLINE JERSEYS</h1>
      </Link>
    </header>
  );
}
