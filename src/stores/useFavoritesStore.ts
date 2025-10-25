import { create } from "zustand";
import { persist } from "zustand/middleware";

type Movie = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbID: string;
  type: string;
  totalSeasons?: string;
  Error: string;
};

type FavoritesStore = {
  data: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (imdbID: string) => void;
};

const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      data: [],

      addFavorite: (movie) =>
        set((state) => {
          const alreadyExists = state.data.some(
            (m) => m.imdbID === movie.imdbID,
          );
          if (alreadyExists) return state;
          return { data: [...state.data, movie] };
        }),

      removeFavorite: (imdbID) =>
        set((state) => ({
          data: state.data.filter((m) => m.imdbID !== imdbID),
        })),
    }),
    { name: "favorites-storage" },
  ),
);

export default useFavoritesStore;
