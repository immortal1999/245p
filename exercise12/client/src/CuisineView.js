import "./CuisineView.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import cuisines from "./data";
import NotFoundView from "./NotFoundView";

function CuisineView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const index = cuisines.findIndex((c) => c.id === id);
  if (index === -1) return <NotFoundView />;

  const cuisine = cuisines[index];
  const prev = cuisines[(index - 1 + cuisines.length) % cuisines.length];
  const next = cuisines[(index + 1) % cuisines.length];

  return (
    <article className="cuisineView">
      <button className="backButton" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="cuisineHeading">
        <img src={cuisine.icon} alt="" />
        <h1>{cuisine.name}</h1>
      </div>

      <p>{cuisine.summary}</p>

      <h3>Signature dishes</h3>
      <ul className="dishList">
        {cuisine.dishes.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <a href={cuisine.wiki} target="_blank" rel="noopener noreferrer">
        Learn more on Wikipedia
      </a>

      <div className="pager">
        <Link to={`/cuisine/${prev.id}`}>← {prev.name}</Link>
        <Link to="/">Home</Link>
        <Link to={`/cuisine/${next.id}`}>{next.name} →</Link>
      </div>
    </article>
  );
}

export default CuisineView;
