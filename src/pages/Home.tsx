import Navbar from "../components/Navbar";
import MovieInfo from "../components/MovieInfo";

const Home = () => {
  return (
    <div className="h-fit bg-gray-700 lg:h-screen">
      <Navbar />
      <MovieInfo />
    </div>
  );
};

export default Home;
