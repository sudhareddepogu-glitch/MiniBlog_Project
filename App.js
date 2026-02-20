import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const createBlog = async () => {
    try {
      await axios.post("http://localhost:5000/create", {
        title,
        content,
        author
      });

      fetchBlogs();
      setTitle("");
      setContent("");
      setAuthor("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>MiniBlog Website</h1>

      <div className="form">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <textarea
          placeholder="Write your blog..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={createBlog}>Post Blog</button>
      </div>

      <div className="blogs">
        {blogs.map((blog) => (
          <div key={blog._id} className="blog-card">
            <h2>{blog.title}</h2>
            <p>{blog.content}</p>
            <small>By {blog.author}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;