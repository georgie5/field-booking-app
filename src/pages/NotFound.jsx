import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div>
      <h1>Not found</h1>
      <Link to={"/"}>
        <button>Go to client Home</button>
      </Link>
    </div>
  );
};
