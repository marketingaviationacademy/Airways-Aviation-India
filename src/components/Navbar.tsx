import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  logoUrl?: string;
  onEnquireClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Pathway', href: '#pathway' },
  { label: 'Courses', href: '#courses' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ logoUrl, onEnquireClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-[88px] flex items-center justify-between gap-8">
        {/* Top-left Official Transparent Logo with Breathing Space */}
        <a
          href="#home"
          className="py-2 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded shrink-0"
          aria-label="Airways Aviation Academy Home"
        >
          <BrandLogo variant="header" logoUrl={logoUrl} />
        </a>

        {/* Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-semibold text-neutral-700"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#C8102E] border-b-2 border-transparent hover:border-[#C8102E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide text-white bg-[#C8102E] hover:bg-[#A30D25] active:scale-[0.98] rounded transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C8102E]"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-neutral-200 text-neutral-800 hover:bg-neutral-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-white border-t border-neutral-200 shadow-lg overflow-hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="px-3 py-3 text-sm font-semibold text-neutral-800 hover:text-[#C8102E] hover:bg-neutral-50 rounded transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-neutral-200 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquireClick();
                  }}
                  className="w-full py-3 px-4 text-sm font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
