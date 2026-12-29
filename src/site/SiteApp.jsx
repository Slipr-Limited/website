// The public website. Loaded separately from the admin panel.
import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './site.css';
import { Footer } from './ui';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import Buyers from './pages/Buyers';
import Tipsters from './pages/Tipsters';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Faq from './pages/Faq';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import Download from './pages/Download';
import Record from './pages/Record';

const PAGES = {
  '/': [Home, 'See their real record'],
  '/how-it-works': [HowItWorks, 'How it works'],
  '/buyers': [Buyers, 'For buyers'],
  '/tipsters': [Tipsters, 'For tipsters'],
  '/pricing': [Pricing, 'Pricing'],
  '/about': [About, 'About'],
  '/faq': [Faq, 'FAQ'],
  '/blog': [Blog, 'Blog'],
  '/contact': [Contact, 'Contact'],
  '/legal': [Legal, 'Legal'],
  '/download': [Download, 'Get the app'],
};

export default function SiteApp() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (PAGES[pathname]) document.title = `Slipr · ${PAGES[pathname][1]}`;
  }, [pathname]);

  return (
    <div className="site">
      <main>
        <Routes>
          {Object.entries(PAGES).map(([path, [Page]]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="/t/:username" element={<Record />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
