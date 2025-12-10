import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { URL } from "../url";
import toast from "react-hot-toast";

const AddAdmin = () => {
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        URL + "/api/admin/registerAdmin",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );
      setUsername(res.data.username);
      setEmail(res.data.email);
      setPassword(res.data.password);
      navigate("/admin");
      toast.success(res.data.msg);
    } catch (err) {
      console.log(err);
      console.log(err.response.data.msg);
      toast.error(err.response.data.msg);
    }
  };
  return (
    <>
      <div className="w-full flex justify-center items-center h-[80vh] ">
        <div className="flex flex-col justify-center items-center space-y-4 w-[80%] md:w-[25%]">
          <h1 className="text-xl font-bold text-left">
            Create an Admin account
          </h1>
          <input
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border-2 border-black outline-0 rounded-lg"
            type="text"
            placeholder="Enter your username"
          />
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border-2 border-black outline-0 rounded-lg"
            type="text"
            placeholder="Enter your email"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border-2 border-black outline-0 rounded-lg"
            type="password"
            placeholder="Enter your password"
          />
          <button
            onClick={handleRegister}
            className="w-full px-4 py-3 text-lg font-bold text-white bg-black hover:bg-gray-500 hover:text-black rounded-lg"
          >
            Add Admin
          </button>
        </div>
      </div>
    </>
  );
};

export default AddAdmin;
