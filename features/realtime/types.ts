export type DeltaEvent = {
  id: string;
  price?: number;
  change24h?: number;
  volume24h?: number;
  liquidity?: number;
  marketCap?: number;
  updatedAt: number;
};

