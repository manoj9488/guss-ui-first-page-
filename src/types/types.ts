export interface GuessData {
  id: number;
  status: "verified" | "unverified";
  actualHash: string;
  secretKey: string;
  dummyHash: string;
  targetBlockNumber: number;
  tokenSizes: number;
  paidGuess: boolean;
  complex: boolean;
}

export interface User {
  address: string;
  balance?: string;
}
