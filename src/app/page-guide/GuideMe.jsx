"use client";

import { useEffect, useState } from "react";
import "./GuideMe.css";

export default function GuideMe({ title = "", text = "", image = "", children }) {
  const [open, setOpen] = useState(false);

  // Esc press panna close aagum
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Help icon: admin enga venumnaalum place pannalam */}
      <button
        type="button"
        className="guideme-icon"
        aria-label="Guide me"
        onClick={() => setOpen(true)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      </button>

      {/* Centered box */}
      {open && (
        <div className="guideme-backdrop" onClick={() => setOpen(false)}>
          <div
            className="guideme-box"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="guideme-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            {image && <img className="guideme-image" src={image} alt={title || "Guide"} />}
            {title && <h3 className="guideme-title">{title}</h3>}
            {text && <p className="guideme-text">{text}</p>}
            {children}
          </div>
        </div>
      )}
    </>
  );
}