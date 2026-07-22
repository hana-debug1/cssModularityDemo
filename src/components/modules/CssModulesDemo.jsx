import HeaderModule from "./HeaderModule";
import ContentModule from "./ContentModule";

function CssModulesDemo() {
  return (
    <section className="demo-section">
      <div className="demo-heading">
        <span className="badge badge--solved">Locally scoped</span>

        <h2>3. CSS Modules</h2>

        <p>
          Both CSS Module files define a class named <code>button</code>, but
          Vite generates a different class name for each component.
        </p>
      </div>

      <div className="demo-grid">
        <HeaderModule />
        <ContentModule />
      </div>

      <div className="result result--solved">
        <strong>Result:</strong> Both components can use the simple name{" "}
        <code>button</code> without creating a conflict.
      </div>
    </section>
  );
}

export default CssModulesDemo;