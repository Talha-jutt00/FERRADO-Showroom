import React, { Suspense, lazy, useCallback, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MarketProvider } from './context/MarketContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { Layout } from './components/layout/Layout';
import { IntroSequence } from './components/layout/IntroSequence';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes for faster initial LCP & clean bundle chunking
const ModelsPage = lazy(() => import('./pages/ModelsPage').then((m) => ({ default: m.ModelsPage })));
const VehicleDetailPage = lazy(() =>
  import('./pages/VehicleDetailPage').then((m) => ({ default: m.VehicleDetailPage }))
);
const ElectricPage = lazy(() =>
  import('./pages/ElectricPage').then((m) => ({ default: m.ElectricPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const DealersPage = lazy(() =>
  import('./pages/DealersPage').then((m) => ({ default: m.DealersPage }))
);
const PurchasePage = lazy(() =>
  import('./pages/PurchasePage').then((m) => ({ default: m.PurchasePage }))
);
const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const AuthPage = lazy(() => import('./pages/AuthPage').then((m) => ({ default: m.AuthPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] bg-[#101010] text-[#D8C8AA] flex items-center justify-center px-6">
    <p className="text-xs uppercase tracking-[0.28em]">Loading FERRADO...</p>
  </div>
);

const NotFoundPage: React.FC = () => (
  <section className="min-h-[75vh] bg-[#F5F3EE] text-[#101010] flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A51F25]">
      404 · Route Not Found
    </p>
    <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#101010]">
      Destination Outside Showroom
    </h1>
    <p className="mt-3 text-sm text-[#5A5A5A] max-w-md">
      The page you requested does not exist. Explore our curated automobile collection or return to
      the FERRADO homepage.
    </p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <Link
        to="/"
        className="px-6 py-3.5 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
      >
        Return Home
      </Link>
      <Link
        to="/models"
        className="px-6 py-3.5 border border-[#101010]/30 hover:border-[#101010] text-xs font-semibold uppercase tracking-[0.18em] text-[#101010] transition-colors"
      >
        Explore Collection
      </Link>
    </div>
  </section>
);

const INTRO_SEEN_KEY = 'ferrado_intro_seen_session';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <MarketProvider>
        <AuthProvider>
          <ToastProvider>
            {showIntro && <IntroSequence onComplete={handleIntroComplete} />}
            <BrowserRouter>
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage onReplayIntro={handleReplayIntro} />} />
                    <Route path="/models" element={<ModelsPage />} />
                    <Route path="/models/:slug" element={<VehicleDetailPage />} />
                    <Route path="/electric" element={<ElectricPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/experience" element={<ExperiencePage />} />
                    <Route path="/dealers" element={<DealersPage />} />
                    <Route path="/purchase" element={<PurchasePage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/login" element={<AuthPage defaultMode="login" />} />
                    <Route path="/signup" element={<AuthPage defaultMode="signup" />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy" element={<LegalPage type="privacy" />} />
                    <Route path="/terms" element={<LegalPage type="terms" />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </BrowserRouter>
          </ToastProvider>
        </AuthProvider>
      </MarketProvider>
    </MotionConfig>
  );
};

export default App;
