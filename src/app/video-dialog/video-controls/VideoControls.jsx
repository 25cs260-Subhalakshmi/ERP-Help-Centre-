"use client";

import { useRef, useState } from "react";
import styles from "./VideoControls.module.css";

export default function VideoControls({ videoUrl }) {
    const videoRef = useRef(null);

    const [error, setError] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = async () => {
        if (!videoRef.current) return;

        try {
            await videoRef.current.play();
            setError(false);
        } catch {
            setError(true);
        }
    };

    const handlePause = () => {
        videoRef.current?.pause();
    };

    return (
        <div className={styles.videoSection}>

            <div className={styles.videoLabel}>
                OZOTEC EV • PRODUCT WALKTHROUGH
            </div>

            <div className={styles.videoWrapper}>

                {videoUrl ? (
                    <video
                        ref={videoRef}
                        className={styles.videoPlayer}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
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
                    Unable to load the tutorial video.
                    Please check the video URL.
                </p>
            )}

            <div className={styles.videoHint}>
                Press play to watch the walkthrough.
                Follow the written guidelines below the video.
            </div>

        </div>
    );
}