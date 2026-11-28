const TrustSection = () => {
  const trustItems = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Trusted by 10,000+ Small',
      subtitle: 'Businesses Across India',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Building Trust',
      subtitle: 'in Every Transaction',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      title: 'Supporting Local Shops',
      subtitle: 'and Customers',
    },
  ];

  return (
    <section className="relative py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-light via-white to-cyan-light" aria-hidden="true" />

      <div className="relative max-w-5xl mx-auto">
        <div className="bg-teal-light/50 backdrop-blur-sm rounded-3xl p-2 lg:p-3 border border-teal-light/50 shadow-xl">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 lg:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {trustItems.map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center relative">
                  {index > 0 && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gray-border/50 hidden md:block" aria-hidden="true" />
                  )}
                  <div className="w-16 h-16 rounded-2xl bg-teal-light flex items-center justify-center text-teal mb-5">
                    {item.icon}
                  </div>
                  <p className="text-lg lg:text-xl font-semibold text-primary-navy leading-tight whitespace-pre-line">
                    {item.title}
                    <br />
                    <span className="text-primary-dark/70 font-medium">{item.subtitle}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;