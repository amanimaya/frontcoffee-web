import { Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import './MainLayout.css';

/**
 * Main site layout with sticky header, content area, and footer
 */
export default function MainLayout() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="main-layout">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
