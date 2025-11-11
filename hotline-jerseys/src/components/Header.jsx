import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom"; // or use <a> tag if not using React Router
import gsap from "gsap";
import "./Header.css";

export default function Header() {
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <header className="main-header" ref={headerRef}>
      <Link to="/" className="header-blur">
        <h1>HOTLINE JERSEYS</h1>
      </Link>
    </header>
  );
}
