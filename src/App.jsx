/**
 * App.jsx — chooses between the public site and the admin panel.
 * Each is its own bundle with its own styles.
 */
import React, { Suspense, lazy } from 'react';
import { useLocation } from 'react-router-dom';

const SiteApp = lazy(() => import('./site/SiteApp'));
// Admin panel: never shows the marketing navbar or footer.
const AdminApp = lazy(() => import('./admin/AdminApp'));

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  return <Suspense fallback={null}>{isAdmin ? <AdminApp /> : <SiteApp />}</Suspense>;
}
