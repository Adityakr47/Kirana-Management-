import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const LoginPage = () => {
  const navigate = useNavigate();
  const { signIn, isShopkeeper, isCustomer } = useAuth();

  const [accountType, setAccountType] = useState('Shopkeeper');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const benefits = [
    {
      title: 'Voice-Powered Management',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      ),
    },
    {
      title: 'Track Sales & Profit',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      ),
    },
    {
      title: 'Manage Inventory Easily',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      ),
    },
  ];

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await signIn(email, password);

      if (error) {
        if (error.message.includes('Email not confirmed') || error.message.includes('email not verified')) {
          setErrorMessage('Please verify your email address before logging in. Check your inbox for the verification link.');
        } else if (error.message.includes('Invalid login credentials') || error.message.includes('invalid credentials')) {
          setErrorMessage('Invalid email or password. Please try again.');
        } else {
          setErrorMessage(error.message || 'Login failed. Please try again.');
        }
        return;
      }

      if (data.user) {
        // The AuthContext will handle profile checking via onAuthStateChange
        // Give it a moment to update
        setTimeout(() => {
          if (accountType === 'Shopkeeper') {
            if (isShopkeeper) {
              setSuccessMessage('Login successful! Redirecting to dashboard...');
              setTimeout(() => {
                navigate('/dashboard');
              }, 1000);
            } else {
              setErrorMessage('This account is not authorized for shopkeeper access.');
              supabase.auth.signOut();
            }
          } else if (accountType === 'Customer') {
            if (isCustomer) {
              setSuccessMessage('Login successful! Redirecting to customer dashboard...');
              setTimeout(() => {
                navigate('/customer/dashboard');
              }, 1000);
            } else {
              setErrorMessage('This account is not authorized for customer access.');
              supabase.auth.signOut();
            }
          }
        }, 500);
      }
    } catch {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar current="login" />

      <main className="pt-18 lg:pt-20 pb-8">
        <div className="relative min-h-[calc(100vh-9rem)] w-full bg-gradient-to-b from-cyan-light via-white to-teal-light overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-bright/10 pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-orange-accent/10 pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Unified login container */}
            <div className="w-full rounded-[28px] overflow-hidden shadow-xl border border-gray-border/60 bg-white grid lg:grid-cols-[53%_47%]">
              {/* LEFT: visual / illustration */}
              <div className="relative bg-gradient-to-br from-teal-light to-cyan-light flex flex-col">
                <div className="relative z-10 px-10 sm:px-12 lg:px-[52px] pt-10 lg:pt-12 pb-2">
                  <h2 className="text-4xl sm:text-[2.75rem] font-extrabold text-primary-navy leading-none tracking-tight mb-4">
                    Welcome Back!
                  </h2>
                  <p className="text-lg sm:text-xl text-primary-dark/80 leading-relaxed mb-8">
                    Login to manage your shop with ease.
                  </p>

                  <ul className="space-y-4">
                    {benefits.map((b) => (
                      <li key={b.title} className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-full bg-white/70 border border-teal-light flex items-center justify-center text-teal shrink-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            {b.icon}
                          </svg>
                        </span>
                        <span className="font-semibold text-primary-navy text-base sm:text-lg">{b.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Illustration — full composition visible beneath the feature points */}
                <div className="relative z-0 w-full flex-1 flex items-end justify-center min-h-[220px]">
                  <img
                    src="/login-image.png"
                    alt="Kirana Management shopkeeper welcome illustration"
                    className="w-full h-auto object-contain object-bottom"
                    loading="eager"
                  />
                  {/* Soft top-edge blend into the light-blue panel */}
                  <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-cyan-light via-cyan-light/70 to-transparent pointer-events-none" aria-hidden="true" />
                </div>

                <div className="absolute top-10 right-8 w-24 h-24 rounded-full bg-orange-accent/10 pointer-events-none" aria-hidden="true" />
              </div>

              {/* RIGHT: login form */}
              <div className="bg-white flex items-center justify-center px-8 sm:px-10 lg:px-12 py-10 lg:py-12">
                <div className="w-full max-w-[420px]">
                  <div className="flex flex-col items-center text-center mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal to-teal-bright flex items-center justify-center mb-4">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h1 className="text-2xl sm:text-[1.75rem] font-extrabold text-primary-navy leading-tight">
                      Login to Kirana Management
                    </h1>
                  </div>

                  {errorMessage && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  {successMessage && (
                    <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm" role="alert">
                      {successMessage}
                    </div>
                  )}

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-primary-navy mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={handleEmailChange}
                        className={`w-full rounded-xl border border-gray-border bg-cyan-light/40 px-4 py-2.5 text-primary-navy placeholder-primary-dark/40 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/30 transition ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        disabled={isLoading}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-sm text-red-500" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-primary-navy mb-2">Account Type</span>
                      <div className="grid grid-cols-2 gap-1 p-1 bg-cyan-light/50 rounded-xl border border-gray-border/70">
                        {['Shopkeeper', 'Customer'].map((type) => (
                          <button
                            type="button"
                            key={type}
                            onClick={() => setAccountType(type)}
                            className={`py-2 rounded-lg text-sm font-semibold transition-colors ${
                              accountType === type
                                ? 'bg-primary-navy text-white shadow'
                                : 'text-primary-dark/70 hover:text-primary-navy'
                            }`}
                            disabled={isLoading}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-primary-navy mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          placeholder="Enter Password"
                          value={password}
                          onChange={handlePasswordChange}
                          className={`w-full rounded-xl border border-gray-border bg-cyan-light/40 px-4 py-2.5 pr-12 text-primary-navy placeholder-primary-dark/40 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/30 transition ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                          aria-invalid={errors.password ? 'true' : 'false'}
                          aria-describedby={errors.password ? 'password-error' : undefined}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute inset-y-0 right-0 px-4 flex items-center text-primary-dark/50 hover:text-teal transition-colors"
                          disabled={isLoading}
                        >
                          {showPassword ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.324m6.662-6.662A10.05 10.05 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.324M15 12a3 3 0 11-6 0 3 3 0 016 0zM3 3l18 18" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p id="password-error" className="mt-1.5 text-sm text-red-500" role="alert">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 rounded border-gray-border text-primary-navy focus:ring-teal/30"
                          disabled={isLoading}
                        />
                        <span className="text-sm text-primary-dark/70">Remember Me</span>
                      </label>
                      <a href="#forgot" className="text-sm font-medium text-teal hover:text-teal-bright transition-colors">
                        Forgot Password?
                      </a>
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center text-base py-3" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Logging in...
                        </>
                      ) : (
                        'Login'
                      )}
                    </button>
                  </form>

                  <p className="mt-5 text-center text-sm text-primary-dark/70">
                    Don&apos;t have an account?{' '}
                    <a href="/signup" className="font-semibold text-teal hover:text-teal-bright transition-colors">
                      Sign Up
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;