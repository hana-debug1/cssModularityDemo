import "./Header.css";

function Header() {
  return (
    <article className="card">
      <span className="componentLabel">Header component</span>
      <h2>Build your next project</h2>
      <p>This button should be orange.</p>

      <button className="button">Buy now</button>
    </article>
  );
}

export default Header;