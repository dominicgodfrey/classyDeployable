import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header>
      <h1>Classy</h1>
      <nav>
        {user && <NavLink to="/" end>Reviews</NavLink>}
        {user && <NavLink to="/about">About</NavLink>}
        {user && <NavLink to="/notes/new">Post a Review</NavLink>}
        {!user && <NavLink to="/login">Log in</NavLink>}
        {!user && <NavLink to="/register">Register</NavLink>}
        {user && <span>Hi, {user.name}</span>}
        {user && <button onClick={logout}>Log out</button>}
      </nav>
    </header>
  );
}

