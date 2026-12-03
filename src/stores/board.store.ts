import { create } from 'zustand';

interface BoardStore {
  selectedBoardId: number | null;
  setSelectedBoardId: (boardId: number | null) => void;
}

export const useBoardStore = create<BoardStore>((set) => ({
  selectedBoardId: null,
  setSelectedBoardId: (boardId) => set({ selectedBoardId: boardId }),
}));
