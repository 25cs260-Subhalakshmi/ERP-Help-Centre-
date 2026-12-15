
"use client";

import { useCallback, useState } from "react";
import {
  Activity, Bell, Box, Building2, ChevronDown, ChevronRight,
  CircleHelp, ClipboardList, FileText, Filter, Globe,
  LayoutDashboard, ListFilter, Monitor, MoreHorizontal,
  Package, RefreshCw, Search, Settings2, ShieldCheck,
  SlidersHorizontal, Sparkles, Users, Wallet, Webhook, X
} from "lucide-react";

import HelpIcon, { HelpCenterDialog } from "../help-button/HelpIcon";
import GuideMe, { type GuideStep } from "../help-button/GuideMe";
import VideoDialog, { type UpdateItem } from "../help-button/VideoDialog";

const updates: UpdateItem[] = [
  {
    version: "Version 2.4.0",
    date: "10 Dec 2026",
    title: "Review sign-in policy requirements",
    summary: "A guided walkthrough explains how to review policy requirements before changing them.",
    videoSrc: "",
    steps: [
      "Open the relevant ERP page from the left navigation.",
      "Select the record or policy you want to inspect.",
      "Review the details and the people or roles affected.",
      "Save changes only after verifying the information."
    ]
  },
  {
    version: "Version 2.3.2",
    date: "02 Dec 2026",
    title: "Price list improvements",
    summary: "Search, filter and inspect shared price values more easily.",
    videoSrc: "",
    steps: [
      "Use the Name or SKU field to find a product.",
      "Choose Filters to narrow the displayed records.",
      "Open Price context to understand how prices are calculated."
    ]
  }
];

const guideSteps: GuideStep[] = [
  {
    target: "search",
    title: "Find a product",
    description: "Type a product name or its SKU code here. The table will shorten to matching items."
  },
  {
    target: "filters",
    title: "Filter the price list",
    description: "Select Filters to show only the records you need, such as vehicles or unpriced items."
  },
  {
    target: "price-context",
    title: "Understand price context",
    description: "Open Price context to review how the displayed price fields should be interpreted."
  },
  {
    target: "new-draft",
    title: "Create a new draft",
    description: "Select New draft to begin preparing a price-list draft."
  },
  {
    target: "table-options",
    title: "Customize the table",
    description: "Use Table options to choose which columns are visible."
  }
];

const rows = [
  {
    name: "Flio - Controller - 2.5 kW",
    sku: "VEH-ZTE-F-X-01",
    type: "Items",
    mrp: "Unpriced",
    dealer: "Unpriced",
    sub: "Unpriced",
    purchase: "Unpriced",
    incentive: "—",
    status: "Active"
  },
  {
    name: "Std | Graphene - 4 kW",
    sku: "VEH-ZTE-F-X-09",
    type: "Vehicle",
    mrp: "₹51,990.00",
    dealer: "₹39,990.00",
    sub: "₹42,990.00",
    purchase: "—",
    incentive: "10%",
    status: "Active"
  },
  {
    name: "Std | Graphene - 60 V | Charger",
    sku: "VEH-ZTE-F-X-10",
    type: "Vehicle",
    mrp: "Unpriced",
    dealer: "Unpriced",
    sub: "Unpriced",
    purchase: "—",
    incentive: "Disabled",
    status: "Active"
  },
  {
    name: "Flio Neo - Battery Pack",
    sku: "VEH-ZTE-F-X-11",
    type: "Vehicle",
    mrp: "Unpriced",
    dealer: "Unpriced",
    sub: "Unpriced",
    purchase: "Unpriced",
    incentive: "Disabled",
    status: "Active"
  },
  {
    name: "Flio - Display Unit",
    sku: "VEH-ZTE-F-X-12",
    type: "Vehicle",
    mrp: "Unpriced",
    dealer: "Unpriced",
    sub: "Unpriced",
    purchase: "Unpriced",
    incentive: "Disabled",
    status: "Active"
  }
];

export default function PriceListsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedUpdate, setSelectedUpdate] =
    useState<UpdateItem | null>(null);

  const [updatesOpen, setUpdatesOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const [guideEnabled, setGuideEnabled] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [showTableOptions, setShowTableOptions] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);

  const setGuide = useCallback(
    (value: boolean) => setGuideEnabled(value),
    []
  );

  const visibleRows = rows.filter(row => {
    const matchesSearch = `${row.name} ${row.sku}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Vehicles" && row.type === "Vehicle") ||
      (filter === "Unpriced" &&
        [row.mrp, row.dealer, row.sub].includes("Unpriced"));

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="erp-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A</div>

          <div className="brand-details">
            <strong>Ozotec EV</strong>
            <span>Innovation to Serve Society</span>
          </div>

          <ChevronDown size={17} className="brand-chevron" />
        </div>

        <nav className="side-nav">
          <p className="nav-heading">WORKSPACE</p>

          <a className="nav-link" href="#">
            <LayoutDashboard size={17} />
            <span>Dashboard</span>
          </a>

          <p className="nav-heading">IDENTITY AND ACCESS</p>

          <a className="nav-link" href="#">
            <Users size={17} />
            <span>People</span>
            <ChevronRight size={15} />
          </a>

          <a className="nav-link" href="#">
            <ShieldCheck size={17} />
            <span>Roles</span>
            <ChevronRight size={15} />
          </a>

          <a className="nav-link" href="#">
            <ClipboardList size={17} />
            <span>Invitations and requests</span>
          </a>

          <a className="nav-link" href="#">
            <FileText size={17} />
            <span>Account types</span>
          </a>

          <a className="nav-link" href="#">
            <ShieldCheck size={17} />
            <span>Login policies</span>
          </a>

          <a className="nav-link" href="#">
            <Activity size={17} />
            <span>Conditional access</span>
          </a>

          <a className="nav-link" href="#">
            <ClipboardList size={17} />
            <span>Approvals</span>
          </a>

          <a className="nav-link" href="#">
            <Monitor size={17} />
            <span>Workspace sessions</span>
          </a>

          <a className="nav-link" href="#">
            <FileText size={17} />
            <span>Audit log</span>
          </a>

          <p className="nav-heading">BUSINESS OPERATIONS</p>

          <a className="nav-link" href="#">
            <Package size={17} />
            <span>Products</span>
          </a>

          <a className="nav-link" href="#">
            <Box size={17} />
            <span>Orders</span>
          </a>

          <a className="nav-link" href="#">
            <Building2 size={17} />
            <span>Dealers</span>
          </a>

          <a className="nav-link" href="#">
            <Wallet size={17} />
            <span>Payouts</span>
          </a>

          <a className="nav-link active" href="#">
            <ListFilter size={17} />
            <span>Price Lists</span>
          </a>

          <a className="nav-link" href="#">
            <Webhook size={17} />
            <span>Webhooks</span>
          </a>
        </nav>

        <div className="sidebar-user">
          <div className="avatar">AS</div>

          <div className="user-details">
            <strong>Aravinth Saravanan</strong>
            <span>aravinth@ozotecev.com</span>
          </div>

          <MoreHorizontal size={19} />
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <section className="main-area">

        <header className="topbar">
          <div className="breadcrumbs">
            <span>Items</span>
            <ChevronRight size={15} />
            <strong>Price Lists</strong>
          </div>

          <div className="global-search">
            <Search size={17} />
            <span>Search workspace...</span>
            <kbd>Ctrl / ⌘ K</kbd>
          </div>

          <div className="top-actions">

            <button
              className="top-icon"
              aria-label="Help Centre"
              title="Help Centre"
              onClick={() => setHelpOpen(true)}
            >
              <CircleHelp size={21} />
            </button>

            {/* NOTIFICATIONS */}

            <div className="updates-anchor">
              <button
                className="top-icon notification"
                onClick={() => {
                  setNotificationsOpen(value => !value);
                  setUpdatesOpen(false);
                }}
                aria-label="Notifications"
                title="Notifications"
              >
                <Bell size={19} />
                <i>5</i>
              </button>

              {notificationsOpen && (
                <div className="notifications-popover">
                  <div className="popover-heading">
                    <strong>Notifications</strong>
                    <button onClick={() => setNotificationsOpen(false)}>
                      <X size={15} />
                    </button>
                  </div>

                  <div className="notification-item">
                    <span className="notification-dot" />
                    <div>
                      <strong>Price list activity</strong>
                      <p>Review the latest shared price information.</p>
                    </div>
                  </div>

                  <div className="notification-item">
                    <span className="notification-dot" />
                    <div>
                      <strong>Workspace notification</strong>
                      <p>Check your recent ERP workspace activity.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* WHAT'S NEW */}

            <div className="updates-anchor">
              <button
                className="whats-new-button"
                onClick={() => {
                  setUpdatesOpen(value => !value);
                  setNotificationsOpen(false);
                }}
                aria-label="What's New"
                title="What's New"
              >
                <Sparkles size={19} />
                <span className="whats-new-dot" />
              </button>

              {updatesOpen && (
                <div className="updates-popover">
                  <div className="popover-heading">
                    <strong>What&apos;s New</strong>
                    <button onClick={() => setUpdatesOpen(false)}>
                      <X size={15} />
                    </button>
                  </div>

                  {updates.map(update => (
                    <button
                      className="update-entry"
                      key={update.version}
                      onClick={() => {
                        setSelectedUpdate(update);
                        setUpdatesOpen(false);
                      }}
                    >
                      <span className="new-pill">NEW</span>
                      <small>{update.date}</small>
                      <strong>{update.title}</strong>
                      <span>{update.summary}</span>
                      <em>▶ Watch video &amp; view steps</em>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className="top-icon"
              aria-label="Display settings"
              title="Display settings"
            >
              <Monitor size={19} />
            </button>
          </div>
        </header>

        <div className="page-content">

          <div className="page-title-row">
            <div className="page-title-icon">
              <Box size={25} />
            </div>

            <div>
              <p className="eyebrow">OZOTEC EV · ONE ERP</p>
              <h1>Price Lists</h1>
              <p className="subtitle">Shared prices · 11/12/2026 · INR</p>
            </div>

            <div className="page-title-actions">
              <button className="button-secondary">
                Changes
              </button>

              <button
                className="button-primary"
                data-guide="new-draft"
              >
                New draft
              </button>
            </div>
          </div>

          <section className="table-card">

            <div className="toolbar">

              <label className="search-field" data-guide="search">
                <Search size={17} />

                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Name or SKU"
                />
              </label>

              <div className="tax-note">
                <FileText size={17} />
                <span>MRP and trade prices include tax</span>
              </div>

              <div className="toolbar-anchor">
                <button
                  className="button-secondary"
                  data-guide="filters"
                  onClick={() => setShowFilterMenu(value => !value)}
                >
                  <Filter size={17} />
                  Filters
                </button>

                {showFilterMenu && (
                  <div className="small-popover">
                    {["All", "Vehicles", "Unpriced"].map(item => (
                      <button
                        className={filter === item ? "selected" : ""}
                        key={item}
                        onClick={() => {
                          setFilter(item);
                          setShowFilterMenu(false);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                className="button-secondary"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <button
                className="button-secondary compact-select"
                onClick={() =>
                  setFilter(filter === "All" ? "Vehicles" : "All")
                }
              >
                {filter}
                <ChevronDown size={15} />
              </button>

              <div className="toolbar-anchor">
                <button
                  className="button-secondary"
                  data-guide="price-context"
                  onClick={() => setShowContext(value => !value)}
                >
                  <SlidersHorizontal size={17} />
                  Price context
                </button>

                {showContext && (
                  <div className="context-popover">
                    <strong>Price context</strong>
                    <p>
                      MRP and trade prices include applicable tax.
                      Shared values are the currently published prices.
                    </p>
                    <p>
                      Unpriced means no value has been configured for
                      that price field.
                    </p>
                  </div>
                )}
              </div>

            </div>

            <div className="table-options-row">
              <button
                className="button-secondary"
                data-guide="table-options"
                onClick={() => setShowTableOptions(value => !value)}
              >
                <Settings2 size={17} />
                Table options
              </button>

              {showTableOptions && (
                <span className="table-options-note">
                  All available columns are currently displayed in this
                  prototype.
                </span>
              )}
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>
                      <HelpIcon
                        term="Product or item"
                        explanation="The product or catalogue item to which this price record belongs."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Item class"
                        explanation="The category used to group the item, such as Vehicle."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="MRP"
                        explanation="Maximum Retail Price: the maximum price intended for retail sale."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Dealer price"
                        explanation="The price at which our dealers buy from us."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Sub-dealer price"
                        explanation="The price applicable when a sub-dealer purchases through a dealer."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Purchase price"
                        explanation="What we pay our supplier for this item."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Installation Charges"
                        explanation="The configured charge for installing this product."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Sales incentive"
                        explanation="An incentive amount or percentage associated with a sale."
                      />
                    </th>

                    <th>
                      <HelpIcon
                        term="Status"
                        explanation="Indicates whether this price record is active or disabled."
                      />
                    </th>

                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {visibleRows.map(row => (
                    <tr key={row.sku}>
                      <td>
                        <strong>{row.name}</strong>
                        <small className="sku">
                          <HelpIcon
                            term={row.sku}
                            explanation="SKU means Stock Keeping Unit. It is a unique identification code used to identify and track a product in the inventory."
                          />
                        </small>
                      </td>

                      <td>{row.type}</td>

                      <td>
                        <span className={row.mrp === "Unpriced" ? "unpriced" : "price"}>
                          {row.mrp === "Unpriced" ? (
                            <HelpIcon
                              term="Unpriced"
                              explanation="No price has been configured for this particular price field."
                            />
                          ) : row.mrp}
                        </span>
                        {row.mrp !== "Unpriced" && (
                          <small className="shared">
                            <HelpIcon
                              term="Shared"
                              explanation="This is the currently published price value available to the relevant ERP users."
                            />
                          </small>
                        )}
                      </td>

                      <td>
                        <span className={row.dealer === "Unpriced" ? "unpriced" : "price"}>
                          {row.dealer === "Unpriced" ? (
                            <HelpIcon
                              term="Unpriced"
                              explanation="No dealer price has been configured for this product."
                            />
                          ) : row.dealer}
                        </span>
                        {row.dealer !== "Unpriced" && (
                          <small className="shared">Shared</small>
                        )}
                      </td>

                      <td>
                        <span className={row.sub === "Unpriced" ? "unpriced" : "price"}>
                          {row.sub === "Unpriced" ? (
                            <HelpIcon
                              term="Unpriced"
                              explanation="No sub-dealer price has been configured for this product."
                            />
                          ) : row.sub}
                        </span>
                        {row.sub !== "Unpriced" && (
                          <small className="shared">Shared</small>
                        )}
                      </td>

                      <td>
                        {row.purchase === "Unpriced" ? (
                          <HelpIcon
                            term="Unpriced"
                            explanation="No purchase price has been configured for this product."
                          />
                        ) : row.purchase}
                      </td>

                      <td>
                        <HelpIcon
                          term="Unpriced"
                          explanation="No installation charge has been configured for this product."
                        />
                      </td>

                      <td>
                        <span className={row.incentive === "Disabled" ? "disabled-pill" : "price"}>
                          {row.incentive === "—" ? (
                            "—"
                          ) : (
                            <HelpIcon
                              term={row.incentive}
                              explanation={
                                row.incentive === "Disabled"
                                  ? "The sales incentive is currently disabled for this product."
                                  : "This is the configured sales incentive percentage associated with this product."
                              }
                            />
                          )}
                        </span>
                      </td>

                      <td>
                        <span className="status-pill">
                          ● {row.status}
                        </span>
                      </td>

                      <td>
                        <button className="actions-pill">
                          Actions
                        </button>
                      </td>
                    </tr>
                  ))}

                  {visibleRows.length === 0 && (
                    <tr>
                      <td colSpan={10} className="empty-state">
                        No matching products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <footer className="table-footer">
              <span>
                1–{visibleRows.length} of {visibleRows.length}
              </span>

              <span>
                Rows per page&nbsp; <strong>50⌄</strong>
              </span>
            </footer>

          </section>
        </div>

        {/* LANGUAGE */}

        <button
          className="language-button"
          onClick={() => setShowLanguage(value => !value)}
        >
          <Globe size={17} />
          English
          <ChevronDown size={14} />
        </button>

        {showLanguage && (
          <div className="language-menu">
            <button onClick={() => setShowLanguage(false)}>
              English
            </button>
            <button onClick={() => setShowLanguage(false)}>
              தமிழ்
            </button>
          </div>
        )}

      </section>

      {/* HELP AND GUIDE */}

      <div className="help-controls">
        <button
          className={`guide-toggle ${guideEnabled ? "guide-active" : ""}`}
          onClick={() => setGuideEnabled(value => !value)}
        >
          <Sparkles size={17} />
          {guideEnabled ? "Guide Me: On" : "Guide Me: Off"}
        </button>
      </div>

      <GuideMe
        steps={guideSteps}
        enabled={guideEnabled}
        onEnabledChange={setGuide}
      />

      <HelpCenterDialog
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
      />

      <VideoDialog
        update={selectedUpdate}
        onClose={() => setSelectedUpdate(null)}
      />

    </main>
  );
}
