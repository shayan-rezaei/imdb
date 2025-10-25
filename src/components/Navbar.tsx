import { BiSolidCameraMovie } from "react-icons/bi";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div className="container mx-auto flex items-center gap-x-10 rounded-b-xl bg-gray-800 p-5">
        <BiSolidCameraMovie className="cursor-pointer text-5xl text-white" />
        <NavLink
          to="/"
          className={({ isActive }) =>
            `border-b-2 border-gray-800 py-1 text-xl font-semibold ${isActive ? "border-b-2 border-indigo-500 text-indigo-500" : "text-white"}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `border-b-2 border-gray-800 py-1 text-xl font-semibold ${isActive ? "border-b-2 border-indigo-500 text-indigo-500" : "text-white"}`
          }
        >
          favorites
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
