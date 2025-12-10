import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { URL } from "../url";
import { AdminContext } from "../context/AdminContext";
import toast from "react-hot-toast";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { admin, setAdmin, setAdminMail } = useContext(AdminContext);
  const navigate = useNavigate();
  // console.log(admin);

  useEffect(() => {
    if (admin) {
      navigate("/admin");
    }
  }, [admin, navigate]);

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        URL + "/api/admin/loginAdmin",
        { email, password },
        { withCredentials: true }
      );

      // const adminRes = await axios.get(
      //   URL + `/api/admin/getAdmin?email=${email}`
      // );

      setAdminMail(email);
      setAdmin(true);
      // console.log(res);
      navigate("/admin");
    } catch (err) {
      console.log(err);
      toast.error(err.response.data.msg);
    }
  };

  if (admin) {
    navigate("/admin");
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between px-6 md:px-[200px] py-4">
          <h1 className="text-lg md:text-xl font-extrabold">
            <Link to="/">Blog Market</Link>
          </h1>
          <h3 className="font-medium border-b-4 border-transparent hover:border-black">
            <Link to="/adminRegister">Register</Link>
          </h3>
        </div>
        <div className="w-full flex justify-center items-center h-[80vh] ">
          <div className="flex flex-col justify-center items-center space-y-4 w-[80%] md:w-[25%]">
            <h1 className="text-xl font-bold text-left">Admin Login</h1>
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
              onClick={handleLogin}
              className="w-full px-4 py-3 text-lg font-bold text-white bg-black hover:bg-gray-500 hover:text-black rounded-lg"
            >
              Log in
            </button>

            <div className="flex justify-center items-center space-x-3">
              <p className="font-medium">New here?</p>
              <p className="text-gray-500 hover:text-black font-medium">
                <Link to="/adminRegister">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
