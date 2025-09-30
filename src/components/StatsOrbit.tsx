import React from "react";

const StatsOrbit: React.FC = () => {
  const stats = [
    { label: "Win Rate", value: "68.5%", color: "#10b981", icon: "📈" },
    { label: "Total", value: "1,247", color: "#3b82f6", icon: "🎯" },
    { label: "Rewards", value: "₿2.45", color: "#f59e0b", icon: "💰" },
    { label: "Active", value: "7", color: "#8b5cf6", icon: "🔄" },
  ];

  const radius = 250;

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "500px",
        height: "500px",
        animation: "rotate 30s linear infinite reverse",
      }}
    >
      {stats.map((stat, index) => {
        const angle = (index * 360) / stats.length;
        const radian = (angle * Math.PI) / 180;
        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${-angle}deg)`,
              width: "80px",
              height: "80px",
              background: `linear-gradient(135deg, ${stat.color}40, ${stat.color}20)`,
              backdropFilter: "blur(10px)",
              border: `1px solid ${stat.color}60`,
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1.1) rotate(${-angle}deg)`;
              e.currentTarget.style.boxShadow = `0 8px 25px ${stat.color}40`;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${-angle}deg)`;
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ fontSize: "20px", marginBottom: "4px" }}>
              {stat.icon}
            </div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: "700",
                color: stat.color,
                textAlign: "center",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: "8px",
                color: "#64748b",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsOrbit;
