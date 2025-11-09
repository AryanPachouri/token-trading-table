import { Token, RawToken } from "./types";
import type { SortState } from "../preferences/types";

function toMs(v: number) {
  return v < 1e12 ? v * 1000 : v;
}

export function mapRawToken(r: RawToken): Token {
  return {
    id: r.id,
    symbol: r.symbol,
    name: r.name,
    address: r.address,
    chain: r.chain,
    price: r.price,
    change24h: r.change24h,
    volume24h: r.volume24h,
    liquidity: r.liquidity,
    marketCap: r.marketCap,
    holders: r.holders ?? 0,
    // Normalize timestamps so "just now / Xm ago" is correct
    updatedAt: r.updatedAt ? toMs(r.updatedAt) : Date.now()
  };
}

export function mapRawTokens(list: RawToken[]): Token[] {
  return list.map(mapRawToken);
}

export function sortTokens(list: Token[], sort: SortState): Token[] {
  const { key, dir } = sort;
  const out = [...list].sort((a, b) => {
    const av = a[key] as number;
    const bv = b[key] as number;
    if (av === bv) return 0;
    return av < bv ? -1 : 1;
  });
  return dir === "asc" ? out : out.reverse();
}
