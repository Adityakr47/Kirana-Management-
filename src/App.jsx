import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { useAuth } from './context/useAuth';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';

const ProtectedRoute = ({ requiredRole, children }) => {
  const { isAuthenticated, role, loading, initialized } = useAuth();

  if (loading || !initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin h-10 w-10 text-teal" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-primary-dark">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AdminLayout = () => (
  <ProtectedRoute requiredRole="shopkeeper">
    <Outlet />
  </ProtectedRoute>
);

const UserLayout = () => (
  <ProtectedRoute requiredRole="customer">
    <Outlet />
  </ProtectedRoute>
);

const AdminDashboard = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-primary-navy mb-4">Shopkeeper Dashboard</h1>
      <p className="text-primary-dark">Welcome to your shop management dashboard.</p>
    </div>
  </div>
);

const UserDashboard = () => (
  <div className="min-h-screen bg-gray-50 py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-primary-navy mb-4">Customer Dashboard</h1>
      <p className="text-primary-dark">Welcome to your customer dashboard.</p>
    </div>
  </div>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Route>
      <Route element={<UserLayout />}>
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/*" element={<UserDashboard />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;