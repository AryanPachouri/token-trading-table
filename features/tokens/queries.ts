import data from "@/data/tokens.json";
import { mapRawTokens, sortTokens } from "./adapters";
import type { Token } from "./types";
import type { SortState } from "../preferences/types";

type Tab = "new" | "final" | "migrated";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Returns filtered + sorted tokens.
 * We don’t have a `tab` field in Token, so we derive simple categories:
 * - "new": all tokens
 * - "final": high activity (volume or market cap threshold)
 * - "migrated": negative 24h change
 */
export async function getTokens(tab: Tab, sort: SortState): Promise<Token[]> {
  await delay(250);

  const all = mapRawTokens(data as any);

  let filtered: Token[] = all;
  switch (tab) {
    case "final":
      filtered = all.filter(
        (t) => t.volume24h >= 300_000 || t.marketCap >= 30_000_000
      );
      break;
    case "migrated":
      filtered = all.filter((t) => t.change24h < 0);
      break;
    case "new":
    default:
      filtered = all;
  }

  return sortTokens(filtered, sort);
}
