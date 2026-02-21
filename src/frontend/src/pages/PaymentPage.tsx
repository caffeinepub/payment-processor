import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useIsStripeConfigured } from '../hooks/useQueries';
import PaymentForm from '../components/PaymentForm';
import UserProfileSetup from '../components/UserProfileSetup';
import { Shield, AlertCircle, Settings } from 'lucide-react';

export default function PaymentPage() {
  const navigate = useNavigate();
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: isStripeConfigured, isLoading: stripeLoading } = useIsStripeConfigured();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing || profileLoading || stripeLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="bg-card border border-border rounded-2xl shadow-lg p-12">
          <div className="bg-primary/10 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <Shield className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">Secure Payment Portal</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Please log in to access the payment processing system
          </p>
          <p className="text-sm text-muted-foreground">
            Your identity is verified using Internet Identity for maximum security
          </p>
        </div>
      </div>
    );
  }

  if (isStripeConfigured === false) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="bg-card border border-border rounded-2xl shadow-lg p-12">
          <div className="bg-destructive/10 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <AlertCircle className="h-10 w-10 text-destructive" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">Stripe Not Configured</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Payment processing requires Stripe configuration
          </p>
          <button
            onClick={() => navigate({ to: '/setup' })}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-6 rounded-lg transition-colors"
          >
            <Settings className="h-5 w-5" />
            Configure Stripe
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {showProfileSetup && <UserProfileSetup onComplete={() => {}} />}
      
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">Process Payment</h1>
          <p className="text-muted-foreground text-lg">
            Secure and encrypted payment processing
          </p>
        </div>

        <div className="mb-8">
          <img
            src="/assets/generated/security-badge.dim_200x200.png"
            alt="Security Badge"
            className="h-24 w-24 mx-auto opacity-80"
          />
        </div>

        <PaymentForm />

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by Stripe • PCI DSS Compliant • 256-bit SSL Encryption
          </p>
        </div>
      </div>
    </>
  );
}
