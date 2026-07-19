import { NavLink } from "react-router-dom";

function Header() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>

      <NavLink to="/books">Books</NavLink>

      <NavLink to="/authors">Authors</NavLink>
    </nav>
  );
}

export default Header;