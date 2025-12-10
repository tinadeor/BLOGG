import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { URL } from "../url";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateAdmin = () => {
  const { adminData, setAdminData } = useContext(AdminContext);
  const [username, setUsername] = useState(adminData.adminUsername);
  const [email, setEmail] = useState(adminData.adminEmail);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve adminData from session storage
    const storedAdminData = sessionStorage.getItem("adminData");
    if (storedAdminData) {
      setAdminData(JSON.parse(storedAdminData));
    }
  }, []);

  const updateAdmin = async (e) => {
    e.preventDefault();
    try {
      const updatedAdminData = {
        ...adminData,
        username: username,
        email: email,
        password: password,
      };

      if (password) {
        updatedAdminData.adminPassword = password;
      }

      // Make API call to update admin
      const response = await axios.put(
        URL + `/api/admin/updateAdmin/${adminData.adminId}`,
        updatedAdminData
      );
      // console.log(response.data);

      // Update adminData in context with updated values
      setAdminData(updatedAdminData);
      navigate("/admin");
      toast.success(response.data.msg);
    } catch (error) {
      console.error("Error updating admin:", error);
      // Handle error
    }
  };

  return (
    <div className="profile__container">
      <h1>Profile</h1>
      <form className="profile__form">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">New Password</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="btns">
          <button id="update" onClick={updateAdmin}>
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateAdmin;
