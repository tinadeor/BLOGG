import React, { useEffect, useState } from "react";
import axios from "axios";
import { URL } from "../url";
import { FaPencil } from "react-icons/fa6";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { IF } from "../url";
import toast from "react-hot-toast";

const AllPosts = () => {
  const [rowData, setRowData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(URL + "/api/admin/getAllPost", {
        withCredentials: "true",
      });
      setRowData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const viewPost = (id) => {
    navigate(`/posts/post/${id}`);
  };

  const editPost = (id) => {
    navigate(`/admin/edit/${id}`);
  };

  const handleDeletePost = async (postId) => {
    try {
      const res = await axios.delete(URL + "/api/admin/delete/" + postId, {
        withCredentials: true,
      });
      window.location.reload();
      toast.success("Post Deleted");
    } catch (err) {
      console.log(err);
    }
  };

  const formatCreatedAt = (createdAt) => {
    const date = new Date(createdAt);
    return date.toLocaleString();
  };

  function shortString(str) {
    if (str.length > 100) {
      return str.substring(0, 100) + "...";
    } else {
      return str;
    }
  }

  return (
    <div class="table_container">
      <h1>All Posts</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Author</th>
            <th>Photo</th>
            <th>Title</th>
            <th>Description</th>
            <th>Created At</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {rowData.map((post, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{post.username}</td>
              <td>
                <div className="imgBox">
                  <img src={IF + post.photo} alt="" />
                </div>
              </td>
              <td>{shortString(post.title)}</td>

              <td>{shortString(post.desc)}</td>
              <td>{formatCreatedAt(post.createdAt)}</td>
              <td className="btnBox">
                <button id="btn1" onClick={() => viewPost(post._id)}>
                  <FaEye />
                </button>
                <button id="btn2" onClick={() => editPost(post._id)}>
                  <FaPencil  />
                </button>
                <button id="btn3" onClick={() => handleDeletePost(post._id)}>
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

export default AllPosts;
