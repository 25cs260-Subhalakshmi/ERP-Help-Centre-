"use client";

import { useEffect, useState } from "react";
import "./GuideMe.css";

interface GuideMeProps {
  title: string;
  content: string;
  image?: string; // optional: /help/xxx.png
  isAdmin?: boolean; // true na Edit button varum
  onSave?: (newContent: string) => Promise<void> | void; // admin Save click panna
}

export default function GuideMe({
  title,
  content,
  image,
  isAdmin = false,
  onSave,
}: GuideMeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(content);
  const [saving, setSaving] = useState(false);

  function openDialog() {
    setText(content);
    setIsEditing(false);
    setIsOpen(true);
  }

  function closeDialog() {
    setIsOpen(false);
    setIsEditing(false);
  }

  async function handleSave() {
    if (!onSave) return;
    setSaving(true);
    try {
      await onSave(text);
      setIsEditing(false);
    } catch (error) {
      console.error("Unable to save guide content:", error);
      alert("Unable to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // Esc press panna close aagum
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      {/* Help icon: admin enga venumnaalum place pannalam */}
      <button
        type="button"
        className="guideme-icon"
        onClick={openDialog}
        aria-label={`Guide me: ${title}`}
        title={`Guide me: ${title}`}
      >
        ?
      </button>

      {/* Centered box */}
      {isOpen && (
        <div className="guideme-overlay" onClick={closeDialog}>
          <div
            className="guideme-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guideme-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="guideme-header">
              <h3 id="guideme-title">{title}</h3>
              <button
                type="button"
                className="guideme-close"
                onClick={closeDialog}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {isEditing && isAdmin ? (
              <div className="guideme-editor">
                <label htmlFor="guideme-content">Enter guide text</label>
                <textarea
                  id="guideme-content"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type the explanation for this feature..."
                  rows={6}
                />
                <div className="guideme-actions">
                  <button
                    type="button"
                    className="guideme-cancel"
                    onClick={() => {
                      setText(content);
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="guideme-save"
                    onClick={handleSave}
                    disabled={saving || !text.trim()}
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="guideme-body">
                {image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="guideme-image" src={image} alt={title} />
                )}
                <p>{content || "No guide information available yet."}</p>

                {isAdmin && (
                  <button
                    type="button"
                    className="guideme-edit"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit text
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}