import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";
import { FaPencil } from "react-icons/fa6";
import { MdDeleteForever } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AllUser = () => {
  const [rowData, setRowData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(URL + "/api/admin/getAllUsers", {
        withCredentials: "true",
      });
      // console.log(res.data);
      setRowData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const formatCreatedAt = (createdAt) => {
    const date = new Date(createdAt);
    return date.toLocaleString(); 
  };

  const updateUser = (id) => {
    navigate(`/admin/updateUser/${id}`);
  };

  const deleteUser = async (id) => {
    try {
      const res = await axios.delete(URL + `/api/admin/deleteUser/${id}`, {
        withCredentials: "true",
      });
      console.log(res);
      window.location.reload();
      toast.success(res.data.msg);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div class="table_container">
      <h1>All Users</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Created At</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {rowData.map((user, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{formatCreatedAt(user.createdAt)}</td>
              <td>
                <button
                  id="btn2"
                  onClick={() => {
                    updateUser(user._id);
                  }}
                >
                  <FaPencil />
                </button>
                <button
                  id="btn3"
                  onClick={() => {
                    deleteUser(user._id);
                  }}
                >
                  <MdDeleteForever />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUser;
