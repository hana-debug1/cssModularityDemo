import "./Content.css";

function Content() {
  return (
    <article className="demo-card">
      <p className="component-name">Content component</p>

      <h3>Learn more about React</h3>

      <p>This button is supposed to be blue.</p>

      <button className="button">Read more</button>

      <p className="class-information">
        JSX class: <code>className="button"</code>
      </p>
    </article>
  );
}

export default Content;