import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Code2, Globe, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { DEVELOPER_CONFIG } from '../config/developer';
import { useGuzo } from '../hooks/useGuzoStore';
import { GuzoLogo } from '../components/ui/GuzoLogo';
import { ToastContainer } from '../components/ui/ToastContainer';

export function MainLayout() {
  const { profile, language, setLanguage, toggleTheme, t } = useGuzo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { to: '/', label: t.nav.discover, end: true },
    { to: '/destinations', label: t.nav.destinations, end: false },
    { to: '/experiences', label: t.nav.experiences, end: false },
    { to: '/planner', label: t.nav.planner, end: false },
    { to: '/saved', label: t.nav.saved, end: false },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1E1C] dark:bg-[#111613] dark:text-[#F4EFE6] transition-colors duration-200">
      <header className="sticky top-0 z-40 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#FAF7F2]/92 dark:bg-[#111613]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: GUZO / ጉዞ Logo */}
          <GuzoLogo />

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A] rounded ${
                    isActive
                      ? 'text-[#C25E3A] dark:text-[#E59272]'
                      : 'text-[#1C1E1C]/75 hover:text-[#1C1E1C] dark:text-[#F4EFE6]/75 dark:hover:text-[#F4EFE6]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#C25E3A] dark:bg-[#E59272]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Developer button + Profile + Mobile trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={t.nav.language}
              className="hidden sm:inline-flex items-center rounded-xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 bg-white/70 dark:bg-[#18201B] p-0.5 text-xs font-medium shrink-0"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`rounded-lg px-2.5 py-1.5 transition-colors whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                    : 'text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#1C1E1C] dark:hover:text-[#F4EFE6]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('am')}
                aria-pressed={language === 'am'}
                className={`rounded-lg px-2.5 py-1.5 transition-colors whitespace-nowrap ${
                  language === 'am'
                    ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                    : 'text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 hover:text-[#1C1E1C] dark:hover:text-[#F4EFE6]'
                }`}
              >
                አማ
              </button>
            </div>

            <NavLink
              to="/developer"
              className={({ isActive }) =>
                `hidden sm:inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A] ${
                  isActive
                    ? 'border-[#C25E3A] bg-[#C25E3A] text-white shadow-[0_0_22px_-3px_rgba(194,94,58,0.65)]'
                    : 'border-[#C25E3A]/45 bg-[#FAF7F2] dark:bg-[#18201B] text-[#1A362B] dark:text-[#F4C4A8] shadow-[0_0_18px_-5px_rgba(194,94,58,0.45)] hover:shadow-[0_0_24px_-3px_rgba(194,94,58,0.65)] hover:border-[#C25E3A] hover:-translate-y-0.5'
                }`
              }
            >
              <Code2 className="h-3.5 w-3.5 text-[#C25E3A] dark:text-[#E59272] shrink-0" />
              <span>{t.nav.developer}</span>
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/15 text-[#1C1E1C] dark:text-[#F4EFE6] hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-xs"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="ml-auto flex h-full w-80 max-w-[85vw] flex-col justify-between bg-[#FAF7F2] dark:bg-[#18201B] p-6 shadow-2xl overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10">
                  <GuzoLogo />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={t.nav.closeMenu}
                    className="flex h-11 w-11 items-center justify-center rounded-xl hover:bg-[#1C1E1C]/8 dark:hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-2">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                            : 'text-[#1C1E1C] dark:text-[#F4EFE6] hover:bg-[#F1EBE1] dark:hover:bg-white/5'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/developer"
                    className={({ isActive }) =>
                      `mt-2 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-base font-medium transition-all ${
                        isActive
                          ? 'border-[#C25E3A] bg-[#C25E3A] text-white'
                          : 'border-[#C25E3A]/45 bg-[#C25E3A]/8 text-[#1A362B] dark:text-[#F4C4A8] shadow-[0_0_16px_-4px_rgba(194,94,58,0.35)]'
                      }`
                    }
                  >
                    <Code2 className="h-4 w-4 text-[#C25E3A] dark:text-[#E59272]" />
                    <span>{t.nav.developer}</span>
                  </NavLink>
                </nav>
              </div>

              <div className="pt-6 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65 flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-[#C25E3A]" />
                    {t.nav.language}
                  </span>
                  <div className="inline-flex rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 p-0.5 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setLanguage('en')}
                      className={`rounded-lg px-3 py-1.5 transition-colors ${
                        language === 'en'
                          ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                          : ''
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguage('am')}
                      className={`rounded-lg px-3 py-1.5 transition-colors ${
                        language === 'am'
                          ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]'
                          : ''
                      }`}
                    >
                      አማርኛ
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#1C1E1C]/65 dark:text-[#F4EFE6]/65">
                    {t.nav.appearance}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 px-3.5 py-2 text-xs font-medium hover:bg-[#F1EBE1] dark:hover:bg-white/10 transition-colors"
                  >
                    {profile.theme === 'dark' ? (
                      <>
                        <Sun className="h-4 w-4 text-[#E59272]" />
                        {t.nav.lightMode}
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4 text-[#1A362B]" />
                        {t.nav.darkMode}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 bg-[#F1EBE1]/65 dark:bg-[#151B17]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-3">
              <GuzoLogo />
              <p className="font-display italic text-base text-[#C25E3A] dark:text-[#E59272]">
                {t.brand.tagline}
              </p>
              <p className="text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 max-w-sm leading-relaxed">
                {t.footer.summary}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80">
                <a
                  href="tel:+251993253633"
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#C25E3A] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C25E3A]" />
                  <span>+251 993 253 633</span>
                </a>
                <a
                  href={`mailto:${DEVELOPER_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#C25E3A] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C25E3A]" />
                  <span>{DEVELOPER_CONFIG.contactEmail}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <p className="text-xs font-semibold text-[#1C1E1C] dark:text-[#F4EFE6]">
                {t.footer.explore}
              </p>
              <ul className="space-y-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70">
                <li>
                  <Link to="/" className="hover:text-[#C25E3A] transition-colors">
                    {t.nav.discover}
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="hover:text-[#C25E3A] transition-colors">
                    {t.nav.destinations}
                  </Link>
                </li>
                <li>
                  <Link to="/experiences" className="hover:text-[#C25E3A] transition-colors">
                    {t.nav.experiences}
                  </Link>
                </li>
                <li>
                  <Link to="/destinations?view=map" className="hover:text-[#C25E3A] transition-colors">
                    {t.discovery.map}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <p className="text-xs font-semibold text-[#1C1E1C] dark:text-[#F4EFE6]">
                {t.footer.plan}
              </p>
              <ul className="space-y-2 text-sm text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70">
                <li>
                  <Link to="/planner" className="hover:text-[#C25E3A] transition-colors">
                    {t.nav.planner}
                  </Link>
                </li>
                <li>
                  <Link to="/saved" className="hover:text-[#C25E3A] transition-colors">
                    {t.nav.saved}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold text-[#1C1E1C] dark:text-[#F4EFE6]">
                {t.footer.preferences}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white/70 dark:bg-[#1C241F] px-3.5 py-2 text-xs font-medium hover:border-[#C25E3A] transition-colors"
                >
                  {profile.theme === 'dark' ? (
                    <>
                      <Sun className="h-4 w-4 text-[#E59272]" />
                      {t.footer.switchLight}
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[#1A362B]" />
                      {t.footer.switchDark}
                    </>
                  )}
                </button>
                <div className="inline-flex rounded-xl border border-[#1C1E1C]/15 dark:border-[#F4EFE6]/15 bg-white/70 dark:bg-[#1C241F] p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                      language === 'en' ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]' : ''
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('am')}
                    className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                      language === 'am' ? 'bg-[#1A362B] text-[#FAF7F2] dark:bg-[#C25E3A]' : ''
                    }`}
                  >
                    አማርኛ
                  </button>
                </div>
              </div>
              <p className="text-xs text-[#1C1E1C]/55 dark:text-[#F4EFE6]/55 leading-relaxed">
                {t.footer.demoDisclaimer}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#1C1E1C]/10 dark:border-[#F4EFE6]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#1C1E1C]/60 dark:text-[#F4EFE6]/60">
            <p>
              © {new Date().getFullYear()} GUZO (ጉዞ). {t.brand.tagline}
            </p>
            <Link
              to="/developer"
              className="group inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#1C1E1C]/10 dark:border-[#F4EFE6]/12 bg-white/60 dark:bg-[#18201B] px-3.5 py-2 text-xs transition-all hover:border-[#C25E3A] hover:shadow-[0_0_18px_-6px_rgba(194,94,58,0.45)]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#C25E3A]" />
              <span className="text-[#1C1E1C]/80 dark:text-[#F4EFE6]/80 group-hover:text-[#C25E3A] transition-colors">
                {t.footer.craftedBy} <strong className="font-semibold">{DEVELOPER_CONFIG.name}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] font-medium text-[#1A362B] dark:text-[#F4C4A8]">
                {DEVELOPER_CONFIG.brand}
              </span>
            </Link>
          </div>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}
