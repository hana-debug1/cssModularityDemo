import HeaderBem from "./HeaderBem";
import ContentBem from "./ContentBem";

function BemDemo() {
  return (
    <section className="demo-section">
      <div className="demo-heading">
        <span className="badge badge--bem">Manual naming</span>

        <h2>2. BEM</h2>

        <p>
          BEM avoids the conflict by giving each component a descriptive and
          manually unique class name.
        </p>
      </div>

      <div className="demo-grid">
        <HeaderBem />
        <ContentBem />
      </div>

      <div className="result result--warning">
        <strong>Result:</strong> The conflict is avoided, but developers must
        carefully create and maintain unique class names.
      </div>
    </section>
  );
}

export default BemDemo;