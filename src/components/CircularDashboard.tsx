import React, { useState } from "react";
import CentralHub from "./CentralHub";
import CircularGuessRing from "./CircularGuessRing";
import StatsOrbit from "./StatsOrbit";
import FloatingActions from "./FloatingActions";
import { GuessData } from "../types/types";

interface CircularDashboardProps {
  guesses: GuessData[];
}

const CircularDashboard: React.FC<CircularDashboardProps> = ({ guesses }) => {
  const [selectedGuess, setSelectedGuess] = useState<GuessData | null>(
    guesses[0],
  );
  const [isRotating, setIsRotating] = useState(true);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background animated rings */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          border: "1px solid rgba(59, 130, 246, 0.1)",
          borderRadius: "50%",
          animation: "rotate 60s linear infinite",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          border: "1px solid rgba(139, 92, 246, 0.1)",
          borderRadius: "50%",
          animation: "rotate 45s linear infinite reverse",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          height: "400px",
          border: "1px solid rgba(16, 185, 129, 0.1)",
          borderRadius: "50%",
          animation: "rotate 30s linear infinite",
        }}
      />

      {/* Stats Orbit - Outer ring */}
      <StatsOrbit />

      {/* Guess Ring - Middle ring */}
      <CircularGuessRing
        guesses={guesses}
        selectedGuess={selectedGuess}
        onSelectGuess={setSelectedGuess}
        isRotating={isRotating}
      />

      {/* Central Hub */}
      <CentralHub
        selectedGuess={selectedGuess}
        onToggleRotation={() => setIsRotating(!isRotating)}
        isRotating={isRotating}
      />

      {/* Floating Actions */}
      <FloatingActions />

      <style>{`
        @keyframes rotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }
      `}</style>
    </div>
  );
};

export default CircularDashboard;
