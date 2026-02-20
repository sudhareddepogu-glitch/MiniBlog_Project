import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>MiniBlog</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/create">Create Post</Link>
      </div>
    </div>
  );
}

export default Navbar;