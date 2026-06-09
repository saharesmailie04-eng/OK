import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export type SubscriptionPlan = 'free' | 'starter' | 'pro' | 'enterprise';

interface SubscriptionContextType {
  plan: SubscriptionPlan;
  isTrialing: boolean;
  canAccessFeature: (feature: string) => boolean;
}

const FEATURE_ACCESS: Record<SubscriptionPlan, string[]> = {
  free: ['dashboard', 'basic-analytics'],
  starter: ['dashboard', 'basic-analytics', 'pricing-tools'],
  pro: ['dashboard', 'basic-analytics', 'pricing-tools', 'market-intelligence', 'guest-experience'],
  enterprise: ['dashboard', 'basic-analytics', 'pricing-tools', 'market-intelligence', 'guest-experience', 'api-access'],
};

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

interface SubscriptionProviderProps {
  children: ReactNode;
}

export const SubscriptionProvider: React.FC<SubscriptionProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const plan = user?.subscription.plan ?? 'free';
  const isTrialing = user?.subscription.status === 'trialing';

  const canAccessFeature = (feature: string) => {
    return FEATURE_ACCESS[plan].includes(feature);
  };

  return (
    <SubscriptionContext.Provider value={{ plan, isTrialing, canAccessFeature }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
