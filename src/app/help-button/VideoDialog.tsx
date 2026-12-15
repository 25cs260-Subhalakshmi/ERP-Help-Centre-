
"use client";

import { useEffect } from "react";
import { X, PlayCircle, ClipboardList } from "lucide-react";

export type UpdateItem = {
  version: string;
  date: string;
  title: string;
  summary: string;
  videoSrc?: string;
  steps: string[];
};

type VideoDialogProps = {
  update: UpdateItem | null;
  onClose: () => void;
};

export default function VideoDialog({
  update,
  onClose
}: VideoDialogProps) {
  useEffect(() => {
    if (!update) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [update, onClose]);

  if (!update) return null;

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="video-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-title"
      >
        <header className="dialog-header">
          <div>
            <p className="eyebrow">PRODUCT UPDATE · WALKTHROUGH</p>

            <h2 id="update-title">{update.title}</h2>

            <p className="dialog-subtitle">
              {update.version} · {update.date}
            </p>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </header>

        <div className="video-frame">
          {update.videoSrc ? (
            <video
              controls
              preload="metadata"
              className="instruction-video"
            >
              <source src={update.videoSrc} type="video/mp4" />
              Your browser does not support embedded videos.
            </video>
          ) : (
            <div className="video-placeholder">
              <PlayCircle size={54} />

              <strong>Instruction video goes here</strong>

              <span>
                Add your MP4 file under public/videos/ and configure
                the videoSrc property.
              </span>
            </div>
          )}
        </div>

        <p className="video-caption">
          Watch the walkthrough and follow the instructions below.
        </p>

        <div className="instruction-section">
          <h3>
            <ClipboardList size={18} />
            How to use this update
          </h3>

          <ol className="instruction-steps">
            {update.steps.map((step, index) => (
              <li key={`${update.version}-${index}`}>
                <span>{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="video-dialog-footer">
          <button className="button-primary" onClick={onClose}>
            Got it
          </button>
        </div>
      </section>
    </div>
  );
}
