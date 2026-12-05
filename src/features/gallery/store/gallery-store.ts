import { create } from "zustand";

type GalleryState = {
  /** Índice de la captura abierta en grande, o null si el visor está cerrado. */
  openIndex: number | null;
  total: number;
  open: (index: number, total: number) => void;
  close: () => void;
  next: () => void;
  previous: () => void;
};

export const useGalleryStore = create<GalleryState>()((set) => ({
  openIndex: null,
  total: 0,
  open: (index, total) => set({ openIndex: index, total }),
  close: () => set({ openIndex: null }),
  next: () =>
    set((state) =>
      state.openIndex === null ? state : { openIndex: (state.openIndex + 1) % state.total },
    ),
  previous: () =>
    set((state) =>
      state.openIndex === null
        ? state
        : { openIndex: (state.openIndex - 1 + state.total) % state.total },
    ),
}));
