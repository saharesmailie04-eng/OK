import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  accountType: 'host' | 'traveler' | 'both';
  subscription: {
    plan: 'free' | 'starter' | 'pro' | 'enterprise';
    status: 'active' | 'cancelled' | 'past_due' | 'trialing';
    trialEndsAt?: string;
    currentPeriodEnd: string;
  };
  profile: {
    avatar?: string;
    phone?: string;
    timezone: string;
    notifications: {
      email: boolean;
      push: boolean;
      marketing: boolean;
    };
  };
  settings: {
    currency: string;
    language: string;
    darkMode: boolean;
  };
  createdAt: string;
  lastLogin: string;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  accountType: 'host' | 'traveler' | 'both';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock authentication - replace with real API calls
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          // Mock user data - replace with API call
          const mockUser: User = {
            id: '1',
            email: 'demo@hostkit.com',
            firstName: 'Demo',
            lastName: 'User',
            accountType: 'host',
            subscription: {
              plan: 'pro',
              status: 'trialing',
              trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            },
            profile: {
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
              phone: '+1 (555) 123-4567',
              timezone: 'America/New_York',
              notifications: {
                email: true,
                push: true,
                marketing: false,
              },
            },
            settings: {
              currency: 'USD',
              language: 'en',
              darkMode: true,
            },
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            isAdmin: false,
          };
          setUser(mockUser);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, _password: string) => {
    setLoading(true);
    try {
      // Mock login - replace with real API call
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'Demo',
        lastName: 'User',
        accountType: 'host',
        subscription: {
          plan: 'pro',
          status: 'trialing',
          trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        },
        profile: {
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          phone: '+1 (555) 123-4567',
          timezone: 'America/New_York',
          notifications: {
            email: true,
            push: true,
            marketing: false,
          },
        },
        settings: {
          currency: 'USD',
          language: 'en',
          darkMode: true,
        },
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        isAdmin: false,
      };

      localStorage.setItem('authToken', 'mock-jwt-token');
      setUser(mockUser);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    setLoading(true);
    try {
      // Mock registration - replace with real API call
      const newUser: User = {
        id: '1',
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        accountType: userData.accountType,
        subscription: {
          plan: 'free',
          status: 'trialing',
          trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          currentPeriodEnd: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        },
        profile: {
          timezone: 'America/New_York',
          notifications: {
            email: true,
            push: true,
            marketing: false,
          },
        },
        settings: {
          currency: 'USD',
          language: 'en',
          darkMode: true,
        },
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };

      localStorage.setItem('authToken', 'mock-jwt-token');
      setUser(newUser);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  const updateUser = async (userData: Partial<User>) => {
    if (!user) return;
    
    try {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      // In real app, sync with backend
    } catch (error) {
      console.error('Update user error:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      // Mock password reset - replace with real API call
      console.log('Password reset sent to:', email);
    } catch (error) {
      console.error('Reset password error:', error);
      throw error;
    }
  };

  const changePassword = async (_currentPassword: string, _newPassword: string) => {
    try {
      // Mock password change - replace with real API call
      console.log('Password changed successfully');
    } catch (error) {
      console.error('Change password error:', error);
      throw error;
    }
  };

  const refreshUser = async () => {
    if (!user) return;
    
    try {
      // Mock user refresh - replace with real API call
      const updatedUser = { ...user, lastLogin: new Date().toISOString() };
      setUser(updatedUser);
    } catch (error) {
      console.error('Refresh user error:', error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    resetPassword,
    changePassword,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};