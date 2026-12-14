"use client";

import { useMemo, useState } from "react";

// ⚠ This path must match YOUR folder + file name exactly (same capital / small letters).
// Example: src/components/HelpIcon/HelpIcon.tsx  ->  "@/components/HelpIcon/HelpIcon"
import HelpIcon from "../help-button/HelpIcon";

// CSS: NOT imported here any more.
// common.css is imported once in src/app/layout.tsx:  import "../styles/common.css";

interface PriceItem {
  name: string;
  group: string;
  sku: string;
  itemClass: string;
  mrp: string;
  dealerPrice: string;
  subDealerPrice: string;
  purchasePrice: string;
}

const initialItems: PriceItem[] = [
  {
    name: "Flio - Controller - 40A",
    group: "—",
    sku: "ITM-00000001",
    itemClass: "Items",
    mrp: "Unpriced",
    dealerPrice: "Unpriced",
    subDealerPrice: "Unpriced",
    purchasePrice: "Unpriced",
  },
  {
    name: "Std | Graphene - 48 V | Charger",
    group: "Flio Pro V2",
    sku: "VEH-ZTE-F-X-0D",
    itemClass: "Vehicle",
    mrp: "₹51,990.00",
    dealerPrice: "₹39,990.00",
    subDealerPrice: "₹42,990.00",
    purchasePrice: "Unpriced",
  },
  {
    name: "Std | Graphene - 60 V | Charger",
    group: "Flio Neo",
    sku: "VEH-ZTE-F-X-09",
    itemClass: "Vehicle",
    mrp: "Unpriced",
    dealerPrice: "Unpriced",
    subDealerPrice: "Unpriced",
    purchasePrice: "Unpriced",
  },
  {
    name: "Std | Graphene - 60 V | Charger",
    group: "Flio Max",
    sku: "VEH-ZTE-F-X-0J",
    itemClass: "Vehicle",
    mrp: "Unpriced",
    dealerPrice: "Unpriced",
    subDealerPrice: "Unpriced",
    purchasePrice: "Unpriced",
  },
  {
    name: "Std | Graphene - 60 V | Charger",
    group: "Flio Pro V2",
    sku: "VEH-ZTE-F-X-1E",
    itemClass: "Vehicle",
    mrp: "Unpriced",
    dealerPrice: "Unpriced",
    subDealerPrice: "Unpriced",
    purchasePrice: "Unpriced",
  },
  ...Array.from({ length: 21 }, (_, i): PriceItem => ({
    name: "Std | Graphene - 60 V | Charger",
    group: ["Flio Neo", "Flio Max", "Flio Pro V2"][i % 3],
    sku: `VEH-ZTE-F-X-${String(i + 20).padStart(2, "0")}`,
    itemClass: "Vehicle",
    mrp: "Unpriced",
    dealerPrice: "Unpriced",
    subDealerPrice: "Unpriced",
    purchasePrice: "Unpriced",
  })),
];

const navigation: { name: string; icon: string }[] = [
  { name: "Organizations", icon: "▦" },
  { name: "Human Resources", icon: "♙" },
  { name: "Payouts", icon: "▣" },
  { name: "Integrations", icon: "⌘" },
  { name: "Zoho Inventory", icon: "⬡" },
  { name: "Zoho Books", icon: "▤" },
];

export default function PriceListsPage() {
  const [items] = useState<PriceItem[]>(initialItems);
  const [search, setSearch] = useState<string>("");
  const [activeMenu, setActiveMenu] = useState<string>("Price Lists");
  const [filter, setFilter] = useState<string>("All");
  const [rowsPerPage, setRowsPerPage] = useState<number>(50);
  const [page, setPage] = useState<number>(1);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const [showContext, setShowContext] = useState<boolean>(false);
  const [showDraft, setShowDraft] = useState<boolean>(false);
  const [showChanges, setShowChanges] = useState<boolean>(false);

  const filteredItems = useMemo<PriceItem[]>(() => {
    return items.filter((item) => {
      const matchesSearch = [item.name, item.group, item.sku, item.itemClass]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Priced" && item.mrp !== "Unpriced") ||
        (filter === "Unpriced" && item.mrp === "Unpriced");

      return matchesSearch && matchesFilter;
    });
  }, [items, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / rowsPerPage));

  const displayedItems = filteredItems.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleSearch = (value: string): void => {
    setSearch(value);
    setPage(1);
  };

  const refreshTable = (): void => {
    setSearch("");
    setFilter("All");
    setPage(1);
  };

  return (
    <main className="erp">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">◎</div>
          <div>
            <strong>Ozotec EV</strong>
            <small>Innovation to Serve Society</small>
          </div>
          <span className="brand-arrow">⌃</span>
        </div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              type="button"
              className="nav-item"
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              <span className="nav-arrow">›</span>
            </button>
          ))}

          <div className="nav-heading">
            <span>⬡</span> Items
            <span className="nav-arrow">⌄</span>
          </div>

          <div className="sub-navigation">
            <button
              type="button"
              className={activeMenu === "Items" ? "selected" : ""}
              onClick={() => setActiveMenu("Items")}
            >
              ◈ <span>Items</span>
            </button>

            <button
              type="button"
              className={activeMenu === "Composite Items" ? "selected" : ""}
              onClick={() => setActiveMenu("Composite Items")}
            >
              ◈ <span>Composite Items</span>
            </button>

            <button
              type="button"
              className={activeMenu === "Price Lists" ? "selected" : ""}
              onClick={() => setActiveMenu("Price Lists")}
            >
              ◈ <span>Price Lists</span>
            </button>
          </div>

          {["Inventory", "Purchase", "Sales"].map((name) => (
            <button
              type="button"
              className="nav-item"
              key={name}
              onClick={() => setActiveMenu(name)}
            >
              <span className="nav-icon">⬡</span>
              <span>{name}</span>
              <span className="nav-arrow">›</span>
            </button>
          ))}
        </nav>

        <div className="profile">
          <div className="avatar">AS</div>
          <div>
            <strong>Aravinth Saravanan</strong>
            <small>aravinth@ozotecev.com</small>
          </div>
          <span>⌃</span>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="main-content">
        {/* TOP HEADER */}
        <header className="top-header">
          <button type="button" className="sidebar-toggle">
            ◧
          </button>

          <div className="breadcrumb">
            <span>Items</span>
            <span>›</span>
            <strong>Price Lists</strong>
          </div>

          <div className="header-spacer" />

          <input
            className="workspace-search"
            placeholder="⌕  Search workspace...       Ctrl / ⌘ K"
          />

          <button type="button" className="header-icon" title="Notifications">
            ♧
          </button>
          <button type="button" className="header-icon" title="Display">
            ▣
          </button>

          {/* HELP MODULE */}
          <div className="help-container">
            <HelpIcon
              title="Price Lists - Help"
              content="Learn how to view product prices, search items, apply filters and understand MRP, dealer price and sub-dealer price."
              isAdmin={false}
              onSave={async () => {}}
            />
          </div>
        </header>

        {/* PAGE TITLE */}
        <div className="page-heading">
          <div className="heading-left">
            <div className="heading-icon">⬡</div>
            <div>
              <h1>Price Lists</h1>
              <p>Shared prices · 11/12/2026 · INR</p>
            </div>
          </div>

          <div className="heading-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setShowChanges(!showChanges)}
            >
              Changes
            </button>

            <button
              type="button"
              className="primary-button"
              onClick={() => setShowDraft(true)}
            >
              New draft
            </button>
          </div>
        </div>

        {/* TABLE CONTAINER */}
        <section className="table-card">
          {/* TOOLBAR */}
          <div className="toolbar">
            <input
              className="item-search"
              placeholder="Name or SKU"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />

            <button type="button" className="toolbar-button tax-button">
              ▤ &nbsp; MRP and trade prices include tax
            </button>

            <button
              type="button"
              className="toolbar-button"
              onClick={() => setShowFilters(!showFilters)}
            >
              ⚲ &nbsp; Filters
            </button>

            <button
              type="button"
              className="toolbar-button"
              onClick={refreshTable}
            >
              ⟳ &nbsp; Refresh
            </button>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
            >
              <option>All</option>
              <option>Priced</option>
              <option>Unpriced</option>
            </select>

            <button
              type="button"
              className="toolbar-button"
              onClick={() => setShowContext(!showContext)}
            >
              ☷ &nbsp; Price context
            </button>

            <button
              type="button"
              className="toolbar-button"
              onClick={() => setShowOptions(!showOptions)}
            >
              ☷ &nbsp; Table options
            </button>
          </div>

          {/* EXTRA PANELS */}
          {showFilters && (
            <div className="extra-panel">
              <strong>Filters</strong>
              <span>Use the dropdown to view all, priced or unpriced items.</span>
              <button type="button" onClick={() => setShowFilters(false)}>
                Close
              </button>
            </div>
          )}

          {showContext && (
            <div className="extra-panel">
              <strong>Price context</strong>
              <span>Currency: INR · Price list: Shared prices</span>
              <button type="button" onClick={() => setShowContext(false)}>
                Close
              </button>
            </div>
          )}

          {showOptions && (
            <div className="extra-panel">
              <strong>Table options</strong>
              <span>Change how many rows are displayed per page below.</span>
              <button type="button" onClick={() => setShowOptions(false)}>
                Close
              </button>
            </div>
          )}

          {showChanges && (
            <div className="extra-panel">
              <strong>Price changes</strong>
              <span>No recent price changes are available in this demo.</span>
              <button type="button" onClick={() => setShowChanges(false)}>
                Close
              </button>
            </div>
          )}

          {/* PRICE TABLE */}
          <div className="table-scroll">
            <table className="price-table">
              <thead>
                <tr>
                  <th>Product or item ↑</th>
                  <th>Group or model ↕</th>
                  <th>SKU ↕</th>
                  <th>Item class</th>
                  <th>MRP</th>
                  <th>Dealer price</th>
                  <th>Sub-dealer price</th>
                  <th>Purchase price</th>
                </tr>
              </thead>

              <tbody>
                {displayedItems.map((item, index) => (
                  <tr key={`${item.sku}-${index}`}>
                    <td className="product-name">{item.name}</td>
                    <td>{item.group}</td>
                    <td className="sku">{item.sku}</td>
                    <td>{item.itemClass}</td>
                    <td className="price-cell">
                      {item.mrp}
                      {item.mrp !== "Unpriced" && <small>Shared</small>}
                    </td>
                    <td className="price-cell">
                      {item.dealerPrice}
                      {item.dealerPrice !== "Unpriced" && <small>Shared</small>}
                    </td>
                    <td className="price-cell">
                      {item.subDealerPrice}
                      {item.subDealerPrice !== "Unpriced" && (
                        <small>Shared</small>
                      )}
                    </td>
                    <td className="price-cell">{item.purchasePrice}</td>
                  </tr>
                ))}

                {displayedItems.length === 0 && (
                  <tr>
                    <td colSpan={8} className="empty-state">
                      No matching items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <footer className="table-footer">
            <span>
              {filteredItems.length === 0
                ? "0 items"
                : `${(page - 1) * rowsPerPage + 1}–${Math.min(
                    page * rowsPerPage,
                    filteredItems.length
                  )} of ${filteredItems.length}`}
            </span>

            <div className="pagination">
              <button
                type="button"
                onClick={() => setPage(1)}
                disabled={page === 1}
              >
                |‹
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ‹
              </button>

              <span className="page-number">{page}</span>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                ›
              </button>
              <button
                type="button"
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages}
              >
                ›|
              </button>
            </div>

            <label className="rows-selector">
              Rows per page
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(1);
                }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
          </footer>
        </section>
      </section>

      {/* NEW DRAFT MODAL */}
      {showDraft && (
        <div className="modal-overlay" onClick={() => setShowDraft(false)}>
          <div className="draft-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create new draft</h2>
            <p>This is a demonstration of the New draft action.</p>
            <button type="button" onClick={() => setShowDraft(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}