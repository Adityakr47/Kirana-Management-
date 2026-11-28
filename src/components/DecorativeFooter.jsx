const DecorativeFooter = () => {
  return (
    <footer className="relative pt-16 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <svg viewBox="0 0 1440 320" className="w-full h-auto block" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0B2B5B" />
              <stop offset="100%" stopColor="#102F5E" />
            </linearGradient>
            <linearGradient id="wave2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#008C95" />
              <stop offset="100%" stopColor="#16B8C4" />
            </linearGradient>
            <linearGradient id="wave3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EAFBFC" />
              <stop offset="100%" stopColor="#F2FAFF" />
            </linearGradient>
          </defs>

          <path
            fill="url(#wave3)"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,261.3C672,256,768,224,864,197.3C960,171,1056,149,1152,144C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />

          <path
            fill="url(#wave2)"
            opacity="0.6"
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,202.7C960,192,1056,192,1152,202.7C1248,213,1344,235,1392,245.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />

          <path
            fill="url(#wave1)"
            opacity="0.4"
            d="M0,256L48,245.3C96,235,192,213,288,218.7C384,224,480,256,576,261.3C672,267,768,245,864,218.7C960,192,1056,160,1152,154.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="absolute bottom-0 right-0 w-full max-w-2xl h-64 opacity-20" aria-hidden="true">
          <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="silhouetteGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#0B2B5B" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#008C95" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <path
              fill="url(#silhouetteGradient)"
              d="M50,200 L50,120 Q60,100 70,110 Q80,120 90,105 Q100,90 110,100 Q120,110 130,95 Q140,80 150,90 Q160,100 170,85 Q180,70 190,80 Q200,90 210,75 Q220,60 230,70 Q240,80 250,65 Q260,50 270,60 Q280,70 290,55 Q300,40 310,50 Q320,60 330,45 Q340,30 350,40 Q360,50 370,35 Q380,20 390,30 Q400,40 410,25 Q420,10 430,20 Q440,30 450,15 Q460,5 470,15 Q480,25 490,10 Q500,0 510,10 Q520,20 530,10 Q540,0 550,10 Q560,20 570,15 Q580,25 590,20 L590,200 Z"
            />

            <ellipse cx="120" cy="160" rx="40" ry="30" fill="#2D5A3D" opacity="0.4" />
            <ellipse cx="280" cy="170" rx="50" ry="35" fill="#2D5A3D" opacity="0.3" />
            <ellipse cx="450" cy="155" rx="45" ry="28" fill="#2D5A3D" opacity="0.35" />
            <ellipse cx="520" cy="165" rx="30" ry="22" fill="#2D5A3D" opacity="0.25" />

            <rect x="80" y="130" width="25" height="70" fill="#8B7355" opacity="0.3" rx="2" />
            <rect x="85" y="115" width="15" height="20" fill="#A0522D" opacity="0.3" rx="1" />
            <rect x="200" y="140" width="20" height="60" fill="#8B7355" opacity="0.25" rx="2" />
            <rect x="202" y="125" width="16" height="20" fill="#A0522D" opacity="0.25" rx="1" />
            <rect x="350" y="125" width="30" height="75" fill="#8B7355" opacity="0.3" rx="2" />
            <rect x="355" y="110" width="20" height="20" fill="#A0522D" opacity="0.3" rx="1" />
            <rect x="420" y="135" width="18" height="65" fill="#8B7355" opacity="0.25" rx="2" />
            <rect x="422" y="120" width="14" height="18" fill="#A0522D" opacity="0.25" rx="1" />
          </svg>
        </div>

        <div className="text-center py-8 relative z-10">
          <p className="text-primary-dark/50 text-sm">
            © 2024 Kirana Management. Empowering small businesses across India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default DecorativeFooter;