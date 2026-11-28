const Footer = () => {
  const columns = [
    {
      title: 'Quick Links',
      links: ['Home', 'About', 'Features', 'For Customers', 'FAQs'],
    },
    {
      title: 'For Customers',
      links: ['Get Started', 'How It Works', 'Voice Assistant', 'Sales & Profit', 'Inventory Management'],
    },
  ];

  const socials = [
    {
      label: 'Twitter',
      path: 'M22 5.92a8.2 8.2 0 01-2.36.64 4.1 4.1 0 001.8-2.27 8.2 8.2 0 01-2.6 1 4.1 4.1 0 00-7 3.74A11.64 11.64 0 013 4.74a4.1 4.1 0 001.27 5.47 4.1 4.1 0 01-.59-.51v.05a4.1 4.1 0 003.29 4.02 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 18.4a11.6 11.6 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.35 8.35 0 0022 5.92z',
    },
    {
      label: 'Facebook',
      path: 'M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0022 12z',
    },
    {
      label: 'Instagram',
      path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.31-1.46.72-2.12 1.38C1.36 2.67.95 3.34.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.12-1.38.66-.66 1.07-1.33 1.38-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.12-.66-.66-1.33-1.07-2.12-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-10.41a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z',
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-teal-light to-cyan-light border-t border-gray-border/60">
      {/* Subtle decorative teal curve at the top */}
      <div className="absolute top-0 left-0 right-0 h-16 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <path fill="#EAFBFC" d="M0,0L1440,0L1440,40C1200,80 960,20 720,50C480,80 240,30 0,60Z" />
          <path fill="#16B8C4" opacity="0.08" d="M0,60C240,30 480,80 720,50C960,20 1200,80 1440,40L1440,0L0,0Z" />
        </svg>
      </div>

      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-[64px] pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_300px] gap-10 lg:gap-x-[44px] lg:gap-y-8 items-stretch">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-bright flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-primary-navy leading-tight block">Kirana</span>
                <span className="text-base font-bold text-primary-navy leading-tight block">Management</span>
              </div>
            </div>
            <p className="text-sm text-primary-dark/70 leading-relaxed max-w-[320px] mb-4">
              Smart, simple and voice-powered shop management for small businesses across India.
            </p>
            <div className="flex items-center gap-2">
              <span className="h-1 w-8 bg-teal rounded-full" aria-hidden="true" />
              <span className="h-1 w-4 bg-orange-accent rounded-full" aria-hidden="true" />
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold text-primary-navy uppercase tracking-wide mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#home"
                      className="text-sm text-primary-dark/70 hover:text-teal transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Vertical CTA card */}
          <div className="w-full max-w-[400px] lg:max-w-none">
            <div className="relative h-full min-h-[250px] rounded-2xl bg-white/80 border border-gray-border/70 shadow-sm px-7 py-7 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 h-20 w-20 pointer-events-none" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="100" cy="0" r="60" fill="#16B8C4" opacity="0.12" />
                </svg>
              </div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-1 w-7 bg-teal rounded-full" aria-hidden="true" />
                  <span className="h-1 w-3 bg-orange-accent rounded-full" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy leading-snug mb-3">
                  Manage Your Shop Smarter
                </h3>
                <p className="text-sm text-primary-dark/70 leading-relaxed">
                  Track sales, manage inventory and grow your business — simply by speaking.
                </p>
              </div>
              <button className="btn-primary group text-sm mt-6 w-full justify-center py-3.5">
                <span>Get Started Free</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-gray-border/70 w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs sm:text-sm text-primary-dark/60">
            © 2026 Kirana Management. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xs sm:text-sm text-primary-dark/60">
              Made for small businesses in India 🇮🇳
            </p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#home"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white border border-gray-border/70 flex items-center justify-center text-primary-dark/60 hover:text-teal hover:border-teal transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;