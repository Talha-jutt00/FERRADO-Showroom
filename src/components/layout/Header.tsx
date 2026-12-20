import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Globe2, LogIn, Menu, Search, UserCheck, UserPlus, X } from 'lucide-react';
import { FerradoLogo } from '../brand/FerradoLogo';
import { useMarket } from '../../context/MarketContext';
import { useAuth } from '../../context/AuthContext';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Models', to: '/models' },
  { label: 'Electric', to: '/electric' },
  { label: 'Services', to: '/services' },
  { label: 'Experience', to: '/experience' },
  { label: 'Find a Dealer', to: '/dealers' },
  { label: 'Vehicle Purchase', to: '/purchase' },
  { label: 'Contact Us', to: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { market, setMarket } = useMarket();
  const { user, signOutDemo } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const drawerRef = useRef<HTMLDialogElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isHomeTop = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close overlays cleanly on route transitions
  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Manage native modal dialog state for mobile drawer
  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  // Manage native modal dialog state for search overlay
  useEffect(() => {
    const dialog = searchDialogRef.current;
    if (!dialog) return;
    if (searchOpen && !dialog.open) {
      dialog.showModal();
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    } else if (!searchOpen && dialog.open) {
      dialog.close();
    }
  }, [searchOpen]);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b ${
          isHomeTop
            ? 'bg-gradient-to-b from-[#101010]/85 via-[#101010]/55 to-transparent border-transparent text-[#F5F3EE]'
            : 'bg-[#101010]/95 backdrop-blur-md border-[#D8C8AA]/15 text-[#F5F3EE]'
        }`}
      >
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          {/* Left: Brand Mark */}
          <Link
            to="/"
            className="inline-flex items-center focus-visible:outline-[#D8C8AA] shrink-0"
            aria-label="FERRADO Home"
          >
            <FerradoLogo variant="dark" size="sm" decorative />
          </Link>

          {/* Center: Desktop Primary Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-6">
            <ul className="flex items-center gap-5">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `text-[11px] font-medium uppercase tracking-[0.16em] whitespace-nowrap py-2 transition-colors border-b ${
                        isActive
                          ? 'text-[#D8C8AA] border-[#A51F25]'
                          : 'text-[#F5F3EE]/85 border-transparent hover:text-[#D8C8AA]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Search, Market Switcher, Auth & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Market Switcher */}
            <div
              role="group"
              aria-label="Market and currency selector"
              className="hidden sm:inline-flex items-center border border-[#D8C8AA]/25 bg-[#202020]/70"
            >
              <Globe2 className="w-3.5 h-3.5 text-[#D8C8AA] ml-2.5 mr-1.5" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setMarket('PK')}
                aria-pressed={market === 'PK'}
                className={`px-2 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  market === 'PK'
                    ? 'bg-[#D8C8AA] text-[#101010]'
                    : 'text-[#F5F3EE]/80 hover:text-[#D8C8AA]'
                }`}
              >
                PK · PKR
              </button>
              <button
                type="button"
                onClick={() => setMarket('INTL')}
                aria-pressed={market === 'INTL'}
                className={`px-2 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  market === 'INTL'
                    ? 'bg-[#D8C8AA] text-[#101010]'
                    : 'text-[#F5F3EE]/80 hover:text-[#D8C8AA]'
                }`}
              >
                INTL · USD
              </button>
            </div>

            {/* Search Dialog Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open vehicle search"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/90 hover:text-[#D8C8AA] border border-transparent hover:border-[#D8C8AA]/25 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
            </button>

            {/* Auth Controls */}
            {user ? (
              <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#D8C8AA]/20">
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D8C8AA] hover:text-[#F5F3EE] px-2 py-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="max-w-[110px] truncate">{user.fullName}</span>
                </Link>
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="text-[10px] uppercase tracking-[0.16em] text-[#929292] hover:text-[#F5F3EE] px-2 py-1.5 cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-[#D8C8AA]/20">
                <Link
                  to="/auth?mode=login"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F5F3EE]/90 hover:text-[#D8C8AA] transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/auth?mode=signup"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] bg-[#D8C8AA] text-[#101010] hover:bg-[#F5F3EE] transition-colors"
                >
                  <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Up</span>
                </Link>
              </div>
            )}

            {/* Mobile / Tablet Navigation Drawer Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="ferrado-nav-drawer"
              className="xl:hidden inline-flex items-center justify-center p-2.5 text-[#F5F3EE] hover:text-[#D8C8AA] border border-[#D8C8AA]/25 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer using Native Modal <dialog> */}
      <dialog
        ref={drawerRef}
        id="ferrado-nav-drawer"
        aria-label="Navigation Menu"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) setDrawerOpen(false);
        }}
        className="ferrado-drawer"
      >
        <div className="w-[min(24rem,88vw)] h-dvh ml-auto bg-[#101010] text-[#F5F3EE] border-l border-[#D8C8AA]/20 flex flex-col justify-between overflow-y-auto p-6 sm:p-8 shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#D8C8AA]/15">
              <FerradoLogo variant="dark" size="sm" decorative />
              <button
                type="button"
                autoFocus
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#D8C8AA] hover:text-[#F5F3EE] border border-[#D8C8AA]/25 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="mt-6">
              <ul className="divide-y divide-[#D8C8AA]/10">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 text-sm uppercase tracking-[0.18em] transition-colors ${
                          isActive ? 'text-[#D8C8AA] font-semibold' : 'text-[#F5F3EE]/85 hover:text-[#D8C8AA]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#929292]">→</span>
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink
                    to="/search"
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 text-sm uppercase tracking-[0.18em] transition-colors ${
                        isActive ? 'text-[#D8C8AA] font-semibold' : 'text-[#F5F3EE]/85 hover:text-[#D8C8AA]'
                      }`
                    }
                  >
                    <span>Search Collection</span>
                    <Search className="w-4 h-4 text-[#929292]" aria-hidden="true" />
                  </NavLink>
                </li>
              </ul>
            </nav>

            {/* Mobile Market Selector */}
            <div className="mt-8 pt-6 border-t border-[#D8C8AA]/15">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292] mb-3">
                Showroom Market & Currency
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMarket('PK')}
                  aria-pressed={market === 'PK'}
                  className={`py-2.5 px-3 text-xs uppercase tracking-[0.14em] border cursor-pointer transition-colors ${
                    market === 'PK'
                      ? 'bg-[#D8C8AA] text-[#101010] border-[#D8C8AA] font-semibold'
                      : 'border-[#D8C8AA]/25 text-[#F5F3EE]'
                  }`}
                >
                  Pakistan (PKR)
                </button>
                <button
                  type="button"
                  onClick={() => setMarket('INTL')}
                  aria-pressed={market === 'INTL'}
                  className={`py-2.5 px-3 text-xs uppercase tracking-[0.14em] border cursor-pointer transition-colors ${
                    market === 'INTL'
                      ? 'bg-[#D8C8AA] text-[#101010] border-[#D8C8AA] font-semibold'
                      : 'border-[#D8C8AA]/25 text-[#F5F3EE]'
                  }`}
                >
                  International (USD)
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Auth Actions */}
          <div className="mt-8 pt-6 border-t border-[#D8C8AA]/15 flex flex-col gap-3">
            {user ? (
              <>
                <Link
                  to="/auth"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full py-3 px-4 border border-[#D8C8AA]/30 text-center text-xs uppercase tracking-[0.18em] text-[#D8C8AA]"
                >
                  Account: {user.fullName}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    signOutDemo();
                    setDrawerOpen(false);
                  }}
                  className="w-full py-3 px-4 bg-[#202020] text-xs uppercase tracking-[0.18em] text-[#F5F3EE] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/auth?mode=login"
                  onClick={() => setDrawerOpen(false)}
                  className="py-3 px-4 border border-[#D8C8AA]/30 text-center text-xs uppercase tracking-[0.18em] text-[#F5F3EE]"
                >
                  Login
                </Link>
                <Link
                  to="/auth?mode=signup"
                  onClick={() => setDrawerOpen(false)}
                  className="py-3 px-4 bg-[#D8C8AA] text-[#101010] text-center text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </dialog>

      {/* Native <dialog> Global Quick Search Modal */}
      <dialog
        ref={searchDialogRef}
        aria-labelledby="quick-search-title"
        onClose={() => setSearchOpen(false)}
        onClick={(e) => {
          const r = searchDialogRef.current?.getBoundingClientRect();
          if (
            r &&
            (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          ) {
            setSearchOpen(false);
          }
        }}
        className="m-auto w-[min(42rem,92vw)] bg-[#101010] text-[#F5F3EE] border border-[#D8C8AA]/30 p-6 sm:p-8 shadow-2xl backdrop:bg-[#101010]/80"
      >
        <div className="flex items-center justify-between mb-5">
          <h1 id="quick-search-title" className="font-serif text-xl sm:text-2xl text-[#F5F3EE]">
            Search FERRADO Collection
          </h1>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search dialog"
            className="p-2 text-[#929292] hover:text-[#F5F3EE] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <search>
          <form onSubmit={handleQuickSearchSubmit} className="space-y-4">
            <div>
              <label htmlFor="header-quick-search" className="block text-xs uppercase tracking-[0.18em] text-[#D8C8AA] mb-2">
                Search by brand, model, category, or fuel type
              </label>
              <div className="flex gap-2">
                <input
                  ref={searchInputRef}
                  id="header-quick-search"
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="e.g. Porsche 911 GT3 RS, Ferrari, Electric, Land Cruiser, 4x4..."
                  enterKeyHint="search"
                  className="flex-1 bg-[#202020] border border-[#D8C8AA]/25 px-4 py-3 text-base text-[#F5F3EE] placeholder:text-[#929292] focus:border-[#D8C8AA]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Search
                </button>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#929292] mb-2.5">
                Popular Marquee Queries
              </p>
              <div className="flex flex-wrap gap-2">
                {['911 GT3 RS', 'Ferrari', 'Electric', 'Land Cruiser', 'Hilux Revo', 'G-Class', 'Rolls-Royce'].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(`/search?q=${encodeURIComponent(tag)}`);
                      }}
                      className="px-3 py-1.5 text-xs border border-[#D8C8AA]/20 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          </form>
        </search>
      </dialog>
    </>
  );
};
