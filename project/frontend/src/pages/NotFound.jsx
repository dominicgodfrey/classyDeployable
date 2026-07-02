import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404 - Classy page not found</h1>
      <p>We could not find that review or page.</p>
      <Link to="/">Back to all reviews</Link>
    </section>
  );
}
