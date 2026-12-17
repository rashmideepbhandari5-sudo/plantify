import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const spaciousFooterPages = ['/cart', '/chat', '/contact'];

export default function Layout() {
  const { pathname } = useLocation();
  const footerClass = spaciousFooterPages.includes(pathname)
    ? 'mt-16 sm:mt-20'
    : pathname === '/plant'
      ? 'mt-20'
      : '';

  return (
    <>
      <Header />
      <Outlet />
      <Footer className={footerClass} />
    </>
  );
}
