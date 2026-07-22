import "./HeaderBem.css";

function HeaderBem() {
  return (
    <article className="header-card">
      <p className="header-card__component-name">Header component</p>

      <h3 className="header-card__title">Build your next project</h3>

      <p className="header-card__description">
        This button keeps its orange style.
      </p>

      <button className="header-card__button">Buy now</button>

      <p className="header-card__class-information">
        BEM class: <code>header-card__button</code>
      </p>
    </article>
  );
}

export default HeaderBem;