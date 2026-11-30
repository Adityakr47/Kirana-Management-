import { useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  const fetchProfile = useCallback(async (currentUser, currentRole) => {
    if (!currentUser || !currentRole) {
      setProfile(null);
      return;
    }
    try {
      const profileData = await authService.getUserProfile(currentUser.id, currentRole);
      setProfile(profileData);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      setProfile(null);
    }
  }, []);

  const initializeAuth = useCallback(async () => {
    try {
      const currentSession = await authService.getSession();
      if (currentSession?.user) {
        const currentUser = currentSession.user;
        const userRole = currentUser.user_metadata?.role || 'customer';
        
        setSession(currentSession);
        setUser(currentUser);
        setRole(userRole);
        await fetchProfile(currentUser, userRole);
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      setLoading(false);
      setInitialized(true);
    }
  }, [fetchProfile]);

  useEffect(() => {
    let mounted = true;
    
    const init = async () => {
      await initializeAuth();
      if (!mounted) return;
    };
    
    init();

    const { data: { subscription } } = authService.onAuthStateChange(async (event, currentSession) => {
      if (!mounted) return;
      
      if (event === 'SIGNED_IN' && currentSession?.user) {
        const currentUser = currentSession.user;
        const userRole = currentUser.user_metadata?.role || 'customer';
        
        setSession(currentSession);
        setUser(currentUser);
        setRole(userRole);
        await fetchProfile(currentUser, userRole);
      } else if (event === 'SIGNED_OUT') {
        setSession(null);
        setUser(null);
        setRole(null);
        setProfile(null);
      } else if (event === 'TOKEN_REFRESHED' && currentSession?.user) {
        setSession(currentSession);
        const currentUser = currentSession.user;
        const userRole = currentUser.user_metadata?.role || 'customer';
        setRole(userRole);
        await fetchProfile(currentUser, userRole);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [initializeAuth, fetchProfile]);

  const signup = async (email, password, fullName, role) => {
    setLoading(true);
    try {
      const data = await authService.signup(email, password, fullName, role);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, selectedRole) => {
    setLoading(true);
    try {
      const result = await authService.login(email, password, selectedRole);
      return result;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates) => {
    if (!user || !role) return null;
    try {
      const updatedProfile = await authService.updateProfile(user.id, role, updates);
      if (updatedProfile) {
        setProfile(updatedProfile);
      }
      return updatedProfile;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  };

  const value = {
    user,
    session,
    role,
    profile,
    loading,
    initialized,
    signup,
    login,
    logout,
    updateProfile,
    isAuthenticated: !!session,
    isShopkeeper: role === 'shopkeeper',
    isCustomer: role === 'customer',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};