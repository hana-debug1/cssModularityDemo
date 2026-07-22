import GlobalDemo from "./components/global/GlobalDemo";
import BemDemo from "./components/bem/BemDemo";
import CssModulesDemo from "./components/modules/CssModulesDemo";

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">React demonstration</p>

        <h1>CSS Modularity in React</h1>

        <p className="page-introduction">
          This demonstration compares global CSS, the BEM naming method, and
          CSS Modules.
        </p>
      </header>

      <GlobalDemo />

      <BemDemo />

      <CssModulesDemo />

      <section className="comparison-section">
        <div className="demo-heading">
          <span className="badge badge--summary">Summary</span>
          <h2>Comparison</h2>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>Scope</th>
                <th>Class naming</th>
                <th>Conflict protection</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Global CSS</td>
                <td>Global</td>
                <td>Simple names</td>
                <td>Weak</td>
              </tr>

              <tr>
                <td>BEM</td>
                <td>Global</td>
                <td>Manually unique</td>
                <td>Better</td>
              </tr>

              <tr>
                <td>CSS Modules</td>
                <td>Local by default</td>
                <td>Automatically generated</td>
                <td>Strong</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App;