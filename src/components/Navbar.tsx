import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO, PageRoute } from '../data/siteData';

export type NavKey = PageRoute | 'faq';

interface NavbarProps {
  activeNav: NavKey;
  onNavigate: (target: NavKey) => void;
}

const NAV_ITEMS: { key: NavKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'clients', label: 'Clients' },
  { key: 'blogs', label: 'Insights' },
];

export function Navbar({ activeNav, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (key: NavKey) => {
    setMobileOpen(false);
    onNavigate(key);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/96 backdrop-blur-md border-b border-slate-200 py-2.5 shadow-sm'
          : 'bg-white/92 backdrop-blur-sm border-b border-slate-200/70 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Clean Omega Consultants Logo on native white canvas */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="Omega Consultants Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] rounded cursor-pointer"
        >
          <picture>
            <source srcSet={CONTACT_INFO.logoSrc} type="image/webp" />
            <img
              src={CONTACT_INFO.logoFallbackSrc}
              alt="Omega Consultants"
              width={205}
              height={44}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className={`w-auto object-contain transition-all duration-200 ${
                scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
              }`}
            />
          </picture>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] rounded-sm ${
                  isActive
                    ? 'text-[#0B74A8] font-semibold'
                    : 'text-[#0F293A]/75 hover:text-[#0F293A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="omega-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E6A825]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-display font-semibold tracking-tight bg-[#0B74A8] text-white rounded-md hover:bg-[#085E8A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8] focus-visible:ring-offset-2"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0F293A] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B74A8]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSelect(item.key)}
                    className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#E8F4FA] text-[#0B74A8] font-semibold'
                        : 'text-[#0F293A] hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#E6A825]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}

              <div className="pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleSelect('contact')}
                  className="w-full py-3 px-4 text-sm font-display font-semibold bg-[#0B74A8] text-white rounded-md hover:bg-[#085E8A] transition-colors"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
