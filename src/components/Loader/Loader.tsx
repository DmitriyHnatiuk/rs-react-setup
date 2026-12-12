import styles from './style.module.css';

export default function Loader() {
  return (
    <div className={styles.loaderWrapper}>
      <span className={styles.loader} />
    </div>
  );
}
