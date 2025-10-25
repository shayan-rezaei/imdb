import { create } from "zustand";
import { persist } from "zustand/middleware";

type SearchStore = {
  title: string;
  setTitle: (title: string) => void;
};

const useSearchStore = create<SearchStore>()(
  persist(
    (set) => ({
      title: "Breaking Bad",
      setTitle: (title) => set({ title }),
    }),
    { name: "title-storage" },
  ),
);

export default useSearchStore;
