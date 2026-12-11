import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from '../BrandLogo';

const navItems = [
  { label: 'Home', path: '/', hash: '' },
  { label: 'About', path: '/about', hash: '' },
  { label: 'Services', path: '/', hash: '#services' },
  { label: 'Projects', path: '/', hash: '#projects' },
  { label: 'Team', path: '/', hash: '#team' },
  { label: 'Gallery', path: '/', hash: '#gallery' },
  { label: 'Contact', path: '/', hash: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);

    if (item.path === '/about') {
      navigate('/about');
      return;
    }

    if (item.hash) {
      if (pathname !== '/') {
        navigate(`/${item.hash}`);
      } else {
        const el = document.getElementById(item.hash.slice(1));
        el?.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', item.hash);
      }
      return;
    }

    if (pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  const isItemActive = (item) => {
    if (item.path === '/about') return pathname === '/about';
    if (item.hash) return pathname === '/' && hash === item.hash;
    return pathname === '/' && !hash;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050414]/85 py-3 backdrop-blur-xl shadow-[0_12px_40px_rgba(5,4,20,0.8)]'
          : 'bg-gradient-to-b from-[#050414]/80 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="rounded-lg" aria-label="DEVdi Home">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={item.label}
                href={item.hash ? `/${item.hash}` : item.path}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-[#B9B5CC] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-[#8B19FF]/50 bg-[#17102B]/90"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden items-center lg:flex">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, { path: '/', hash: '#contact' })}
            className="devdi-gradient-bg inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white shadow-[0_10px_28px_-6px_rgba(139,25,255,0.65)] transition-transform hover:scale-[1.03]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#09071A]/90 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#050414]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `/${item.hash}` : item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium ${
                      isItemActive(item)
                        ? 'bg-[#17102B] text-[#35B8FF]'
                        : 'text-[#B9B5CC] hover:bg-[#09071A] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, { path: '/', hash: '#contact' })}
                className="devdi-gradient-bg flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
