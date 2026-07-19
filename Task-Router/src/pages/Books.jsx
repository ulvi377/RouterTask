import {
  NavLink,
  Outlet,
  useSearchParams,
} from "react-router-dom";

function Books() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  return (
    <div>
      <h1>Books Page</h1>

      <h3>Category: {category}</h3>

      <br />

      <NavLink to="/books/react?category=frontend">
        React Book
      </NavLink>

      <br />

      <NavLink to="/books/node?category=backend">
        Node Book
      </NavLink>

      <hr />

      <Outlet />
    </div>
  );
}

export default Books;