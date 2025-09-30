import React, { useState } from "react";
import { GuessData } from "../types/types";

interface CircularGuessRingProps {
  guesses: GuessData[];
  selectedGuess: GuessData | null;
  onSelectGuess: (guess: GuessData) => void;
  isRotating: boolean;
}

const CopyIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CircularGuessRing: React.FC<CircularGuessRingProps> = ({
  guesses,
  selectedGuess,
  onSelectGuess,
  isRotating,
}) => {
  const [expandedGuess, setExpandedGuess] = useState<number | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [hoveredHash, setHoveredHash] = useState<string | null>(null);

  const radius = 150;
  const center = { x: 0, y: 0 };

  const copyToClipboard = (text: string, type: string) => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopiedHash(type);
      setTimeout(() => setCopiedHash(null), 2000);
    }
  };

  const truncateHash = (hash: string, length: number = 4) => {
    if (!hash) return "N/A";
    return `${hash.slice(0, length)}...${hash.slice(-length)}`;
  };

  const handleGuessClick = (guess: GuessData) => {
    onSelectGuess(guess);
    setExpandedGuess(expandedGuess === guess.id ? null : guess.id);
  };

  return (
    <>
      {/* Keyframes for animations */}
      <style>
        {`
          @keyframes rotate {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.05); }
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: scale(0.3);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "300px",
          height: "300px",
          animation: isRotating ? "rotate 20s linear infinite" : "none",
        }}
      >
        {guesses.map((guess, index) => {
          const angle = (index * 360) / guesses.length;
          const radian = (angle * Math.PI) / 180;
          const x = center.x + radius * Math.cos(radian);
          const y = center.y + radius * Math.sin(radian);

          const isSelected = selectedGuess?.id === guess.id;
          const isExpanded = expandedGuess === guess.id;

          const hashData = [
            {
              label: "Actual",
              value: guess.actualHash,
              color: "#3b82f6",
              type: `actual-${guess.id}`,
            },
            {
              label: "Secret",
              value: guess.secretKey,
              color: "#10b981",
              type: `secret-${guess.id}`,
            },
            {
              label: "Dummy",
              value: guess.dummyHash,
              color: "#8b5cf6",
              type: `dummy-${guess.id}`,
            },
          ];

          return (
            <div
              key={guess.id}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) ${isRotating ? `rotate(-${angle}deg)` : ""}`,
                zIndex: isSelected ? 10 : 1,
              }}
            >
              {/* Main Guess Circle */}
              <div
                onClick={() => handleGuessClick(guess)}
                style={{
                  width: isExpanded ? "120px" : isSelected ? "70px" : "60px",
                  height: isExpanded ? "120px" : isSelected ? "70px" : "60px",
                  background: isSelected
                    ? "linear-gradient(135deg, #3b82f6, #1d4ed8)"
                    : guess.status === "verified"
                      ? "linear-gradient(135deg, #10b981, #059669)"
                      : "linear-gradient(135deg, #ef4444, #dc2626)",
                  borderRadius: "50%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.5s ease",
                  boxShadow: isSelected
                    ? "0 8px 32px rgba(59, 130, 246, 0.5)"
                    : "0 4px 16px rgba(0, 0, 0, 0.3)",
                  border: isSelected
                    ? "2px solid rgba(255, 255, 255, 0.3)"
                    : "none",
                  position: "relative",
                  overflow: isExpanded ? "visible" : "hidden",
                }}
                onMouseOver={(e) => {
                  if (!isExpanded) {
                    e.currentTarget.style.transform = "scale(1.1)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 24px rgba(59, 130, 246, 0.4)";
                  }
                }}
                onMouseOut={(e) => {
                  if (!isExpanded) {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = isSelected
                      ? "0 8px 32px rgba(59, 130, 246, 0.5)"
                      : "0 4px 16px rgba(0, 0, 0, 0.3)";
                  }
                }}
              >
                {!isExpanded ? (
                  <>
                    {/* Guess Number */}
                    <div
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "white",
                        textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                        marginBottom: "2px",
                      }}
                    >
                      {guess.id}
                    </div>

                    {/* Status indicator */}
                    <div
                      style={{
                        position: "absolute",
                        top: "-5px",
                        right: "-5px",
                        width: "16px",
                        height: "16px",
                        background:
                          guess.status === "verified" ? "#10b981" : "#ef4444",
                        borderRadius: "50%",
                        border: "2px solid white",
                        animation: "pulse 2s ease-in-out infinite",
                      }}
                    />

                    {/* Click hint */}
                    <div
                      style={{
                        fontSize: "8px",
                        color: "rgba(255,255,255,0.8)",
                        textAlign: "center",
                        marginTop: "2px",
                      }}
                    >
                      Click
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "8px",
                    }}
                  >
                    {/* Header */}
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "700",
                        color: "white",
                        marginBottom: "4px",
                        textAlign: "center",
                      }}
                    >
                      #{guess.id}
                    </div>

                    <div
                      style={{
                        fontSize: "8px",
                        color: "rgba(255,255,255,0.8)",
                        marginBottom: "6px",
                        textAlign: "center",
                      }}
                    >
                      Click hash to copy
                    </div>
                  </div>
                )}
              </div>

              {/* Hash Circles around the main circle */}
              {isExpanded &&
                hashData.map((hash, hashIndex) => {
                  const hashAngle = hashIndex * 120 - 90; // 120 degrees apart, starting from top
                  const hashRadius = 80;
                  const hashRadian = (hashAngle * Math.PI) / 180;
                  const hashX = hashRadius * Math.cos(hashRadian);
                  const hashY = hashRadius * Math.sin(hashRadian);

                  return (
                    <div
                      key={hash.type}
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: `translate(-50%, -50%) translate(${hashX}px, ${hashY}px)`,
                        width: "50px",
                        height: "50px",
                        background: `linear-gradient(135deg, ${hash.color}60, ${hash.color}40)`,
                        backdropFilter: "blur(10px)",
                        border: `1px solid ${hash.color}80`,
                        borderRadius: "50%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        animation: `slideIn 0.4s ease ${hashIndex * 0.1}s both`,
                        zIndex: 5,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(hash.value, hash.type);
                      }}
                      onMouseEnter={() => setHoveredHash(hash.type)}
                      onMouseLeave={() => setHoveredHash(null)}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = `translate(-50%, -50%) translate(${hashX}px, ${hashY}px) scale(1.15)`;
                        e.currentTarget.style.boxShadow = `0 4px 16px ${hash.color}60`;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = `translate(-50%, -50%) translate(${hashX}px, ${hashY}px) scale(1)`;
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      {/* Hash Label */}
                      <div
                        style={{
                          fontSize: "7px",
                          fontWeight: "600",
                          color: hash.color,
                          textTransform: "uppercase",
                          letterSpacing: "0.3px",
                          marginBottom: "2px",
                          textAlign: "center",
                        }}
                      >
                        {hash.label}
                      </div>

                      {/* Truncated Hash */}
                      <div
                        style={{
                          fontSize: "6px",
                          color: "white",
                          fontFamily: "monospace",
                          textAlign: "center",
                          lineHeight: "1",
                          marginBottom: "2px",
                          wordBreak: "break-all",
                        }}
                      >
                        {truncateHash(hash.value)}
                      </div>

                      {/* Copy Icon and Status */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "2px",
                        }}
                      >
                        <CopyIcon />
                        {copiedHash === hash.type && (
                          <span
                            style={{
                              fontSize: "8px",
                              color: "#10b981",
                              fontWeight: "700",
                            }}
                          >
                            ✓
                          </span>
                        )}
                      </div>

                      {/* Tooltip on hover */}
                      {hoveredHash === hash.type && (
                        <div
                          style={{
                            position: "absolute",
                            top: hashY > 0 ? "-70px" : "55px", // Position tooltip above or below based on hash position
                            left: "50%",
                            transform: "translateX(-50%)",
                            background: "rgba(15, 23, 42, 0.98)",
                            backdropFilter: "blur(10px)",
                            border: `1px solid ${hash.color}60`,
                            borderRadius: "6px",
                            padding: "6px 8px",
                            fontSize: "8px",
                            color: "white",
                            fontFamily: "monospace",
                            maxWidth: "180px",
                            wordBreak: "break-all",
                            zIndex: 20,
                            textAlign: "left",
                            lineHeight: "1.2",
                            boxShadow: `0 4px 16px ${hash.color}40`,
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          <div
                            style={{
                              color: hash.color,
                              fontWeight: "600",
                              marginBottom: "3px",
                              fontSize: "7px",
                              textTransform: "uppercase",
                            }}
                          >
                            {hash.label} Hash:
                          </div>
                          {hash.value || "No data available"}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default CircularGuessRing;
