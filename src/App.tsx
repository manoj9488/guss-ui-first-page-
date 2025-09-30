import React, { useState } from "react";
import Header from "./components/Header";
import CircularDashboard from "./components/CircularDashboard";
import { GuessData } from "./types/types";

const App: React.FC = () => {
  const [guesses] = useState<GuessData[]>([
    {
      id: 1,
      status: "unverified",
      actualHash:
        "0xc5d246018617233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470",
      secretKey:
        "0x10ca3eff73ebec87d2394fc58560afeab86dac7a21f5e402ea0a55e5c8a6758f",
      dummyHash:
        "0xe2475c80a56daf75c6d704aeadb730719601c8b664144c0e4aea8574a8cf59f2",
      targetBlockNumber: 26912749,
      tokenSizes: 3,
      paidGuess: false,
      complex: true,
    },
    {
      id: 2,
      status: "unverified",
      actualHash: "",
      secretKey: "",
      dummyHash: "",
      targetBlockNumber: 0,
      tokenSizes: 0,
      paidGuess: false,
      complex: false,
    },
    {
      id: 3,
      status: "unverified",
      actualHash: "",
      secretKey: "",
      dummyHash: "",
      targetBlockNumber: 0,
      tokenSizes: 0,
      paidGuess: false,
      complex: false,
    },
    {
      id: 4,
      status: "unverified",
      actualHash: "",
      secretKey: "",
      dummyHash: "",
      targetBlockNumber: 0,
      tokenSizes: 0,
      paidGuess: false,
      complex: false,
    },
    {
      id: 5,
      status: "unverified",
      actualHash: "",
      secretKey: "",
      dummyHash: "",
      targetBlockNumber: 0,
      tokenSizes: 0,
      paidGuess: false,
      complex: false,
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at center, #0a0a0a 0%, #1a1a2e 40%, #16213e 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        color: "white",
        overflow: "hidden",
      }}
    >
      <Header />
      <CircularDashboard guesses={guesses} />
    </div>
  );
};

export default App;
