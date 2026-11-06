import { Link } from "react-router-dom";

function NotFoundView() {
  return (
    <div className="cuisineView">
      <h1>Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NotFoundView;
