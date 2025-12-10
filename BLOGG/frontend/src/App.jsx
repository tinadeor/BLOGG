import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostDetails from "./pages/PostDetails";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import AdminEditPost from "./admin/EditPost";
import Profile from "./pages/Profile";
import { UserContextProvider } from "./context/UserContext";
import MyBlogs from "./pages/MyBlogs";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Toaster } from "react-hot-toast";
import Header from "./admin/Header";
import AdminHome from "./admin/AdminHome";
import AdminProfile from "./admin/Profile";
import AllAdmins from "./admin/AllAdmins";
import AllPosts from "./admin/AllPosts";
import AllUser from "./admin/AllUser";
import AllComments from "./admin/AllComments";
import AdminLogin from "./admin/AdminLogin";
import AdminRegister from "./admin/AdminRegister";
import { AdminContextProvider } from "./context/AdminContext";
import UpdateAdmin from "./admin/UpdateAdmin";
import AddPost from "./admin/AddPost";
import AddAdmin from "./admin/AddAdmin";
import UpdateAdminById from "./admin/UpdateAdminById";
import UpdateUser from "./admin/UpdateUser";
import AddUser from "./admin/AddUser";

const App = () => {
  return (
    <UserContextProvider>
      <AdminContextProvider>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/register" element={<Register />} />
          <Route exact path="/write" element={<CreatePost />} />
          <Route exact path="/posts/post/:id" element={<PostDetails />} />
          <Route exact path="/edit/:id" element={<EditPost />} />
          <Route exact path="/myblogs/:id" element={<MyBlogs />} />
          <Route exact path="/profile/:id" element={<Profile />} />
          <Route exact path="/about" element={<About />} />
          <Route exact path="/contact" element={<Contact />} />
          <Route exact path="/adminLogin" element={<AdminLogin />} />
          <Route exact path="/adminRegister" element={<AdminRegister />} />

          {/* Admin routes */}

          <Route path="/admin" element={<Header />}>
            <Route index element={<AdminHome />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/allAdmins" element={<AllAdmins />} />
            <Route path="/admin/allPosts" element={<AllPosts />} />
            <Route path="/admin/allUsers" element={<AllUser />} />
            <Route path="/admin/allComments" element={<AllComments />} />
            <Route path="/admin/UpdateAdmin" element={<UpdateAdmin />} />
            <Route path="/admin/UpdateAdmin/:id" element={<UpdateAdminById />} />
            <Route path="/admin/UpdateUser/:id" element={<UpdateUser />} />
            <Route path="/admin/edit/:id" element={<AdminEditPost />} />
            <Route path="/admin/addPost" element={<AddPost />} />
            <Route path="/admin/addAdmin" element={<AddAdmin />} />
            <Route path="/admin/addUser" element={<AddUser />} />
          </Route>
        </Routes>
        <Toaster />
      </AdminContextProvider>
    </UserContextProvider>
  );
};

export default App;
