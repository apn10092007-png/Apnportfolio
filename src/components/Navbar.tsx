import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { EASE_OUT } from '@/lib/motion';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/#about' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>('/');

  // Sync active nav item with route and scroll position on homepage
  useEffect(() => {
    if (location.pathname === '/work') {
      setActiveKey('/work');
      return;
    }
    if (location.pathname !== '/') {
      setActiveKey('');
      return;
    }

    const updateFromScroll = () => {
      const aboutEl = document.querySelector('#about');
      const contactEl = document.querySelector('#contact');
      const probeY = window.scrollY + window.innerHeight * 0.35;

      if (contactEl && probeY >= (contactEl as HTMLElement).offsetTop) {
        setActiveKey('/#contact');
      } else if (aboutEl && probeY >= (aboutEl as HTMLElement).offsetTop) {
        setActiveKey('/#about');
      } else {
        setActiveKey('/');
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [location.pathname, location.hash]);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const hash = to.slice(1);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (to === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Close mobile menu on Escape or outside tap
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed z-50 top-0 left-0 right-0 px-3 sm:px-6 md:px-8 pt-3 sm:pt-4 md:pt-6 flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="pointer-events-auto relative w-full md:w-fit max-w-full"
      >
        <nav
          aria-label="Primary"
          className="relative w-full md:w-fit flex items-center justify-between gap-2 sm:gap-4 md:gap-8 bg-card/90 rounded-full border border-border shadow-sm px-3 py-2 sm:px-4 sm:py-3 backdrop-blur-md"
        >
          {/* Theme toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-foreground transition-colors duration-200 hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </motion.button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = activeKey === item.to;
              const inner = (
                <>
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="absolute -inset-x-3 -inset-y-1.5 -z-10 rounded-full bg-accent"
                    />
                  )}
                  <span>{item.label}</span>
                </>
              );

              const cls = `relative z-10 text-sm transition-colors duration-200 ${
                active
                  ? 'font-semibold text-primary'
                  : 'font-medium text-foreground hover:text-primary'
              }`;

              if (item.to.startsWith('/#')) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className={cls}
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => handleNavClick(item.to)}
                  className={cls}
                >
                  {inner}
                </Link>
              );
            })}
          </div>

          {/* Mobile compact brand label (shown from sm up to avoid squeezing 320px pill, matching reference) */}
          <Link
            to="/"
            onClick={() => handleNavClick('/')}
            className="hidden sm:inline md:hidden text-xs font-bold tracking-tight text-foreground whitespace-nowrap truncate min-w-0"
          >
            Aathipriyan R.
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Contact CTA */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onClick={() => handleNavClick('/#contact')}
              className="rounded-full bg-primary px-4 sm:px-5 md:px-6 py-2 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary-hover hover:shadow-lg whitespace-nowrap min-h-[36px] sm:min-h-[40px]"
            >
              Contact
            </motion.button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full p-2 text-foreground transition-colors hover:bg-secondary"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="md:hidden absolute left-0 right-0 mt-2 max-h-[calc(100vh-88px)] overflow-y-auto rounded-3xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-md"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) =>
                  item.to.startsWith('/#') ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.to)}
                      className={`min-h-[44px] rounded-2xl px-4 py-3 text-left text-sm transition-colors ${
                        activeKey === item.to
                          ? 'bg-accent font-semibold text-primary'
                          : 'font-medium text-foreground hover:bg-accent/60 hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => handleNavClick(item.to)}
                      className={`min-h-[44px] flex items-center rounded-2xl px-4 py-3 text-sm transition-colors ${
                        activeKey === item.to
                          ? 'bg-accent font-semibold text-primary'
                          : 'font-medium text-foreground hover:bg-accent/60 hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <button
                  type="button"
                  onClick={() => handleNavClick('/#contact')}
                  className="mt-1 min-h-[44px] rounded-2xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  Contact Me
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
