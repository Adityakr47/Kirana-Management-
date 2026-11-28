import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';

function App() {
  const isLoginRoute = window.location.pathname.replace(/\/+$/, '') === '/login';

  if (isLoginRoute) {
    return <LoginPage />;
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