import { Outlet } from 'react-router-dom';

import { Header } from '../components';

import '../styles/styles.css';

export default function AppLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
