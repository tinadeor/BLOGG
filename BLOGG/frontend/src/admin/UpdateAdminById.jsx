import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateAdminById = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);

  useEffect(() => {
    fetchAdmin();
  }, []);

  const fetchAdmin = async () => {
    try {
      const res = await axios.get(URL + `/api/admin/getAdmin/${id}`, {
        withCredentials: true,
      });
      console.log(res);
      setUsername(res.data.username);
      setEmail(res.data.email);
    } catch (error) {
      console.error("Error fetching admin:", error);
      toast.error("Failed to fetch admin");
    }
  };

  const updateAdmin = async (e) => {
    e.preventDefault();
    try {
      const updatedAdminData = {
        username: username,
        email: email,
        password:password
      };

      if (password) {
        updatedAdminData.adminPassword = password;
      }
      const res = await axios.put(
        URL + `/api/admin/updateAdmin/${id}`,
        updatedAdminData
      );
      console.log(res);
      navigate("/admin/allAdmins");
      toast.success("Admin Updated");
    } catch (error) {}
  };

  return (
    <div className="profile__container">
      <h1>Update Admin</h1>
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

export default UpdateAdminById;
