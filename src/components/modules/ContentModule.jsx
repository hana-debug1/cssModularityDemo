import styles from "./Content.module.css";

function ContentModule() {
  return (
    <article className={styles.card}>
      <p className={styles.componentName}>Content component</p>

      <h3 className={styles.title}>Learn more about React</h3>

      <p className={styles.description}>
        This button keeps its blue module style.
      </p>

      <button className={styles.button}>Read more</button>

      <p className={styles.classInformation}>
        Module reference: <code>styles.button</code>
      </p>

      <p className={styles.classInformation}>
        Generated class: <code>{styles.button}</code>
      </p>
    </article>
  );
}

export default ContentModule;