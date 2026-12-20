import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const ROUTE_TITLES: Array<[RegExp, string]> = [
  [/^\/$/, 'FERRADO | The Art of Automotive Excellence'],
  [/^\/models\/.+/, 'Vehicle Dossier | FERRADO'],
  [/^\/models$/, 'Vehicle Collection | FERRADO'],
  [/^\/electric$/, 'Electric Mobility | FERRADO'],
  [/^\/services$/, 'Bespoke Services | FERRADO'],
  [/^\/experience$/, 'The FERRADO Experience | FERRADO'],
  [/^\/dealers$/, 'Find a Dealer | FERRADO'],
  [/^\/purchase$/, 'Vehicle Purchase Inquiry | FERRADO'],
  [/^\/search$/, 'Search Collection | FERRADO'],
  [/^\/auth$/, 'Client Portal | FERRADO'],
  [/^\/login$/, 'Sign In | FERRADO'],
  [/^\/signup$/, 'Sign Up | FERRADO'],
  [/^\/contact$/, 'Contact Us | FERRADO'],
  [/^\/privacy$/, 'Privacy Policy | FERRADO'],
  [/^\/terms$/, 'Terms & Conditions | FERRADO'],
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const match = ROUTE_TITLES.find(([pattern]) => pattern.test(pathname));
    document.title = match ? match[1] : 'FERRADO | The Art of Automotive Excellence';
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#101010]">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
};
