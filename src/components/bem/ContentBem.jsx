import "./ContentBem.css";

function ContentBem() {
  return (
    <article className="content-card">
      <p className="content-card__component-name">Content component</p>

      <h3 className="content-card__title">Learn more about React</h3>

      <p className="content-card__description">
        This button keeps its blue style.
      </p>

      <button className="content-card__button">Read more</button>

      <p className="content-card__class-information">
        BEM class: <code>content-card__button</code>
      </p>
    </article>
  );
}

export default ContentBem;