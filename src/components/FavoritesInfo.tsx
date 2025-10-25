import { FaBookmark, FaStar } from "react-icons/fa6";
import useFavoritesStore from "../stores/useFavoritesStore";
import { SiMetacritic, SiRottentomatoes } from "react-icons/si";
import toast, { Toaster } from "react-hot-toast";

const FavoritesInfo = () => {
  const data = useFavoritesStore((state) => state.data);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  const handleFavorite = (id: string) => {
    toast.success("Successfully removed from favorites!");
    removeFavorite(id);
  };

  return (
    <div className="container mx-auto mt-14 h-fit rounded-t-xl bg-gray-800 p-5 lg:rounded-xl">
      <Toaster position="top-center" reverseOrder={false} />
      {data.length === 0 && (
        <h1 className="h-fit text-center text-2xl text-gray-400">
          No movies or series have been added!
        </h1>
      )}
      {data.map((movie) => (
        <div
          key={movie.imdbID}
          className="mt-5 border-b-2 border-b-gray-700 lg:flex lg:gap-x-10"
        >
          <div>
            <img
              src={movie?.Poster}
              alt={movie?.Title}
              className="mx-auto mb-5 cursor-pointer rounded-xl transition-all duration-300 hover:scale-105"
            />
          </div>
          <div className="w-full space-y-4">
            <div className="flex items-baseline justify-center gap-x-5">
              <h1 className="text-5xl font-bold text-white">{movie?.Title}</h1>
              <div className="flex flex-row-reverse">
                <FaBookmark
                  onClick={() => handleFavorite(movie.imdbID)}
                  className="cursor-pointer text-2xl text-indigo-500"
                />
              </div>
            </div>
            <div className="flex items-baseline justify-center gap-x-2 text-gray-400">
              <h1>({movie?.Year})</h1>
              <span>-</span>
              <h1>{movie?.Rated}</h1>
              <span>-</span>
              <h1>{movie?.Runtime}</h1>
            </div>
            <div className="flex items-center justify-center gap-x-5">
              <a
                href={`https://www.imdb.com/title/${movie?.imdbID}`}
                target="_blank"
              >
                <div className="flex items-center justify-center gap-x-1">
                  <FaStar className="text-2xl text-amber-300" />
                  <h1 className="text-xl text-amber-300">
                    {movie?.imdbRating}/10
                  </h1>
                </div>
              </a>
              {movie?.Ratings?.[1]?.Value && (
                <div className="flex items-center justify-center gap-x-1">
                  <SiRottentomatoes className="text-2xl text-red-500" />
                  <h1 className="text-xl text-red-500">
                    {movie.Ratings[1].Value}
                  </h1>
                </div>
              )}
              {movie?.Ratings?.[2]?.Value && (
                <div className="flex items-center justify-center gap-x-1">
                  <SiMetacritic className="text-2xl text-white" />
                  <h1 className="text-xl text-white">
                    {movie.Ratings[2].Value}
                  </h1>
                </div>
              )}
            </div>
            <h1 className="text-center text-white lg:text-start">
              {movie?.Plot}
            </h1>
            <div className="space-y-5 text-center lg:space-y-2">
              <div className="space-y-5 lg:space-y-2">
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Director: </h1>
                  <h1>{movie?.Director}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Writer: </h1>
                  <h1>{movie?.Writer}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Actors: </h1>
                  <h1>{movie?.Actors}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Awards: </h1>
                  <h1>{movie?.Awards}</h1>
                </div>
              </div>
              <div className="space-y-5 lg:space-y-2">
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Country: </h1>
                  <h1>{movie?.Country}</h1>
                </div>
                <div className="text-white lg:flex lg:items-center lg:gap-x-1">
                  <h1 className="text-lg font-bold">Language: </h1>
                  <h1>{movie?.Language}</h1>
                </div>
                {movie?.totalSeasons && (
                  <div className="text-white lg:flex lg:items-center lg:justify-between lg:gap-x-1">
                    <div className="lg:flex lg:items-center lg:gap-x-1">
                      <h1 className="text-lg font-bold">Total Seasons: </h1>
                      <h1>{movie.totalSeasons}</h1>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FavoritesInfo;
