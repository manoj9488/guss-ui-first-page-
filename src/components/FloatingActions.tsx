import React, { useState } from "react";

const FloatingActions: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    { icon: "🔄", label: "Sync", color: "#3b82f6" },
    { icon: "💰", label: "Balance", color: "#10b981" },
    { icon: "➕", label: "New", color: "#8b5cf6" },
    { icon: "📊", label: "Stats", color: "#f59e0b" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        bottom: "40px",
        right: "40px",
        zIndex: 20,
      }}
    >
      {/* Action buttons */}
      {isExpanded &&
        actions.map((action, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              bottom: `${80 + index * 60}px`,
              right: "0px",
              width: "56px",
              height: "56px",
              background: `linear-gradient(135deg, ${action.color}, ${action.color}CC)`,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.3s ease",
              transform: `translateY(${isExpanded ? 0 : 100}px)`,
              opacity: isExpanded ? 1 : 0,
              boxShadow: `0 4px 20px ${action.color}40`,
              animation: `slideUp 0.3s ease ${index * 0.1}s both`,
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.boxShadow = `0 6px 30px ${action.color}60`;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = `0 4px 20px ${action.color}40`;
            }}
          >
            <span style={{ fontSize: "20px" }}>{action.icon}</span>
          </div>
        ))}

      {/* Main FAB */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: "64px",
          height: "64px",
          background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
          border: "none",
          borderRadius: "50%",
          color: "white",
          fontSize: "24px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 32px rgba(59, 130, 246, 0.4)",
          transition: "all 0.3s ease",
          transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = `scale(1.1) rotate(${isExpanded ? 45 : 0}deg)`;
          e.currentTarget.style.boxShadow =
            "0 12px 40px rgba(59, 130, 246, 0.6)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = `scale(1) rotate(${isExpanded ? 45 : 0}deg)`;
          e.currentTarget.style.boxShadow =
            "0 8px 32px rgba(59, 130, 246, 0.4)";
        }}
      >
        ➕
      </button>

      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingActions;
