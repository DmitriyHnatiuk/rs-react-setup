import { Outlet } from 'react-router-dom';

import { Footer, Header } from '../components';

import '../styles/styles.css';

import styles from './AppLayout.module.css';

export default function AppLayout() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
