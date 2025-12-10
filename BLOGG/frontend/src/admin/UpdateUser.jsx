import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateUser = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get(URL + `/api/admin/getUser/${id}`, {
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

  const updateUser = async (e) => {
    e.preventDefault();
    try {
      const updatedUserData = {
        username: username,
        email: email,
        password: password,
      };

      if (password) {
        updatedUserData.password = password;
      }
      const res = await axios.put(
        URL + `/api/admin/updateUser/${id}`,
        updatedUserData
      );
      console.log(res);
      navigate("/admin/allUsers");
      toast.success("User Updated");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="profile__container">
      <h1>Update User</h1>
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
          <button id="update" onClick={updateUser}>
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateUser;
