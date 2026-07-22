import styles from "./Header.module.css";

function HeaderModule() {
  return (
    <article className={styles.card}>
      <p className={styles.componentName}>Header component</p>

      <h3 className={styles.title}>Build your next project</h3>

      <p className={styles.description}>
        This button keeps its orange module style.
      </p>

      <button className={styles.button}>Buy now</button>

      <p className={styles.classInformation}>
        Module reference: <code>styles.button</code>
      </p>

      <p className={styles.classInformation}>
        Generated class: <code>{styles.button}</code>
      </p>
    </article>
  );
}

export default HeaderModule;