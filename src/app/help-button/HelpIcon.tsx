
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Search, X, BookOpen, CircleHelp } from "lucide-react";

export type HelpEntry = {
  term: string;
  explanation: string;
};

export const helpEntries: HelpEntry[] = [
  {
    term: "Product or item",
    explanation: "The product or catalogue item to which a price record belongs."
  },
  {
    term: "Item class",
    explanation: "The category used to group an item, such as Vehicle or Item."
  },
  {
    term: "MRP",
    explanation: "Maximum Retail Price. The maximum price intended for retail sale."
  },
  {
    term: "Dealer price",
    explanation: "The price at which a dealer purchases a product from the company."
  },
  {
    term: "Sub-dealer price",
    explanation: "The price applicable when a sub-dealer purchases through a dealer."
  },
  {
    term: "Purchase price",
    explanation: "The amount the company pays its supplier to purchase the product."
  },
  {
    term: "Installation Charges",
    explanation: "The configured charge for installing a particular product."
  },
  {
    term: "Sales incentive",
    explanation: "An additional amount or percentage offered as an incentive for a sale."
  },
  {
    term: "Status",
    explanation: "Indicates whether a price record is currently active or disabled."
  },
  {
    term: "SKU",
    explanation: "Stock Keeping Unit. A unique identification code assigned to a product."
  },
  {
    term: "Shared price",
    explanation: "A price value that has been published and is available for use."
  },
  {
    term: "Unpriced",
    explanation: "Indicates that no price has been configured for that particular field."
  },
  {
    term: "Price context",
    explanation: "Information explaining how the displayed price values should be interpreted."
  },
  {
    term: "Price list",
    explanation: "A collection of product prices maintained for business transactions."
  },
  {
    term: "Draft",
    explanation: "A preliminary version of a price list that has not yet been published."
  },
  {
    term: "Filter",
    explanation: "A feature used to display only records that match selected conditions."
  },
  {
    term: "Tax",
    explanation: "A government-imposed charge included in the applicable product price."
  },
  {
    term: "MRP and trade prices include tax",
    explanation: "The displayed MRP and trade prices already include applicable tax."
  },
  {
    term: "Refresh",
    explanation: "Reloads the displayed information in the current view."
  },
  {
    term: "Table options",
    explanation: "Settings used to customize the way information is displayed in the table."
  }
];

type HelpIconProps = {
  term: string;
  explanation: string;
  className?: string;
};

export default function HelpIcon({
  term,
  explanation,
  className = ""
}: HelpIconProps) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  const showTooltip = (element: HTMLElement) => {
    setRect(element.getBoundingClientRect());
  };

  const left = rect
    ? Math.max(
        145,
        Math.min(window.innerWidth - 145, rect.left + rect.width / 2)
      )
    : 0;

  return (
    <>
      <span
        className={`help-wrap ${className}`}
        onMouseEnter={event => showTooltip(event.currentTarget)}
        onMouseLeave={() => setRect(null)}
        onFocus={event => showTooltip(event.currentTarget)}
        onBlur={() => setRect(null)}
        tabIndex={0}
      >
        <span className="help-term-label">{term}</span>
      </span>

      {rect &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="help-tooltip help-tooltip-fixed"
            style={{
              left,
              top: rect.bottom + 9
            }}
            role="tooltip"
          >
            <strong>{term}</strong>
            <span>{explanation}</span>
          </div>,
          document.body
        )}
    </>
  );
}

export function HelpCenterDialog({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filteredEntries = helpEntries.filter(entry =>
    `${entry.term} ${entry.explanation}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return createPortal(
    <div
      className="dialog-backdrop help-center-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="help-center-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-center-title"
      >
        <header className="help-center-header">
          <div className="help-center-heading">
            <div className="help-center-icon">
              <CircleHelp size={24} />
            </div>

            <div>
              <p className="eyebrow">OZOTEC EV · ONE ERP</p>
              <h2 id="help-center-title">Help Centre</h2>
              <p>Search and understand ERP terminology.</p>
            </div>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close Help Centre"
          >
            <X size={20} />
          </button>
        </header>

        <div className="help-center-search">
          <Search size={18} />
          <input
            autoFocus
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search a technical word or meaning..."
          />

          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>

        <div className="help-center-results">
          <div className="help-results-heading">
            <BookOpen size={16} />
            <strong>ERP terminology</strong>
            <span>{filteredEntries.length} terms</span>
          </div>

          {filteredEntries.length > 0 ? (
            filteredEntries.map(entry => (
              <article className="help-definition" key={entry.term}>
                <strong>{entry.term}</strong>
                <p>{entry.explanation}</p>
              </article>
            ))
          ) : (
            <div className="help-no-results">
              <Search size={28} />
              <strong>No matching terms found</strong>
              <p>Try another word or a different search.</p>
            </div>
          )}
        </div>

        <footer className="help-center-footer">
          <span>Need assistance? Search for any ERP term above.</span>
          <button className="button-primary" onClick={onClose}>
            Close
          </button>
        </footer>
      </section>
    </div>,
    document.body
  );
}
