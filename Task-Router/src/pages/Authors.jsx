import { NavLink, Outlet } from "react-router-dom";

function Authors() {
  return (
    <div>
      <h1>Authors</h1>

      <NavLink to="/authors/1?tab=about">
        Author 1
      </NavLink>

      <br />

      <NavLink to="/authors/2?tab=books">
        Author 2
      </NavLink>

      <hr />

      <Outlet />
    </div>
  );
}

export default Authors;