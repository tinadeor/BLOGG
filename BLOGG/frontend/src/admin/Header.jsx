import React, { useContext, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { FcManager } from "react-icons/fc";
import { FaAddressCard } from "react-icons/fa";
import { FcBusinessman } from "react-icons/fc";
import { FcComments } from "react-icons/fc";
import { RiArticleFill } from "react-icons/ri";
import { FcPlus } from "react-icons/fc";
import { FaUserPlus } from "react-icons/fa";
import { ImHome3 } from "react-icons/im";
import Aside from "./Aside";
import "./style.css";
import { AdminContext } from "../context/AdminContext";

const Header = () => {
  const { adminData, setAdminData } = useContext(AdminContext);

  useEffect(() => {
    const storedAdminData = sessionStorage.getItem("adminData");
    if (storedAdminData) {
      setAdminData(JSON.parse(storedAdminData));
    }
  }, []);

  return (
    <>
      <div className="admin">
        <div className="dashboard">
          <Aside />
          <header className="menu-wrap">
            <figure className="user">
              <div className="user-avatar">
                <img
                  src="https://images.unsplash.com/photo-1440589473619-3cde28941638?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=42ebdb92a644e864e032a2ebccaa25b6&auto=format&fit=crop&w=100&q=80"
                  alt="Amanda King"
                />
              </div>
              <figcaption>
                <Link to="/admin/Profile">{adminData.adminEmail}</Link>
              </figcaption>
            </figure>

            <nav>
              <section className="dicover">
                <h3>Admin</h3>

                <ul>
                  <li>
                    <Link to="/admin">
                      <ImHome3 />
                      Home
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/profile">
                      <FaAddressCard />
                      Profile
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/allAdmins">
                      <FcManager />
                      Admins
                    </Link>
                  </li>
                </ul>
              </section>

              <section className="tools">
                <h3>User</h3>

                <ul>
                  <li>
                    <Link to="/admin/allUsers">
                      <FcBusinessman />
                      All Users
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/allPosts">
                      <RiArticleFill />
                      All Posts
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/allComments">
                      <FcComments />
                      All Comments
                    </Link>
                  </li>
                </ul>
              </section>

              <section className="tools">
                <h3>Add</h3>

                <ul>
                  <li>
                    <Link to="/admin/addAdmin">
                      <FaUserPlus />
                      Add Admin
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/addUser">
                      <FcBusinessman />
                      Add Users
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/addPost">
                      <FcPlus />
                      Add Post
                    </Link>
                  </li>
                </ul>
              </section>
            </nav>
          </header>
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Header;
