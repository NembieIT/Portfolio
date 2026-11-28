import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';
import DesignSwitch from './DesignSwitch';

const navLinkClasses = (isActive: boolean): string =>
  `relative inline-flex min-h-11 items-center font-label-sm text-label-sm uppercase tracking-[0.2em] transition-colors duration-300 group ${
    isActive ? 'font-bold text-primary' : 'text-on-surface hover:text-primary'
  }`;

export default function Header() {
  const { messages, locale, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50);
  });

  const navLinks = [
    { path: '/', label: messages.nav.home },
    { path: '/work', label: messages.nav.work },
    { path: '/about', label: messages.nav.about },
    { path: '/contact', label: messages.nav.contact },
  ];

  const switchTo = locale === 'en' ? 'VI' : 'EN';

  return (
    <header className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-black/10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:font-label-sm focus:text-label-sm focus:text-on-primary focus:uppercase"
      >
        {messages.design.skip}
      </a>
      <motion.div
        className="w-full px-4 sm:px-margin-desktop flex items-center justify-between gap-2 overflow-hidden"
        animate={{ height: scrolled ? '3.5rem' : '5rem' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <NavLink
          to="/"
          className="flex min-h-11 items-center gap-2"
          aria-label="Mai Tiến Dũng — home"
        >
          <span className="font-[Playfair_Display,Georgia,serif] text-xl font-semibold tracking-tight text-on-surface">
            Tiến<span className="italic text-primary font-bold">.Dũng</span>
          </span>
        </NavLink>
        <nav className="hidden md:flex items-center gap-gutter" aria-label={messages.nav.home}>
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => navLinkClasses(isActive)}
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute bottom-1 left-0 h-[1.5px] w-full bg-primary origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <div className="hidden sm:block">
            <DesignSwitch />
          </div>
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex min-h-11 items-center px-2 sm:px-3 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface transition-colors hover:text-primary border border-outline-variant rounded-md"
            aria-label={`Switch language to ${switchTo}`}
          >
            {switchTo}
          </button>
          <button
            type="button"
            className="md:hidden flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center bg-primary rounded-full"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </motion.div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-background/95 backdrop-blur-md border-b border-black/10 px-margin-desktop py-4 flex flex-col gap-4"
        >
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => navLinkClasses(isActive)}
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute bottom-1 left-0 h-[1.5px] w-full bg-primary origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <div className="sm:hidden border-t border-black/10 pt-4">
            <DesignSwitch />
          </div>
        </nav>
      )}
    </header>
  );
}
