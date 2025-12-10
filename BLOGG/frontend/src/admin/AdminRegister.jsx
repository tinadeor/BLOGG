import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { URL } from "../url";
import toast from "react-hot-toast";

const AdminRegister = () => {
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
      // console.log(res);
      setUsername(res.data.username);
      setEmail(res.data.email);
      setPassword(res.data.password);
      navigate("/adminLogin");
      toast.success(res.data.msg);
    } catch (err) {
      console.log(err);
      console.log(err.response.data.msg);
      toast.error(err.response.data.msg);
    }
  };
  return (
    <>
      <div className="flex items-center justify-between px-6 md:px-[200px] py-4">
        <h1 className="text-lg md:text-xl font-extrabold">
          <Link to="/">Blog Market</Link>
        </h1>
        <h3 className="font-medium border-b-4 border-transparent hover:border-black">
          <Link to="/adminLogin">Login</Link>
        </h3>
      </div>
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
            Register
          </button>

          <div className="flex justify-center items-center space-x-3">
            <p className=" font-medium">Already have an account?</p>
            <p className="text-gray-500 hover:text-black font-medium">
              <Link to="/adminLogin">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminRegister;
