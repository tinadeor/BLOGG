import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import { URL } from "../url";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Profile = () => {
  const { adminData, setAdmin, handleLogOut } = useContext(AdminContext);
  const navigate = useNavigate();

  const handleDelete = async () => {
    const id = adminData.adminId;
    try {
      const res = await axios.delete(URL + `/api/admin/deleteAdmin/${id}`, {
        withCredentials: "true",
      });
      // console.log(res);
      setAdmin(false);
      navigate("/");
      toast.success(res.data.msg);
      handleLogOut();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="profile__container">
      <h1>Profile</h1>
      <div className="profile__form">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          value={adminData.adminUsername}
          disabled
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={adminData.adminEmail}
          disabled
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          value={adminData.adminPassword}
          disabled
        />

        <div className="btns">
          <button
            id="update"
            onClick={() => {
              navigate("/admin/UpdateAdmin");
            }}
          >
            Update
          </button>
          <button id="delete" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
