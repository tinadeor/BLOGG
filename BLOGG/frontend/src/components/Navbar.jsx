import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useContext, useState } from "react";
import Menu from "./Menu";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  const [prompt, setPrompt] = useState("");
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();
  const path = useLocation().pathname;

  const showMenu = () => {
    setMenu(!menu);
  };

  const { user } = useContext(UserContext);

  return (
    <div className="flex items-center justify-between px-6 md:px-[200px] py-4">
      <h1 className="text-lg md:text-xl font-extrabold border-b-4 border-transparent hover:border-black">
        <Link to="/">Blog Market</Link>
      </h1>
      {path === "/" && (
        <div className="flex justify-center items-center space-x-0 border-solid border-4 border-black-600 rounded-full px-4 py-1">
          <input
            onChange={(e) => setPrompt(e.target.value)}
            className="outline-none px-3 py-1"
            placeholder="Search a post"
            type="text"
          />
          <p
            onClick={() =>
              navigate(prompt ? "?search=" + prompt : navigate("/"))
            }
            className="cursor-pointer"
          >
            <i className="fa-solid fa-magnifying-glass"></i>
          </p>
        </div>
      )}
      <div className="hidden md:flex items-center justify-center space-x-2 md:space-x-4 gap-2">
        <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
          <Link to="/">Home</Link>
        </h3>
        <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
          <Link to="/about">About</Link>
        </h3>
        <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
          <Link to="/contact">Contact</Link>
        </h3>
        {user ? (
          <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
            <Link to="/write">Write</Link>
          </h3>
        ) : (
          <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
            <Link to="/login">Login</Link>
          </h3>
        )}
        {user ? (
          <div onClick={showMenu}>
            <p className="cursor-pointer relative">
              <FaBars />
            </p>
            {menu && <Menu />}
          </div>
        ) : (
          <h3 className="font-semibold border-b-4 border-transparent hover:border-black">
            <Link to="/register">Register</Link>
          </h3>
        )}
      </div>
      <div onClick={showMenu} className="md:hidden text-lg">
        <p className="cursor-pointer relative">
          <FaBars />
        </p>
        {menu && <Menu />}
      </div>
    </div>
  );
};

export default Navbar;
