import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header>
      <p>Fitness Trackr</p>
      <nav>
        <NavLink to = "/">Home</NavLink>
        <NavLink to = "/activities">Activities</NavLink>
        <NavLink to = "/login">Login</NavLink>
        <NavLink to = "/register">Register</NavLink>
      </nav>
    </header>
  );
}
