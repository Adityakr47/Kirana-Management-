import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [accountType, setAccountType] = useState('shopkeeper');
  const [showVerificationNotice, setShowVerificationNotice] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    const errors = [];
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('One uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('One lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('One number');
    }
    if (!/[!@#$%^&*]/.test(password)) {
      errors.push('One special character (!@#$%^&*)');
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const provisionRole = async (userId) => {
    const endpoint = accountType === 'shopkeeper' 
      ? '/functions/v1/provision-shopkeeper' 
      : '/functions/v1/provision-customer';

    const response = await fetch(`${window.location.origin}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Provisioning failed');
    }

    return data;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setShowVerificationNotice(false);

    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordErrors = validatePassword(formData.password);
      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors.join(', ');
      }
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await signUp(formData.email, formData.password);

      if (error) {
        if (error.message.includes('already registered') || error.message.includes('already exists')) {
          setErrorMessage('An account with this email already exists');
        } else {
          setErrorMessage(error.message || 'Registration failed. Please try again.');
        }
        return;
      }

      if (data.user) {
        // Provision role via Edge Function (server-side)
        await provisionRole(data.user.id);

        if (!data.session) {
          // Email verification required
          setShowVerificationNotice(true);
          setSuccessMessage('Account created! Please check your email and click the verification link to activate your account.');
        } else {
          // Auto-confirmed
          setSuccessMessage('Account created successfully! Redirecting...');
          setTimeout(() => {
            navigate(accountType === 'shopkeeper' ? '/dashboard' : '/customer/dashboard');
          }, 1500);
        }
      }
    } catch (err) {
      setErrorMessage(err.message || 'Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setErrorMessage('');
    setIsGoogleLoading(true);

    try {
      setErrorMessage('Google authentication is not configured yet. Please use email/password signup.');
    } catch {
      setErrorMessage('Google signup failed. Please try again.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const passwordRequirements = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { label: 'One lowercase letter', met: /[a-z]/.test(formData.password) },
    { label: 'One number', met: /[0-9]/.test(formData.password) },
    { label: 'One special character (!@#$%^&*)', met: /[!@#$%^&*]/.test(formData.password) },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar current="signup" />

      <main className="pt-18 lg:pt-20 pb-8">
        <div className="relative w-full bg-gradient-to-b from-cyan-light via-white to-teal-light overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-bright/10 pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-orange-accent/10 pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="w-full rounded-[24px] overflow-hidden shadow-xl border border-gray-border/60 bg-white grid lg:grid-cols-[55%_45%]">
              {/* LEFT: visual / illustration */}
              <div className="relative bg-gradient-to-br from-teal-light to-cyan-light flex flex-col">
                <div className="relative z-10 px-8 sm:px-10 lg:px-[40px] pt-8 lg:pt-10 pb-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal-bright flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-lg font-bold text-primary-navy leading-tight">Kirana</span>
                      <span className="block text-base font-bold text-primary-navy leading-tight">Management</span>
                    </div>
                  </div>

                  <h2 className="text-3xl sm:text-[2.25rem] font-extrabold text-primary-navy leading-none tracking-tight mb-3">
                    Create Your Account
                  </h2>
                  <p className="text-base sm:text-lg text-primary-dark/80 leading-relaxed mb-6">
                    Start managing your shop smarter with the power of voice.
                  </p>

                  <p className="text-primary-navy font-medium text-sm sm:text-base leading-relaxed mb-6">
                    Manage sales, inventory and customer transactions — all in one place.
                  </p>

                  <ul className="space-y-2.5">
                    {[
                      'Voice-powered shop management',
                      'Track sales & profit in real-time',
                      'Easy inventory management',
                      'Customer transaction history'
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-white/70 border border-teal-light flex items-center justify-center text-teal shrink-0">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="font-medium text-primary-navy text-sm sm:text-base">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Illustration */}
                <div className="relative z-0 w-full flex-1 flex items-end justify-center min-h-[160px] max-h-[280px]">
                  <img
                    src="/login-image.png"
                    alt="Kirana Management shopkeeper illustration"
                    className="w-full h-auto object-contain object-bottom max-h-[260px]"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-cyan-light via-cyan-light/70 to-transparent pointer-events-none" aria-hidden="true" />
                </div>

                <div className="absolute top-8 right-6 w-20 h-20 rounded-full bg-orange-accent/10 pointer-events-none" aria-hidden="true" />
              </div>

              {/* RIGHT: signup form */}
              <div className="bg-white flex items-center justify-center px-6 sm:px-8 lg:px-10 py-8 lg:py-10">
                <div className="w-full max-w-[400px]">
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal to-teal-bright flex items-center justify-center mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </div>
                    <h1 className="text-xl sm:text-[1.5rem] font-extrabold text-primary-navy leading-tight">
                      Sign Up for Kirana Management
                    </h1>
                  </div>

                  {errorMessage && (
                    <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  {successMessage && (
                    <div className="mb-4 p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm" role="alert">
                      {successMessage}
                    </div>
                  )}

                  {showVerificationNotice && (
                    <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm" role="alert">
                      <strong>Email verification required:</strong> A verification link has been sent to your email. Please check your inbox (and spam folder) and click the link to activate your account. You can log in after verification.
                    </div>
                  )}

                  <form className="space-y-3.5" onSubmit={handleSubmit}>
                    <div>
                      <span className="block text-sm font-semibold text-primary-navy mb-1.5">Account Type</span>
                      <div className="grid grid-cols-2 gap-1 p-1 bg-cyan-light/50 rounded-xl border border-gray-border/70">
                        {[
                          { label: 'Customer', value: 'customer' },
                          { label: 'Shopkeeper', value: 'shopkeeper' },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setAccountType(option.value)}
                            className={`py-2 rounded-lg text-sm font-semibold transition-colors ${
                              accountType === option.value
                                ? 'bg-primary-navy text-white shadow'
                                : 'text-primary-dark/70 hover:text-primary-navy'
                            }`}
                            aria-pressed={accountType === option.value}
                            disabled={isLoading}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-primary-navy mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full rounded-xl border border-gray-border bg-cyan-light/40 px-4 py-2.5 text-primary-navy placeholder-primary-dark/40 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/30 transition ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        disabled={isLoading}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-primary-navy mb-1.5">
                        Create Password
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleChange}
                          className={`w-full rounded-xl border border-gray-border bg-cyan-light/40 px-4 py-2.5 pr-12 text-primary-navy placeholder-primary-dark/40 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/30 transition ${errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                          aria-invalid={errors.password ? 'true' : 'false'}
                          aria-describedby={errors.password ? 'password-error' : 'password-hint'}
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
                        <p id="password-error" className="mt-1 text-sm text-red-500" role="alert">
                          {errors.password}
                        </p>
                      )}
                      {!errors.password && formData.password && (
                        <div id="password-hint" className="mt-1.5 space-y-0.5" role="list">
                          {passwordRequirements.map((req) => (
                            <div key={req.label} className="flex items-center gap-1.5 text-xs" role="listitem">
                              <span className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${req.met ? 'border-green-500 text-green-500' : 'border-gray-border text-transparent'}`}>
                                {req.met && <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                              </span>
                              <span className={`${req.met ? 'text-green-600' : 'text-primary-dark/50'}`}>{req.label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-semibold text-primary-navy mb-1.5">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          placeholder="Confirm your password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className={`w-full rounded-xl border border-gray-border bg-cyan-light/40 px-4 py-2.5 pr-12 text-primary-navy placeholder-primary-dark/40 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/30 transition ${errors.confirmPassword ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                          aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                          aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((v) => !v)}
                          aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                          className="absolute inset-y-0 right-0 px-4 flex items-center text-primary-dark/50 hover:text-teal transition-colors"
                          disabled={isLoading}
                        >
                          {showConfirmPassword ? (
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
                      {errors.confirmPassword && (
                        <p id="confirm-error" className="mt-1 text-sm text-red-500" role="alert">
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full justify-center text-base py-2.5"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </form>

                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-border/60" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-primary-dark/60">OR</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleSignup}
                    disabled={isGoogleLoading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-xl border border-gray-border bg-white text-primary-navy font-medium hover:bg-cyan-light/50 hover:border-teal/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span>{isGoogleLoading ? 'Connecting...' : 'Continue with Google'}</span>
                  </button>

                  <p className="mt-4 text-center text-sm text-primary-dark/70">
                    Already have an account?{' '}
                    <a href="/login" className="font-semibold text-teal hover:text-teal-bright transition-colors">
                      Login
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

export default SignupPage;