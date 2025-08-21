// =============================================================================
// LOCAL AUTHENTICATION SYSTEM
// =============================================================================

import { User, SignUpForm, SignInForm } from '@/types';
import { VerificationStatus } from '@/types';

// =============================================================================
// TYPES
// =============================================================================

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: number;
  refreshToken: string;
}

export interface AuthState {
  user: User | null;
  session: AuthSession | null;
  loading: boolean;
  isAuthenticated: boolean;
}

// =============================================================================
// STORAGE KEYS
// =============================================================================

const STORAGE_KEYS = {
  SESSION: 'horus_auth_session',
  USERS: 'horus_users',
  REFRESH_TOKENS: 'horus_refresh_tokens',
} as const;

// =============================================================================
// UTILITIES
// =============================================================================

const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

const generateToken = (): string => {
  return btoa(Math.random().toString() + Date.now().toString()).replace(/[^a-zA-Z0-9]/g, '');
};

const hashPassword = async (password: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
};

const isTokenExpired = (expiresAt: number): boolean => {
  return Date.now() > expiresAt;
};

// =============================================================================
// STORAGE HELPERS
// =============================================================================

const getStorageItem = <T>(key: string): T | null => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
  }
};

const removeStorageItem = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
  }
};

// =============================================================================
// USER MANAGEMENT
// =============================================================================

const getUsers = (): Record<string, User> => {
  return getStorageItem<Record<string, User>>(STORAGE_KEYS.USERS) || {};
};

const saveUser = (user: User): void => {
  const users = getUsers();
  users[user.id] = user;
  setStorageItem(STORAGE_KEYS.USERS, users);
};

const findUserByEmail = (email: string): User | null => {
  const users = getUsers();
  return Object.values(users).find(user => user.email.toLowerCase() === email.toLowerCase()) || null;
};

const findUserById = (id: string): User | null => {
  const users = getUsers();
  return users[id] || null;
};

// =============================================================================
// SESSION MANAGEMENT
// =============================================================================

const getSession = (): AuthSession | null => {
  return getStorageItem<AuthSession>(STORAGE_KEYS.SESSION);
};

const saveSession = (session: AuthSession): void => {
  setStorageItem(STORAGE_KEYS.SESSION, session);
};

const clearSession = (): void => {
  removeStorageItem(STORAGE_KEYS.SESSION);
};

const refreshSession = (refreshToken: string): AuthSession | null => {
  const refreshTokens = getStorageItem<Record<string, { userId: string; expiresAt: number }>>(STORAGE_KEYS.REFRESH_TOKENS) || {};
  const tokenData = refreshTokens[refreshToken];
  
  if (!tokenData || isTokenExpired(tokenData.expiresAt)) {
    return null;
  }
  
  const user = findUserById(tokenData.userId);
  if (!user) {
    return null;
  }
  
  const newSession = createSession(user);
  saveSession(newSession);
  
  // Clean up old refresh token
  delete refreshTokens[refreshToken];
  setStorageItem(STORAGE_KEYS.REFRESH_TOKENS, refreshTokens);
  
  return newSession;
};

const createSession = (user: User): AuthSession => {
  const token = generateToken();
  const refreshToken = generateToken();
  const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
  const refreshExpiresAt = Date.now() + (7 * 24 * 60 * 60 * 1000); // 7 days
  
  // Store refresh token
  const refreshTokens = getStorageItem<Record<string, { userId: string; expiresAt: number }>>(STORAGE_KEYS.REFRESH_TOKENS) || {};
  refreshTokens[refreshToken] = { userId: user.id, expiresAt: refreshExpiresAt };
  setStorageItem(STORAGE_KEYS.REFRESH_TOKENS, refreshTokens);
  
  return {
    user,
    token,
    expiresAt,
    refreshToken,
  };
};

// =============================================================================
// VALIDATION
// =============================================================================

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validateSignUpForm = (form: SignUpForm): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!form.email || !validateEmail(form.email)) {
    errors.push('Please enter a valid email address');
  }
  
  if (!form.fullName || form.fullName.trim().length < 2) {
    errors.push('Full name must be at least 2 characters long');
  }
  
  const passwordValidation = validatePassword(form.password);
  if (!passwordValidation.isValid) {
    errors.push(...passwordValidation.errors);
  }
  
  if (form.password !== form.confirmPassword) {
    errors.push('Passwords do not match');
  }
  
  if (!form.acceptTerms) {
    errors.push('You must accept the terms and conditions');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

// =============================================================================
// AUTHENTICATION FUNCTIONS
// =============================================================================

export const signUp = async (form: SignUpForm): Promise<{ success: boolean; user?: User; errors?: string[] }> => {
  try {
    // Validate form
    const validation = validateSignUpForm(form);
    if (!validation.isValid) {
      return { success: false, errors: validation.errors };
    }
    
    // Check if user already exists
    const existingUser = findUserByEmail(form.email);
    if (existingUser) {
      return { success: false, errors: ['An account with this email already exists'] };
    }
    
    // Create new user
    const hashedPassword = await hashPassword(form.password);
    const user: User = {
      id: generateId(),
      email: form.email.toLowerCase(),
      fullName: form.fullName.trim(),
      phone: form.phone?.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(form.fullName)}&background=random`,
      dateOfBirth: undefined,
      preferences: {
        preferredLocations: [],
        budgetRange: { min: 0, max: 10000, currency: 'USD' },
        preferredPropertyTypes: [],
        amenities: [],
        accessibility: [],
        languages: ['English'],
        notifications: {
          email: true,
          push: true,
          sms: false,
          marketing: form.acceptMarketing,
        },
      },
      verificationStatus: VerificationStatus.UNVERIFIED,
      isEmailVerified: false,
      lastLoginAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    // Save user
    saveUser(user);
    
    // Create session
    const session = createSession(user);
    saveSession(session);
    
    return { success: true, user };
  } catch (error) {
    console.error('Sign up error:', error);
    return { success: false, errors: ['An unexpected error occurred. Please try again.'] };
  }
};

export const signIn = async (form: SignInForm): Promise<{ success: boolean; user?: User; errors?: string[] }> => {
  try {
    // Validate email
    if (!form.email || !validateEmail(form.email)) {
      return { success: false, errors: ['Please enter a valid email address'] };
    }
    
    // Find user
    const user = findUserByEmail(form.email);
    if (!user) {
      return { success: false, errors: ['Invalid email or password'] };
    }
    
    // Verify password (in a real app, you'd have stored hashed passwords)
    // For demo purposes, we'll create a simple check
    const hashedPassword = await hashPassword(form.password);
    const storedPassword = await hashPassword('password123'); // Demo password
    
    if (hashedPassword !== storedPassword) {
      return { success: false, errors: ['Invalid email or password'] };
    }
    
    // Update last login
    user.lastLoginAt = new Date().toISOString();
    user.updatedAt = new Date().toISOString();
    saveUser(user);
    
    // Create session
    const session = createSession(user);
    saveSession(session);
    
    return { success: true, user };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, errors: ['An unexpected error occurred. Please try again.'] };
  }
};

export const signOut = (): void => {
  clearSession();
};

export const getCurrentUser = (): User | null => {
  const session = getSession();
  if (!session || isTokenExpired(session.expiresAt)) {
    // Try to refresh session
    if (session?.refreshToken) {
      const refreshedSession = refreshSession(session.refreshToken);
      return refreshedSession?.user || null;
    }
    return null;
  }
  return session.user;
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const updateUser = (updates: Partial<User>): User | null => {
  const user = getCurrentUser();
  if (!user) return null;
  
  const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
  saveUser(updatedUser);
  
  // Update session
  const session = getSession();
  if (session) {
    session.user = updatedUser;
    saveSession(session);
  }
  
  return updatedUser;
};

// =============================================================================
// DEMO DATA
// =============================================================================

export const createDemoUser = (): User => {
  const demoUser: User = {
    id: 'demo-user-id',
    email: 'demo@horusluxury.com',
    fullName: 'Demo User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-01-01',
    preferences: {
      preferredLocations: ['Maldives', 'Santorini', 'Swiss Alps'],
      budgetRange: { min: 500, max: 5000, currency: 'USD' },
      preferredPropertyTypes: ['VILLA', 'PENTHOUSE', 'LUXURY_SUITE'],
      amenities: ['WiFi', 'Pool', 'Spa', 'Gym'],
      accessibility: [],
      languages: ['English', 'Spanish'],
      notifications: {
        email: true,
        push: true,
        sms: false,
        marketing: true,
      },
    },
    verificationStatus: VerificationStatus.VERIFIED,
    isEmailVerified: true,
    lastLoginAt: new Date().toISOString(),
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  };
  
  saveUser(demoUser);
  return demoUser;
};

export const signInAsDemo = (): { success: boolean; user?: User; errors?: string[] } => {
  try {
    const demoUser = createDemoUser();
    const session = createSession(demoUser);
    saveSession(session);
    
    return { success: true, user: demoUser };
  } catch (error) {
    console.error('Demo sign in error:', error);
    return { success: false, errors: ['Failed to sign in as demo user'] };
  }
};

// =============================================================================
// INITIALIZATION
// =============================================================================

export const initializeAuth = (): void => {
  // Create demo user if no users exist
  const users = getUsers();
  if (Object.keys(users).length === 0) {
    createDemoUser();
  }
  
  // Clean up expired refresh tokens
  const refreshTokens = getStorageItem<Record<string, { userId: string; expiresAt: number }>>(STORAGE_KEYS.REFRESH_TOKENS) || {};
  const validTokens: Record<string, { userId: string; expiresAt: number }> = {};
  
  Object.entries(refreshTokens).forEach(([token, data]) => {
    if (!isTokenExpired(data.expiresAt)) {
      validTokens[token] = data;
    }
  });
  
  setStorageItem(STORAGE_KEYS.REFRESH_TOKENS, validTokens);
};

// =============================================================================
// EXPORTS
// =============================================================================

export const auth = {
  signUp,
  signIn,
  signOut,
  getCurrentUser,
  getSession,
  isAuthenticated,
  updateUser,
  signInAsDemo,
  initializeAuth,
};
