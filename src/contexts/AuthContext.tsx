// =============================================================================
// MODERN AUTHENTICATION CONTEXT
// =============================================================================

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { User, SignUpForm, SignInForm } from '@/types';
import { auth, AuthSession } from '@/lib/auth';

// =============================================================================
// TYPES
// =============================================================================

interface AuthContextType {
  // State
  user: User | null;
  session: AuthSession | null;
  loading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  signUp: (form: SignUpForm) => Promise<{ success: boolean; errors?: string[] }>;
  signIn: (form: SignInForm) => Promise<{ success: boolean; errors?: string[] }>;
  signOut: () => Promise<void>;
  signInAsDemo: () => Promise<{ success: boolean; errors?: string[] }>;
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; errors?: string[] }>;
  
  // Utilities
  refreshSession: () => void;
}

// =============================================================================
// CONTEXT
// =============================================================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// =============================================================================
// PROVIDER
// =============================================================================

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // ===========================================================================
  // STATE
  // ===========================================================================
  
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ===========================================================================
  // INITIALIZATION
  // ===========================================================================
  
  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Initialize the auth system
        auth.initializeAuth();
        
        // Get current user and session
        const currentUser = auth.getCurrentUser();
        const currentSession = auth.getSession();
        
        setUser(currentUser);
        setSession(currentSession);
        setIsAuthenticated(!!currentUser);
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // ===========================================================================
  // SESSION REFRESH
  // ===========================================================================
  
  const refreshSession = useCallback(() => {
    const currentUser = auth.getCurrentUser();
    const currentSession = auth.getSession();
    
    setUser(currentUser);
    setSession(currentSession);
    setIsAuthenticated(!!currentUser);
  }, []);

  // ===========================================================================
  // AUTHENTICATION ACTIONS
  // ===========================================================================
  
  const handleSignUp = useCallback(async (form: SignUpForm) => {
    setLoading(true);
    try {
      const result = await auth.signUp(form);
      
      if (result.success && result.user) {
        setUser(result.user);
        setSession(auth.getSession());
        setIsAuthenticated(true);
      }
      
      return result;
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, errors: ['An unexpected error occurred'] };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignIn = useCallback(async (form: SignInForm) => {
    setLoading(true);
    try {
      const result = await auth.signIn(form);
      
      if (result.success && result.user) {
        setUser(result.user);
        setSession(auth.getSession());
        setIsAuthenticated(true);
      }
      
      return result;
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, errors: ['An unexpected error occurred'] };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setLoading(true);
    try {
      auth.signOut();
      setUser(null);
      setSession(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignInAsDemo = useCallback(async () => {
    setLoading(true);
    try {
      const result = auth.signInAsDemo();
      
      if (result.success && result.user) {
        setUser(result.user);
        setSession(auth.getSession());
        setIsAuthenticated(true);
      }
      
      return result;
    } catch (error) {
      console.error('Demo sign in error:', error);
      return { success: false, errors: ['Failed to sign in as demo user'] };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUpdateProfile = useCallback(async (updates: Partial<User>) => {
    try {
      const updatedUser = auth.updateUser(updates);
      
      if (updatedUser) {
        setUser(updatedUser);
        setSession(auth.getSession());
        return { success: true };
      }
      
      return { success: false, errors: ['Failed to update profile'] };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, errors: ['An unexpected error occurred'] };
    }
  }, []);

  // ===========================================================================
  // AUTO REFRESH
  // ===========================================================================
  
  useEffect(() => {
    if (!isAuthenticated) return;

    // Set up auto-refresh every 5 minutes
    const interval = setInterval(() => {
      refreshSession();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated, refreshSession]);

  // ===========================================================================
  // CONTEXT VALUE
  // ===========================================================================
  
  const value: AuthContextType = {
    // State
    user,
    session,
    loading,
    isAuthenticated,
    
    // Actions
    signUp: handleSignUp,
    signIn: handleSignIn,
    signOut: handleSignOut,
    signInAsDemo: handleSignInAsDemo,
    updateProfile: handleUpdateProfile,
    
    // Utilities
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 