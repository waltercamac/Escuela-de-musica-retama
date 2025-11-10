// lib/drawerStore.ts
import { create } from 'zustand'

type DrawerState = {
  mainDrawerOpen: boolean
  openSubDrawerId: string | null
  setMainDrawerOpen: (value: boolean) => void
  setOpenSubDrawerId: (id: string | null) => void
  closeAllDrawers: () => void
}

export const useDrawerStore = create<DrawerState>((set) => ({
  mainDrawerOpen: false,
  openSubDrawerId: null,

  setMainDrawerOpen: (value) => set({ mainDrawerOpen: value }),
  setOpenSubDrawerId: (id) => set({ openSubDrawerId: id }),

  closeAllDrawers: () => set({ mainDrawerOpen: false, openSubDrawerId: null }),
}))
