import { useState } from "react";
import { ShoppingBag, ClipboardList } from "lucide-react";
import ListingPage from "./pages/ListingPage";
import FormPage from "./pages/FormPage";
import "./css/App.css";

const TABS = [
  { id: "listing", label: "Product Catalog", sub: "Task 1", Icon: ShoppingBag },
  { id: "form", label: "User Registration", sub: "Task 2", Icon: ClipboardList },
];

export default function App() {
  const [tab, setTab] = useState("listing");

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-logo">
          Product<span>Listings</span>
        </div>

        {TABS.map((tabItem) => {
          const active = tab === tabItem.id;
          return (
            <button
              key={tabItem.id}
              onClick={() => setTab(tabItem.id)}
              className={`sidebar-tab ${active ? "active" : ""}`}
            >
              <tabItem.Icon size={16} />
              <span className="sidebar-tab-label">{tabItem.label}</span>
              <span className="sidebar-tab-badge">{tabItem.sub}</span>
            </button>
          );
        })}

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">Dashboard Overview</div>
          <div className="sidebar-footer-grid">
            <div className="sidebar-footer-row">
              <span>Task 1</span>
              <span className="sidebar-footer-value">API Listing</span>
            </div>
            <div className="sidebar-footer-row">
              <span>Task 2</span>
              <span className="sidebar-footer-value">Validated Form</span>
            </div>
            <div className="sidebar-footer-row">
              <span>Features</span>
              <span className="sidebar-footer-value">Search, Sort, Pagination</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="app-main">
        <div className="app-header">
          <div className="app-header-title-row">
            <div className="app-header-accent" />
            <h1 className="app-header-title">
              {tab === "listing" ? "Product Catalog" : "User Registration"}
            </h1>
          </div>
          <p className="app-header-subtitle">
            {tab === "listing"
              ? "Fetches products from DummyJSON API with debounced search, sort and pagination."
              : "Full form validation with inline errors and success state."}
          </p>
        </div>

        {tab === "listing" ? <ListingPage /> : <FormPage />}
      </main>
    </div>
  );
}
