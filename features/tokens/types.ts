// Raw API response shape (what comes from backend / mock socket)
export type RawToken = {
  id: string;
  symbol: string;
  name: string;
  address: string;
  chain: string;           // e.g. "eth" | "bsc" | "polygon"
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  holders?: number;
  updatedAt?: number;      // seconds or milliseconds
};

// Normalized UI shape (what frontend table uses)
export type Token = {
  id: string;
  symbol: string;
  name: string;
  address: string;
  chain: string;
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  holders: number;
  updatedAt: number;        // always milliseconds
};
