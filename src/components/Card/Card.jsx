import styles from "./Card.module.scss";

export default function Card({ theme = "light", title, children }) {
  return (
    <div className={`${styles.card} ${styles[theme]}`}>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
