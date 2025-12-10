import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AllComments = () => {
  const [rowData, setRowData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(URL + "/api/admin/getAllComment", {
        withCredentials: true, 
      });
      fetchUserData(res.data); 
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUserData = async (comments) => {
    try {
      const userPromises = comments.map((comment) =>
        axios.get(URL + `/api/users/${comment.userId}`, {
          withCredentials: true,
        })
      );
      const users = await Promise.all(userPromises);
      const userData = users.map((user) => user.data);
      const updatedComments = comments.map((comment, index) => ({
        ...comment,
        user: userData[index],
      }));
      setRowData(updatedComments);
    } catch (error) {
      console.log(error);
    }
  };

  const formatCreatedAt = (createdAt) => {
    const date = new Date(createdAt);
    return date.toLocaleString();
  };

  const viewComment = (id) => {
    navigate(`/posts/post/${id}`);
  };

  const deleteComment = async (id) => {
    try {
      const res = await axios.delete(URL + `/api/admin/deleteComment/${id}`, {
        withCredentials: "true",
      });
      toast.success(res.data.msg);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="table_container">
      <h1>All Comments</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Author</th>
            <th>In Response To</th>
            <th>Comment</th>
            <th>Created At</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {rowData.map((comment, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{comment.author}</td>
              <td>
                {comment.user ? `${comment.user.username} ` : comment.userId}
              </td>
              <td>{comment.comment}</td>
              <td>{formatCreatedAt(comment.createdAt)}</td>
              <td className="btnBox">
                <button id="btn1" onClick={() => viewComment(comment.postId)}>
                  <FaEye />
                </button>

                <button id="btn3" onClick={() => deleteComment(comment._id)}>
                  <RiDeleteBin6Fill />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllComments;
