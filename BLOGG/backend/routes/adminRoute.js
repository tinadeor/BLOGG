const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Admin = require("../models/Admin");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//REGISTER ADMIN
router.post("/registerAdmin", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    let user = await Admin.findOne({ $or: [{ email }, { username }] });
    if (user) {
      res.status(400).json({ msg: "Admin already exist" });
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hashSync(password, salt);
      const newUser = new Admin({ username, email, password: hashedPassword });
      const savedUser = await newUser.save();
      res.status(200).json({ msg: "Admin Created" });
    }
  } catch (err) {
    res.status(500).json(err);
    console.log(err);
  }
});

//UPDATE ADMIN
router.put("/updateAdmin/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const { username, email, password } = req.body;

    // Find the admin by id
    let admin = await Admin.findById(id);

    // If admin not found
    if (!admin) {
      return res.status(404).json({ msg: "Admin not found" });
    }

    // Update admin fields
    admin.username = username;
    admin.email = email;

    // Check if password is provided for updating
    if (password) {
      // Hash the new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      admin.password = hashedPassword;
    }

    // Save the updated admin
    await admin.save();

    res.status(200).json({ msg: "Admin updated successfully" });
  } catch (error) {
    console.error("Error updating admin:", error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

//Login ADMIN
router.post("/loginAdmin", async (req, res) => {
  try {
    const user = await Admin.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json({ msg: "Admin not found!" });
    }
    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) {
      return res.status(401).json({ msg: "Wrong Credentials!" });
    }
    const token2 = jwt.sign(
      { _id: user._id, username: user.username, email: user.email },
      process.env.SECRET,
      { expiresIn: "3d" }
    );

    const { password, ...info } = user._doc;
    res
      .cookie("token2", token2)
      .status(200)
      .json({ msg: "Admin Login successfull" });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/logout", async (req, res) => {
  try {
    res
      .clearCookie("token2", { sameSite: "none", secure: true })
      .status(200)
      .json({ msg: "Admin logged out successfully!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//REFETCH USER
router.get("/refetch", (req, res) => {
  const token = req.cookies.token;
  jwt.verify(token, process.env.SECRET, {}, async (err, data) => {
    if (err) {
      return res.status(404).json(err);
    }
    res.status(200).json(data);
  });
});

//REFETCH ADMIN
router.get("/getAdmin", async (req, res) => {
  const { email } = req.query;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ msg: "Admin not found" });
    }
    res.status(200).json(admin); // Return user document
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

//REFETCH ADMIN BY ID
router.get("/getAdmin/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({ msg: "Admin not found" });
    }
    res.status(200).json(admin); // Return user document
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

// DELETE ADMIN
router.delete("/deleteAdmin/:id", async (req, res) => {
  const { id } = req.params;
  try {
    let admin = await Admin.findById(id);
    if (!admin) {
      return res.status(404).json({ msg: "Admin not found" });
    } else {
      admin = await Admin.findByIdAndDelete(id);
      res.status(200).json({ msg: "Admin deleted" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

// Count Admins
router.get("/countAdmin", async (req, res) => {
  try {
    const totalAdmin = await Admin.countDocuments();
    res.status(200).json({ totalAdmin });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Count Post
router.get("/countPost", async (req, res) => {
  try {
    const totalPost = await Post.countDocuments();
    res.status(200).json({ totalPost });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Count Comment
router.get("/countComment", async (req, res) => {
  try {
    const totalComment = await Comment.countDocuments();
    res.status(200).json({ totalComment });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Count users
router.get("/countUser", async (req, res) => {
  try {
    const totalUser = await User.countDocuments();
    res.status(200).json({ totalUser });
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ALL Admins
router.get("/getAllAdmins", async (req, res) => {
  try {
    const totalAdmin = await Admin.find();
    res.status(200).json({ totalAdmin });
  } catch (error) {
    console.log(error);
    res.status(500).json(err);
  }
});

// GET ALL USER
router.get("/getAllUsers", async (req, res) => {
  try {
    const AllUsers = await User.find();
    res.status(200).json(AllUsers);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.log(error);
  }
});

// GET ALL POST
router.get("/getAllPost", async (req, res) => {
  try {
    const AllPosts = await Post.find();
    res.status(200).json(AllPosts);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.log(error);
  }
});

// GET ALL COMMENTS
router.get("/getAllComment", async (req, res) => {
  try {
    const AllComments = await Comment.find();
    res.status(200).json(AllComments);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.log(error);
  }
});

//CREATE
router.post("/create", async (req, res) => {
  try {
    const newPost = new Post(req.body);
    // console.log(req.body)
    const savedPost = await newPost.save();
    res.status(200).json(savedPost);
  } catch (err) {
    res.status(500).json(err);
  }
});

//UPDATE POST
router.put("/edit/:id", async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json(updatedPost);
  } catch (err) {
    res.status(500).json(err);
  }
});

//DELETE POST
router.delete("/delete/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    await Comment.deleteMany({ postId: req.params.id });
    res.status(200).json({ msg: "Post  Deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//REFETCH USER BY ID
router.get("/getUser/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }
    res.status(200).json(user); // Return user document
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

//UPDATE User
router.put("/updateUser/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const { username, email, password } = req.body;

    // Find the admin by id
    let user = await User.findById(id);

    // If admin not found
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Update admin fields
    user.username = username;
    user.email = email;

    // Check if password is provided for updating
    if (password) {
      // Hash the new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user.password = hashedPassword;
    }

    // Save the updated admin
    await user.save();

    res.status(200).json({ msg: "User updated successfully" });
  } catch (error) {
    console.error("Error updating User:", error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

// DELETE USER
router.delete("/deleteUser/:id", async (req, res) => {
  const { id } = req.params;
  try {
    let user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    } else {
      user = await User.findByIdAndDelete(id);
      res.status(200).json({ msg: "User deleted" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});

//REGISTER ADMIN
router.post("/registerUser", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      res.status(400).json({ msg: "User already exist" });
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hashSync(password, salt);
      const newUser = new User({ username, email, password: hashedPassword });
      const savedUser = await newUser.save();
      res.status(200).json({ msg: "User Created" });
    }
  } catch (err) {
    res.status(500).json(err);
    console.log(err);
  }
});

//UPDATE
router.put("/updateComment/:id", async (req, res) => {
  try {
    const updatedComment = await Comment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({ msg: "Comment Updated" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//DELETE
router.delete("/deleteComment/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const deletedComment = await Comment.findByIdAndDelete(id);

    if (!deletedComment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    res.status(200).json({ msg: "Comment Deleted!" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
