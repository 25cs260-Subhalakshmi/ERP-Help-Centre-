"use client";

import { useEffect, useState } from "react";
import "./HelpIcon.css";

export default function HelpIcon({
  title = "Help",
  content = "",
  isAdmin = false,
  onSave,
}) {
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
      console.error("Unable to save help content:", error);
      alert("Unable to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // Esc press panna close aagum
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeDialog();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="help-icon"
        onClick={openDialog}
        aria-label={`Help for ${title}`}
        title={`Help for ${title}`}
      >
        ?
      </button>

      {isOpen && (
        <div className="help-overlay" onClick={closeDialog}>
          <div
            className="help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="help-header">
              <h3 id="help-title">{title}</h3>
              <button
                type="button"
                className="help-close"
                onClick={closeDialog}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {isEditing && isAdmin ? (
              <div className="help-editor">
                <label htmlFor="help-content">Enter help explanation</label>
                <textarea
                  id="help-content"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type the explanation for this feature..."
                  rows={6}
                />
                <div className="help-actions">
                  <button
                    type="button"
                    className="help-cancel"
                    onClick={() => {
                      setText(content);
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="help-save"
                    onClick={handleSave}
                    disabled={saving || !text.trim()}
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="help-body">
                <p>{content || "No help information available yet."}</p>
                {isAdmin && (
                  <button
                    type="button"
                    className="help-edit"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit explanation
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