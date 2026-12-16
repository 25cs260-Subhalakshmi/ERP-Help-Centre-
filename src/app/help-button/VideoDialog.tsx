
"use client";

import { useEffect } from "react";
import { X, PlayCircle } from "lucide-react";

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

  // Use the default video when no videoSrc is provided
  const videoSource =
    update.videoSrc ||
    "/videos/ozotec_login_policies_new_update_demo.mp4";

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

        {/* VIDEO PLAYER */}

        <div className="video-frame">
          <video
            key={videoSource}
            controls
            playsInline
            preload="metadata"
            className="instruction-video"
          >
            <source
              src={videoSource}
              type="video/mp4"
            />
            Your browser does not support embedded videos.
          </video>
        </div>

      </section>
    </div>
  );
}
