export type TabKey = "new" | "final" | "migrated";
export type SortKey = "price" | "change24h" | "volume24h" | "liquidity" | "marketCap" | "updatedAt";
export type SortDir = "asc" | "desc";
export type Density = "compact" | "comfort";

export interface SortState {
  key: SortKey;
  dir: SortDir;
}

export interface PreferencesState {
  activeTab: TabKey;
  sort: SortState;
  density: Density;
}
