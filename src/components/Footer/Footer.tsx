import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          Rick <span className={styles.accent}>&amp;</span> Morty Explorer
        </p>

        <div className={styles.links}>
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            RS School React
          </a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
