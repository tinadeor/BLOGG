import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";

export const AdminContext = createContext({});

export function AdminContextProvider({ children }) {
  const [admin, setAdmin] = useState(false);
  const [adminMail, setAdminMail] = useState("");

  const [adminData, setAdminData] = useState({
    adminUsername: "",
    adminEmail: "",
    adminPassword: "",
    adminId: "",
  });

  const [counts, setCounts] = useState({
    adminCount: 0,
    postCount: 0,
    commentCount: 0,
    userCount: 0,
  });

  useEffect(() => {
    sessionStorage.setItem("adminData", JSON.stringify(adminData));
  }, [adminData]);

  useEffect(() => {
    fetchData();
    fetchAdmin();
  }, [adminMail]);

  const fetchAdmin = async () => {
    try {
      const adminRes = await axios.get(
        URL + `/api/admin/getAdmin?email=${adminMail}`
      );
      console.log(adminRes.data);

      const adminEmail = adminRes.data.email;
      const adminUsername = adminRes.data.username;
      const adminPassword = adminRes.data.password;
      const adminId = adminRes.data._id;

      setAdminData({
        adminUsername: adminUsername,
        adminEmail: adminEmail,
        adminPassword: adminPassword,
        adminId: adminId,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const fetchData = async () => {
    try {
      const [adminRes, postRes, commentRes, userRes] = await Promise.all([
        axios.get(URL + "/api/admin/countAdmin"),
        axios.get(URL + "/api/admin/countPost"),
        axios.get(URL + "/api/admin/countComment"),
        axios.get(URL + "/api/admin/countUser"),
      ]);

      setCounts({
        adminCount: adminRes.data.totalAdmin,
        postCount: postRes.data.totalPost,
        commentCount: commentRes.data.totalComment,
        userCount: userRes.data.totalUser,
      });
    } catch (err) {
      console.error("Error fetching data:", err);
      setAdmin(false); // Set admin to false if there's an error
    }
  };

  const clearSessionData = () => {
    // Remove adminData from session storage
    sessionStorage.removeItem("adminData");
    // Optionally, reset the adminData state to its initial value
    setAdminData({
      adminUsername: "",
      adminEmail: "",
      adminPassword: "",
      adminId: "",
    });
  };

  const handleLogOut = async () => {
    try {
      const res = await axios.get(URL + "/api/admin/logout", {
        withCredentials: true,
      });
      setAdmin(false);
      navigate("/");
      console.log(admin);
      toast.success("Logged out");
      clearSessionData();
      location.reload()
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        setAdmin,
        counts,
        adminData,
        setAdminData,
        adminMail,
        setAdminMail,
        clearSessionData,
        handleLogOut,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
