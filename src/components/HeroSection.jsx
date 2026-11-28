const HeroSection = () => {
  const features = [
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: 'Multilingual Support',
      subtitle: '(Hindi, English)',
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Easy to Use',
      subtitle: '',
    },
    {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Smart Insights',
      subtitle: '',
    },
  ];

  const fadeMask =
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.35) 28%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.92) 60%, black 72%)';

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-cyan-light via-white to-teal-light">
      {/* Full-bleed hero artwork with soft left fade */}
      <div
        className="absolute inset-0 -z-0"
        aria-hidden="true"
        style={{
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      >
        <img
          src="/hero-image.png"
          alt=""
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 42%' }}
          loading="eager"
        />
      </div>

      <div className="relative z-10 w-full min-h-[500px] flex items-center">
        <div className="w-full max-w-[650px] px-4 sm:px-6 lg:pl-16 lg:pr-4 py-12 lg:py-10">
          <div className="inline-flex items-center gap-2 bg-teal-light text-teal px-4 py-2 rounded-full mb-5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            <span className="text-xs sm:text-sm font-medium">Voice-Powered • Multilingual • Made for India</span>
          </div>

          <h1 className="font-extrabold text-primary-navy tracking-tight mb-5 text-[2.5rem] leading-[1.08] sm:text-5xl sm:leading-[1.08] lg:text-[3.75rem] lg:leading-[1.06]">
            Manage Your Shop<br />
            with Just Your <span className="text-teal-bright relative inline-block">Voice
              <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-orange-accent rounded-full" style={{ transform: 'rotate(-3deg)' }} aria-hidden="true" />
            </span>
          </h1>

          <p className="text-[17px] lg:text-[18px] text-primary-dark/80 leading-relaxed mb-7 max-w-[580px]">
            Track sales, manage inventory, check profits and more —<br className="hidden sm:block" />
            simply by speaking. Built for small shopkeepers in India.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            {features.map((feature, index) => (
              <div key={feature.title} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-teal-light flex items-center justify-center text-teal">
                  {feature.icon}
                </div>
                <div>
                  <p className="font-semibold text-primary-navy text-xs sm:text-sm leading-tight">{feature.title}</p>
                  {feature.subtitle && <p className="text-[11px] sm:text-xs text-primary-dark/60 leading-tight">{feature.subtitle}</p>}
                </div>
                {index < features.length - 1 && (
                  <div className="w-px h-8 bg-gray-border mx-2" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-9">
            <button className="btn-primary group text-sm">
              <span>Get Started Free</span>
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="btn-secondary group text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Watch Demo</span>
            </button>
          </div>

          <p className="text-primary-dark/50 font-medium relative inline-flex items-center gap-2 text-sm" style={{ fontFamily: "'Poppins', cursive" }}>
            <span className="relative">— Empowering Small Businesses —</span>
            <span className="absolute -bottom-1 left-1/2 w-12 h-0.5 bg-orange-accent rounded-full" style={{ transform: 'translateX(-50%) rotate(-2deg)' }} aria-hidden="true" />
          </p>
        </div>
      </div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 320%22%3E%3Cpath fill=%22%23EAFBFC%22 fill-opacity=%221%22 d=%22M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,202.7C960,192,1056,192,1152,202.7C1248,213,1344,235,1392,245.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z%22%3E%3C/path%3E%3C/svg%3E')] bg-cover bg-bottom pointer-events-none" aria-hidden="true" />
    </section>
  );
};

export default HeroSection;