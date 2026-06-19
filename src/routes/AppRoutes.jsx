import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../shared/layouts/MainLayout';
import AdminLayout from '../admin/layouts/AdminLayout';
import HomePage from '../pages/HomePage';
import MenuPage from '../pages/MenuPage';
import GalleryPage from '../pages/GalleryPage';
import ContactPage from '../pages/ContactPage';
import AdminMenuManagement from '../admin/pages/AdminMenuManagement';
import AdminGalleryManagement from '../admin/pages/AdminGalleryManagement';
import AdminCafeInfoManagement from '../admin/pages/AdminCafeInfoManagement';
import AdminContactsManagement from '../admin/pages/AdminContactsManagement';

/**
 * Application route configuration
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/menu" replace />} />
        <Route path="menu" element={<AdminMenuManagement />} />
        <Route path="gallery" element={<AdminGalleryManagement />} />
        <Route path="contacts" element={<AdminContactsManagement />} />
        <Route path="cafe-info" element={<AdminCafeInfoManagement />} />
      </Route>
    </Routes>
  );
}
