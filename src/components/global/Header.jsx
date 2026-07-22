import "./Header.css";

function Header() {
  return (
    <article className="demo-card">
      <p className="component-name">Header component</p>

      <h3>Build your next project</h3>

      <p>This button is supposed to be orange.</p>

      <button className="button">Buy now</button>

      <p className="class-information">
        JSX class: <code>className="button"</code>
      </p>
    </article>
  );
}

export default Header;