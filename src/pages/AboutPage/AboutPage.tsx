import { Badge, PageCard } from '../../components';

import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <section className={styles.page}>
      <PageCard className={styles.card}>
        <Badge variant="accent">About Project</Badge>
        <h2 id="about-title" className={styles.title}>
          Rick <span className={styles.accent}>&amp;</span> Morty SPA
        </h2>

        <p className={styles.text}>
          Single-page application built with React, TypeScript, and Vite using the public Rick and
          Morty API. Created by <strong className={styles.author}>Dmytro Hnatiuk</strong> as part of
          the Rolling Scopes School React course.
        </p>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Author</span>
            <span className={styles.metaValue}>Dmytro Hnatiuk</span>
          </div>

          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Course</span>
            <a
              href="https://rs.school/courses/reactjs"
              target="_blank"
              rel="noreferrer"
              className={styles.courseLink}
            >
              RS School React Course
            </a>
          </div>
        </div>
      </PageCard>
    </section>
  );
}

export default AboutPage;
