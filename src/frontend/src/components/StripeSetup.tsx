import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { AlertCircle, CheckCircle2, Settings } from 'lucide-react';
import type { StripeConfiguration } from '../backend';

export default function StripeSetup() {
  const { actor } = useActor();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [secretKey, setSecretKey] = useState('');
  const [countries, setCountries] = useState('US,CA,GB');

  const setupMutation = useMutation({
    mutationFn: async (config: StripeConfiguration) => {
      if (!actor) throw new Error('Actor not available');
      await actor.setStripeConfiguration(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stripeConfigured'] });
      navigate({ to: '/' });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allowedCountries = countries.split(',').map(c => c.trim()).filter(Boolean);
    setupMutation.mutate({ secretKey, allowedCountries });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card border border-border rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-primary/10 p-3 rounded-xl">
            <Settings className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Stripe Configuration</h2>
            <p className="text-sm text-muted-foreground">Configure your Stripe payment settings</p>
          </div>
        </div>

        {setupMutation.isError && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-destructive">Configuration Error</p>
              <p className="text-sm text-destructive/80 mt-1">
                {setupMutation.error instanceof Error ? setupMutation.error.message : 'Failed to configure Stripe'}
              </p>
            </div>
          </div>
        )}

        {setupMutation.isSuccess && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-primary">Configuration Successful</p>
              <p className="text-sm text-primary/80 mt-1">Stripe has been configured successfully</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="secretKey" className="block text-sm font-medium text-foreground mb-2">
              Stripe Secret Key
            </label>
            <input
              id="secretKey"
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="sk_test_..."
              required
              className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Your Stripe secret key (starts with sk_test_ or sk_live_)
            </p>
          </div>

          <div>
            <label htmlFor="countries" className="block text-sm font-medium text-foreground mb-2">
              Allowed Countries
            </label>
            <input
              id="countries"
              type="text"
              value={countries}
              onChange={(e) => setCountries(e.target.value)}
              placeholder="US,CA,GB"
              required
              className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Comma-separated country codes (e.g., US, CA, GB, AU)
            </p>
          </div>

          <button
            type="submit"
            disabled={setupMutation.isPending}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {setupMutation.isPending ? 'Configuring...' : 'Save Configuration'}
          </button>
        </form>
      </div>
    </div>
  );
}
