import { useQuery } from "@tanstack/react-query";
import { FaRegBookmark, FaStar } from "react-icons/fa6";
import { SiMetacritic, SiRottentomatoes } from "react-icons/si";
import { OrbitProgress } from "react-loading-indicators";
import toast, { Toaster } from "react-hot-toast";

import Search from "./Search";
import useSearchStore from "../stores/useSearchStore";
import useFavoritesStore from "../stores/useFavoritesStore";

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

const MovieInfo = () => {
  const title = useSearchStore((state) => state.title);
  const addFavorites = useFavoritesStore((state) => state.addFavorite);

  const queryKey = ["data", title];
  const queryFn = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?t=${title}&apikey=d5dcc3b`,
    );
    return res.json();
  };

  const { data, isPending } = useQuery<Movie>({ queryKey, queryFn });

  const handleFavorites = (data: Movie) => {
    toast.success("Successfully added to favorites!");
    addFavorites(data);
  };

  return (
    <div className="container mx-auto mt-14 h-screen rounded-t-xl bg-gray-800 p-5 lg:h-fit lg:rounded-xl">
      <Toaster position="top-center" reverseOrder={false} />
      <Search />
      {isPending ? (
        <div className="h-screen text-center lg:h-96">
          <OrbitProgress color="#fff" size="medium" text="" textColor="" />
        </div>
      ) : data?.Error ? (
        <h1 className="mb-14 text-center text-2xl font-semibold text-red-500">
          Sorry, it seems the movie or series you’re looking for doesn’t exist!
        </h1>
      ) : (
        <div className="gap-x-10 lg:flex">
          <div>
            <img
              src={data?.Poster}
              alt={data?.Title}
              className="mx-auto mb-5 cursor-pointer rounded-xl transition-all duration-300 hover:scale-105"
            />
          </div>
          <div className="w-full space-y-4">
            <div className="flex items-baseline justify-center gap-x-5">
              <h1 className="text-5xl font-bold text-white">{data?.Title}</h1>
              <div className="flex flex-row-reverse">
                <FaRegBookmark
                  onClick={() => handleFavorites(data!)}
                  className="cursor-pointer text-2xl text-white"
                />
              </div>
            </div>
            <div className="flex items-baseline justify-center gap-x-2 text-gray-400">
              <h1>({data?.Year})</h1>
              <span>-</span>
              <h1>{data?.Rated}</h1>
              <span>-</span>
              <h1>{data?.Runtime}</h1>
            </div>
            <div className="flex items-center justify-center gap-x-5">
              <a
                href={`https://www.imdb.com/title/${data?.imdbID}`}
                target="_blank"
              >
                <div className="flex items-center justify-center gap-x-1">
                  <FaStar className="text-2xl text-amber-300" />
                  <h1 className="text-xl text-amber-300">
                    {data?.imdbRating}/10
                  </h1>
                </div>
              </a>
              {data?.Ratings?.[1]?.Value && (
                <div className="flex items-center justify-center gap-x-1">
                  <SiRottentomatoes className="text-2xl text-red-500" />
                  <h1 className="text-xl text-red-500">
                    {data.Ratings[1].Value}
                  </h1>
                </div>
              )}
              {data?.Ratings?.[2]?.Value && (
                <div className="flex items-center justify-center gap-x-1">
                  <SiMetacritic className="text-2xl text-white" />
                  <h1 className="text-xl text-white">
                    {data.Ratings[2].Value}
                  </h1>
                </div>
              )}
            </div>
            <h1 className="text-center text-white lg:text-start">
              {data?.Plot}
            </h1>
            <div className="space-y-5 text-center lg:space-y-2">
              <div className="space-y-5 lg:space-y-2">
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Director: </h1>
                  <h1>{data?.Director}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Writer: </h1>
                  <h1>{data?.Writer}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Actors: </h1>
                  <h1>{data?.Actors}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Awards: </h1>
                  <h1>{data?.Awards}</h1>
                </div>
              </div>
              <div className="space-y-5 lg:space-y-2">
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Country: </h1>
                  <h1>{data?.Country}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Language: </h1>
                  <h1>{data?.Language}</h1>
                </div>
                {data?.totalSeasons && (
                  <div className="text-white lg:flex lg:items-center lg:justify-between lg:gap-x-1">
                    <div className="lg:flex lg:items-center lg:gap-x-1">
                      <h1 className="text-lg font-bold">Total Seasons: </h1>
                      <h1>{data.totalSeasons}</h1>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieInfo;
