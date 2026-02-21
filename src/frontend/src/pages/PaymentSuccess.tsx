import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto text-center py-16">
      <div className="bg-card border border-border rounded-2xl shadow-xl p-12">
        <div className="bg-primary/10 p-6 rounded-full w-28 h-28 mx-auto mb-8 flex items-center justify-center">
          <CheckCircle2 className="h-16 w-16 text-primary" />
        </div>
        
        <h1 className="text-4xl font-bold text-foreground mb-4">Payment Successful!</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Your payment has been processed successfully. Thank you for your transaction.
        </p>

        <div className="bg-accent/20 border border-accent/30 rounded-lg p-6 mb-8">
          <p className="text-sm text-foreground">
            A confirmation email has been sent to your registered email address.
          </p>
        </div>

        <button
          onClick={() => navigate({ to: '/' })}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-8 rounded-lg transition-colors shadow-sm"
        >
          <ArrowLeft className="h-5 w-5" />
          Make Another Payment
        </button>
      </div>
    </div>
  );
}
