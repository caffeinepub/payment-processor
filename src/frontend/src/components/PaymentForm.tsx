import { useState } from 'react';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { useCreateCheckoutSession } from '../hooks/useCreateCheckoutSession';
import type { ShoppingItem } from '../backend';

export default function PaymentForm() {
  const [amount, setAmount] = useState('100.00');
  const [description, setDescription] = useState('Payment');
  const createCheckoutSession = useCreateCheckoutSession();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const amountInCents = Math.round(parseFloat(amount) * 100);
    if (isNaN(amountInCents) || amountInCents <= 0) {
      return;
    }

    const items: ShoppingItem[] = [
      {
        productName: 'Payment',
        productDescription: description || 'Payment',
        priceInCents: BigInt(amountInCents),
        quantity: BigInt(1),
        currency: 'usd',
      },
    ];

    try {
      const session = await createCheckoutSession.mutateAsync(items);
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      window.location.href = session.url;
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  return (
    <div className="bg-card border border-border rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/10 p-3 rounded-xl">
          <CreditCard className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Payment Details</h2>
          <p className="text-sm text-muted-foreground">Enter your payment information</p>
        </div>
      </div>

      {createCheckoutSession.isError && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-destructive">Payment Error</p>
            <p className="text-sm text-destructive/80 mt-1">
              {createCheckoutSession.error instanceof Error
                ? createCheckoutSession.error.message
                : 'Failed to initiate payment'}
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-foreground mb-2">
            Amount (USD)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
              $
            </span>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100.00"
              required
              className="w-full pl-8 pr-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
            Description
          </label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this payment for?"
            required
            className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
          />
        </div>

        <div className="bg-accent/30 border border-accent/40 rounded-lg p-4 flex items-start gap-3">
          <Lock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Secure Payment</p>
            <p className="text-xs text-muted-foreground mt-1">
              Your payment information is encrypted and processed securely through Stripe
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={createCheckoutSession.isPending}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-6 rounded-lg transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {createCheckoutSession.isPending ? 'Processing...' : 'Proceed to Payment'}
        </button>
      </form>
    </div>
  );
}
