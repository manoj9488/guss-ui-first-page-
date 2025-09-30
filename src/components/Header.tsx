import React from "react";

const LogOutIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16,17 21,12 16,7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header
      style={{
        background: "rgba(15, 23, 42, 0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(59, 130, 246, 0.2)",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <div
          style={{
            fontSize: "24px",
            fontWeight: "700",
            background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          GUESSCOIN
        </div>
        <nav style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          <span
            style={{
              color: "#3b82f6",
              fontSize: "16px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
          >
            Dashboard
          </span>
          <span
            style={{
              color: "#64748b",
              fontSize: "16px",
              fontWeight: "400",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
          >
            History
          </span>
          <span
            style={{
              color: "#64748b",
              fontSize: "16px",
              fontWeight: "400",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
          >
            Analytics
          </span>
        </nav>
      </div>

      <button
        style={{
          background: "linear-gradient(45deg, #ef4444, #dc2626)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          padding: "10px 20px",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: "transform 0.2s, box-shadow 0.2s",
          boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(239, 68, 68, 0.4)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(239, 68, 68, 0.3)";
        }}
      >
        <LogOutIcon />
        Logout
      </button>
    </header>
  );
};

export default Header;
