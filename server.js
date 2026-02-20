const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 CONNECT DATABASE
mongoose.connect("mongodb://127.0.0.1:27017/miniblog")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log(err));

// 🔥 BLOG SCHEMA
const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  date: { type: Date, default: Date.now }
});

const Blog = mongoose.model("Blog", blogSchema);

// 🔥 CREATE BLOG
app.post("/create", async (req, res) => {
  try {
    const newBlog = new Blog(req.body);
    await newBlog.save();
    res.json("Blog Saved to Database ✅");
  } catch (err) {
    res.status(500).json(err);
  }
});

// 🔥 GET ALL BLOGS
app.get("/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ROOT
app.get("/", (req, res) => {
  res.send("MiniBlog Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});