import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ShopkeeperDashboard from './components/ShopkeeperDashboard';
import CustomerDashboard from './components/CustomerDashboard';
import { ShopkeeperProtectedRoute, CustomerProtectedRoute, PublicOnlyRoute, UnauthorizedPage } from './components/ProtectedRoute';

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar current="home" />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function LandingPage() {
  return (
    <PublicLayout>
      <HeroSection />
      <FeatureCards />
      <TrustSection />
    </PublicLayout>
  );
}

function LoginWrapper() {
  return (
    <PublicOnlyRoute>
      <LoginPage />
    </PublicOnlyRoute>
  );
}

function SignupWrapper() {
  return (
    <PublicOnlyRoute>
      <SignupPage />
    </PublicOnlyRoute>
  );
}

function ShopkeeperDashboardWrapper() {
  return (
    <ShopkeeperProtectedRoute>
      <ShopkeeperDashboard />
    </ShopkeeperProtectedRoute>
  );
}

function CustomerDashboardWrapper() {
  return (
    <CustomerProtectedRoute>
      <CustomerDashboard />
    </CustomerProtectedRoute>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginWrapper />} />
        <Route path="/signup" element={<SignupWrapper />} />
        <Route path="/dashboard" element={<ShopkeeperDashboardWrapper />} />
        <Route path="/customer/dashboard" element={<CustomerDashboardWrapper />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;