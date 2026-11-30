import { supabase } from '../lib/supabaseClient';

export const authService = {
  async signup(email, password, fullName, role) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role,
        },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }

    if (data.user && !data.session) {
      throw new Error('Please check your email and click the confirmation link to verify your account before logging in.');
    }

    return data;
  },

  async login(email, password, selectedRole) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }

    if (!data.session) {
      throw new Error('Login failed. Please check your email and password.');
    }

    const { user } = data;

    const isShopkeeper = selectedRole === 'Shopkeeper';
    const profileTable = isShopkeeper ? 'shopkeeper_profiles' : 'customer_profiles';

    const { data: profile, error: profileError } = await supabase
      .from(profileTable)
      .select('id, role')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      throw new Error(`This account is not registered as a ${selectedRole}. Please select the correct account type.`);
    }

    if (profile.role !== (isShopkeeper ? 'shopkeeper' : 'customer')) {
      await supabase.auth.signOut();
      throw new Error('Account type mismatch. Please contact support.');
    }

    return { user, session: data.session, role: selectedRole.toLowerCase() };
  },

  async logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }
  },

  async getSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }
    return session;
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }
    return user;
  },

  async getUserProfile(userId, role) {
    const profileTable = role === 'shopkeeper' ? 'shopkeeper_profiles' : 'customer_profiles';
    const { data, error } = await supabase
      .from(profileTable)
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }
    return data;
  },

  async updateProfile(userId, role, updates) {
    const profileTable = role === 'shopkeeper' ? 'shopkeeper_profiles' : 'customer_profiles';
    const allowedFields = role === 'shopkeeper' 
      ? ['full_name', 'phone', 'shop_name'] 
      : ['full_name', 'phone'];
    
    const filteredUpdates = {};
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        filteredUpdates[key] = updates[key];
      }
    });

    if (Object.keys(filteredUpdates).length === 0) {
      return null;
    }

    const { data, error } = await supabase
      .from(profileTable)
      .update({ ...filteredUpdates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(this.getAuthErrorMessage(error));
    }
    return data;
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback);
  },

  getAuthErrorMessage(error) {
    const messages = {
      'Invalid login credentials': 'Invalid email or password. Please try again.',
      'Email not confirmed': 'Please verify your email address before logging in.',
      'User already registered': 'An account with this email already exists.',
      'Invalid email': 'Please enter a valid email address.',
      'Weak password': 'Password is too weak. Please use a stronger password.',
      'Signup disabled': 'Signup is currently disabled. Please try again later.',
      'Email rate limit exceeded': 'Too many requests. Please wait before trying again.',
    };

    return messages[error.message] || error.message || 'An authentication error occurred.';
  },
};