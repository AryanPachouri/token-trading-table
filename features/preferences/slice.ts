"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { PreferencesState, SortKey } from "./types";

const initialState: PreferencesState = {
  activeTab: "new",
  sort: { key: "updatedAt", dir: "desc" },
  density: "compact"
};

const slice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<PreferencesState["activeTab"]>) {
      state.activeTab = action.payload;
    },
    setSort(state, action: PayloadAction<{ key: SortKey }>) {
      if (state.sort.key === action.payload.key) {
        state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
      } else {
        state.sort.key = action.payload.key;
        state.sort.dir = "desc";
      }
    },
    toggleDensity(state) {
      state.density = state.density === "compact" ? "comfort" : "compact";
    }
  }
});

export const { setActiveTab, setSort, toggleDensity } = slice.actions;
export default slice.reducer;
