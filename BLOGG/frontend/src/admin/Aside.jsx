import React, { useContext } from "react";
import { FcSearch } from "react-icons/fc";
import { FcHome } from "react-icons/fc";
import { FaPowerOff } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { URL } from "../url";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import toast from "react-hot-toast";

const Aside = () => {
  const { admin, setAdmin,clearSessionData } = useContext(AdminContext);
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      const res = await axios.get(URL + "/api/admin/logout", {
        withCredentials: true,
      });
      setAdmin(false);
      navigate("/");
      toast.success("Logged out");
      clearSessionData();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <aside className="search-wrap">
      <div className="search">
        <label htmlFor="search">
          <FcSearch />
          <input type="text" id="search" />
        </label>
      </div>

      <div className="user-actions">
        <Link to="/">
          <FcHome />
        </Link>

        <button onClick={handleLogOut}>
          <FaPowerOff color="red" />
        </button>
      </div>
    </aside>
  );
};

export default Aside;
