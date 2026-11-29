import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [shopkeeperProfile, setShopkeeperProfile] = useState(null);
  const [customerProfile, setCustomerProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkProfiles = useCallback(async (userId) => {
    try {
      // Check shopkeeper profile
      const { data: shopkeeperData } = await supabase
        .from('shopkeeper_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // Check customer profile
      const { data: customerData } = await supabase
        .from('customer_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // Determine role from app_metadata (authoritative) and profile existence
      const appRole = user?.app_metadata?.role;

      if (appRole === 'shopkeeper' && shopkeeperData) {
        setShopkeeperProfile(shopkeeperData);
        setCustomerProfile(null);
      } else if (appRole === 'customer' && customerData) {
        setCustomerProfile(customerData);
        setShopkeeperProfile(null);
      } else {
        // No valid role/profile combination
        setShopkeeperProfile(null);
        setCustomerProfile(null);
      }
    } catch {
      setShopkeeperProfile(null);
      setCustomerProfile(null);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkProfiles(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        await checkProfiles(session.user.id);
      } else {
        setShopkeeperProfile(null);
        setCustomerProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [checkProfiles]);

  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    return { data, error };
  };

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const value = {
    user,
    shopkeeperProfile,
    customerProfile,
    loading,
    isShopkeeper: !!shopkeeperProfile,
    isCustomer: !!customerProfile,
    signUp,
    signIn,
    signOut,
    checkProfiles,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}