import "./BodyView.css";
import { Link } from "react-router-dom";
import cuisines from "./data";

// Home view: one <article> per cuisine, like the original index.html.
function BodyView() {
  return (
    <div className="body">
      <h1 className="viewTitle">World Cuisines</h1>
      <p className="intro">Pick a cuisine to learn about its staples and signature dishes.</p>
      <div className="cardGrid">
        {cuisines.map((c) => (
          <article className="card" key={c.id}>
            <div className="cardHeading">
              <img src={c.icon} alt="" />
              <h1>{c.name}</h1>
            </div>
            <p>{c.summary}</p>
            <Link className="cardLink" to={`/cuisine/${c.id}`}>
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export default BodyView;
