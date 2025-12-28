import {
  INITIAL_Z_INDEX,
  WINDOW_CONFIG,
  type AppId,
  type Location,
  type Window,
} from "#constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type WindowStore = {
  windows: Record<AppId, Window>;
  nextZIndex: number;
  openWindow: (windowKey: AppId, data?: Location | null) => void;
  closeWindow: (windowKey: AppId) => void;
  focusWindow: (windowKey: AppId) => void;
};

const useWindowStore = create<WindowStore>()(
  immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: 1,
    openWindow: (windowKey: AppId, data = null) =>
      set((state) => {
        const win = state.windows[windowKey];
        win.isOpen = true;
        win.zIndex = state.nextZIndex;
        win.data = data ?? win.data;
        state.nextZIndex += 1;
      }),
    closeWindow: (windowKey: AppId) =>
      set((state) => {
        const win = state.windows[windowKey];
        win.isOpen = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
      }),
    focusWindow: (windowKey: AppId) =>
      set((state) => {
        const win = state.windows[windowKey];
        win.zIndex = state.nextZIndex;
        state.nextZIndex += 1;
      }),
  })),
);

export default useWindowStore;
