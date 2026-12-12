"use client";

import styles from "./VideoDialogUI.module.css";

export default function VideoDialogUI({
    title = "Tutorial",
    date = "12 Dec 2026",
    steps = [],
    note = "Available actions depend on your assigned permissions.",
    videoPlayer,
    onClose
}) {
    return (
        <div
            className={styles.backdrop}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose?.();
                }
            }}
        >

            <div
                className={styles.dialog}
                role="dialog"
                aria-modal="true"
                aria-labelledby="tutorial-title"
            >

                <div className={styles.header}>

                    <div>
                        <h2 id="tutorial-title">{title}</h2>
                        <div className={styles.date}>{date}</div>
                    </div>

                    <button
                        className={styles.close}
                        onClick={onClose}
                        aria-label="Close tutorial"
                    >
                        ×
                    </button>

                </div>

                <div className={styles.videoArea}>
                    {videoPlayer}
                </div>

                <h3 className={styles.heading}>
                    How to use this update
                </h3>

                <div className={styles.steps}>
                    {steps.map((step, index) => (
                        <div className={styles.step} key={index}>
                            <span>{step}</span>
                        </div>
                    ))}
                </div>

                <div className={styles.note}>
                    {note}
                </div>

            </div>

        </div>
    );
}