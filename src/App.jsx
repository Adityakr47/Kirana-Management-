import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const isLoginRoute = pathname === '/login';
  const isSignupRoute = pathname === '/signup';

  if (isLoginRoute) {
    return <LoginPage />;
  }

  if (isSignupRoute) {
    return <SignupPage />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar current="home" />
      <main>
        <HeroSection />
        <FeatureCards />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;