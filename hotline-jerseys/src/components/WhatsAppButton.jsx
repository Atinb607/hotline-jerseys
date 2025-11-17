import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

export default function WhatsAppButton({ message }) {
  const phone = "919876543210"; // Replace with your actual WhatsApp number
  const text = encodeURIComponent(message || "Hi! I'm interested in your jerseys.");
  const whatsappURL = `https://chat.whatsapp.com/FYf6NC6g0sCEXDQAlFSJQT?phone=${phone}&text=${text}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="Chat on WhatsApp"
    >
      <div className="whatsapp-icon">
        <FaWhatsapp />
      </div>
      <span className="whatsapp-text">Chat with us</span>
    </a>
  );
}
