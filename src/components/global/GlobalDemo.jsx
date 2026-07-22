import Header from "./Header";
import Content from "./Content";

function GlobalDemo() {
  return (
    <section className="demo-section">
      <div className="demo-heading">
        <span className="badge badge--problem">Conflict</span>

        <h2>1. Global CSS</h2>

        <p>
          Both components use the class name <code>button</code>. Because normal
          CSS is global, one stylesheet can override the other.
        </p>
      </div>

      <div className="demo-grid">
        <Header />
        <Content />
      </div>

      <div className="result result--problem">
        <strong>Result:</strong> Both buttons receive the same winning global
        style, even though they belong to different components.
      </div>
    </section>
  );
}

export default GlobalDemo;