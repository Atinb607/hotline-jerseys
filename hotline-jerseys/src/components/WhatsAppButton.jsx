import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton({ message }) {
  const phone = "919876543210"; // replace
  const text = encodeURIComponent(message || "Hi! I'm enquiring about a jersey.");
  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={20} />
      <span className="fab-text">Chat</span>
    </a>
  );
}
