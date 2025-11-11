import React, { useRef, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import gsap from "gsap";

export default function JerseyCard({ item }) {
  const cardRef = useRef();

  useEffect(() => {
    // subtle entrance animation when card mounts
    gsap.fromTo(
      cardRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <article className="jersey-card" ref={cardRef}>
      <div className="image-wrap">
        <img src={item.image} alt={item.name} loading="lazy" />
        <div className="card-overlay">
          <h3>{item.name}</h3>
          <p className="sub">{item.category} • {item.type}</p>
          <div className="price">₹{item.price}</div>
          <a
            className="inquire-btn"
            href={`https://wa.me/919876543210?text=${encodeURIComponent(
              `Hi, I want to enquire about ${item.name}`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
