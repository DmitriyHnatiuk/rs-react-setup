import { Outlet, useNavigation } from 'react-router-dom';

import { Footer, Header, Loader } from '../components';

import '../styles/styles.css';

import styles from './AppLayout.module.css';

export default function AppLayout() {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== 'idle';
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      {isNavigating && <Loader size="lg" />}
    </>
  );
}
