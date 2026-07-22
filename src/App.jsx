import Header from "./components/global/Header";
import Content from "./components/global/Content";

function App() {
  return (
    <main className="page">
      <header className="pageHeader">
        <p className="eyebrow">Demo 1</p>
        <h1>Global CSS conflict</h1>

        <p>
          Header.css and Content.css both declare a global class named{" "}
          <code>.button</code>.
        </p>
      </header>

      <section className="demoGrid">
        <Header />
        <Content />
      </section>
    </main>
  );
}

export default App;