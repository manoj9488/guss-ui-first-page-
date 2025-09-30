import React from "react";
import { GuessData } from "../types/types";

interface CentralHubProps {
  selectedGuess: GuessData | null;
  onToggleRotation: () => void;
  isRotating: boolean;
}

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5,3 19,12 5,21" />
  </svg>
);

const PauseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
);

const CentralHub: React.FC<CentralHubProps> = ({
  selectedGuess,
  onToggleRotation,
  isRotating,
}) => {
  return (
    <>
      {/* Keyframes for animations */}
      <style>
        {`
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 50px rgba(59, 130, 246, 0.3); }
            50% { box-shadow: 0 0 80px rgba(59, 130, 246, 0.5); }
          }

          @keyframes pulse {
            0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.02); }
          }
        `}
      </style>

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "200px",
          height: "200px",
          zIndex: 10,
        }}
      >
        {/* Main Central Circle */}
        <div
          style={{
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.8) 100%)",
            backdropFilter: "blur(20px)",
            border: "2px solid rgba(59, 130, 246, 0.4)",
            borderRadius: "50%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 50px rgba(59, 130, 246, 0.3)",
            animation: "glow 3s ease-in-out infinite",
            position: "relative",
          }}
        >
          {/* Rotation Control Button */}
          <button
            onClick={onToggleRotation}
            style={{
              position: "absolute",
              top: "-15px",
              right: "-15px",
              width: "40px",
              height: "40px",
              background: "linear-gradient(45deg, #3b82f6, #1d4ed8)",
              border: "none",
              borderRadius: "50%",
              color: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
              transition: "transform 0.2s",
              zIndex: 11,
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {isRotating ? <PauseIcon /> : <PlayIcon />}
          </button>

          {/* Central Content */}
          <div style={{ textAlign: "center", zIndex: 1 }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#64748b",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Selected
            </div>

            <div
              style={{
                fontSize: "28px",
                fontWeight: "700",
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                marginBottom: "8px",
              }}
            >
              #{selectedGuess?.id || "1"}
            </div>

            <div
              style={{
                fontSize: "12px",
                color:
                  selectedGuess?.status === "verified" ? "#10b981" : "#ef4444",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "8px",
              }}
            >
              {selectedGuess?.status || "Unverified"}
            </div>

            <div
              style={{
                fontSize: "9px",
                color: "#64748b",
                opacity: 0.8,
              }}
            >
              Click numbers for hashes
            </div>
          </div>

          {/* Pulse rings */}
          <div
            style={{
              position: "absolute",
              width: "240px",
              height: "240px",
              border: "1px solid rgba(59, 130, 246, 0.2)",
              borderRadius: "50%",
              animation: "pulse 4s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: "270px",
              height: "270px",
              border: "1px solid rgba(139, 92, 246, 0.1)",
              borderRadius: "50%",
              animation: "pulse 4s ease-in-out infinite 2s",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </>
  );
};

export default CentralHub;
