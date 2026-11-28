import { useState } from 'react';

const Navbar = ({ current = 'home' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/#home', key: 'home' },
    { label: 'About', href: '/#about', key: 'about' },
    { label: 'Features', href: '/#features', key: 'features' },
    { label: 'For Customers', href: '/#customers', key: 'customers' },
    { label: 'FAQs', href: '/#faqs', key: 'faqs' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-border/50">
      <div className="w-full px-4 sm:px-6 lg:pl-16 lg:pr-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-bright flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-primary-navy leading-tight">Kirana</span>
                <span className="block text-lg font-bold text-primary-navy leading-tight">Management</span>
              </div>
            </div>
            <div className="hidden lg:block w-px h-8 bg-gray-border mx-4 lg:mx-6" aria-hidden="true" />
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = current === link.key;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={isActive ? 'nav-link-active' : 'nav-link'}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isActive && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-4">
            <div className="hidden lg:flex items-center gap-2 bg-white border border-gray-border rounded-full px-4 py-2">
              <svg className="w-5 h-5 text-primary-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <span className="text-sm font-medium text-primary-navy">English</span>
              <svg className="w-4 h-4 text-primary-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <a
              href="/login"
              className={`hidden lg:flex items-center gap-2 bg-primary-navy text-white px-5 py-2.5 rounded-full font-medium hover:bg-primary-blue transition-colors duration-200 ${current === 'login' ? 'ring-2 ring-teal-bright ring-offset-2' : ''}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Login
            </a>

            <button
              className="lg:hidden p-2 rounded-lg text-primary-navy hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="pt-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = current === link.key;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-navy text-white'
                      : 'text-primary-dark hover:bg-teal-light hover:text-teal'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 border-t border-gray-border space-y-3">
              <div className="px-4 flex items-center gap-2 bg-white border border-gray-border rounded-full px-4 py-2">
                <svg className="w-5 h-5 text-primary-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="text-sm font-medium text-primary-navy">English</span>
                <svg className="w-4 h-4 text-primary-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <a href="/login" className="w-full px-4 py-3 bg-primary-navy text-white rounded-xl font-medium hover:bg-primary-blue transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;