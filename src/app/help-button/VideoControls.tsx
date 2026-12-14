"use client";

import { useState } from "react";
import styles from "./VideoControls.module.css";

interface VideoControlsProps {
  videoUrl?: string;
}

export default function VideoControls({ videoUrl }: VideoControlsProps) {
  const [error, setError] = useState<boolean>(false);

  return (
    <div className={styles.videoSection}>
      <div className={styles.videoLabel}>
        OZOTEC EV • PRODUCT WALKTHROUGH
      </div>

      <div className={styles.videoWrapper}>
        {videoUrl ? (
          <video
            className={styles.videoPlayer}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setError(false)}
            onError={() => setError(true)}
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.playIcon}>▶</span>
            <span>Tutorial video placeholder</span>
          </div>
        )}
      </div>

      {error && (
        <p className={styles.error}>
          Unable to load the tutorial video. Please check the video URL.
        </p>
      )}

      <div className={styles.videoHint}>
        Press play to watch the walkthrough. Follow the written guidelines
        below the video.
      </div>
    </div>
  );
}