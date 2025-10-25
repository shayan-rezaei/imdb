import FavoritesInfo from "../components/FavoritesInfo";
import Navbar from "../components/Navbar";

const Favorites = () => {
  return (
    <div className="overflow-y-auto bg-gray-700 lg:h-screen">
      <Navbar />
      <FavoritesInfo />
    </div>
  );
};

export default Favorites;
