import { useNavigate } from '@tanstack/react-router';
import { XCircle, ArrowLeft } from 'lucide-react';

export default function PaymentFailure() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto text-center py-16">
      <div className="bg-card border border-border rounded-2xl shadow-xl p-12">
        <div className="bg-destructive/10 p-6 rounded-full w-28 h-28 mx-auto mb-8 flex items-center justify-center">
          <XCircle className="h-16 w-16 text-destructive" />
        </div>
        
        <h1 className="text-4xl font-bold text-foreground mb-4">Payment Failed</h1>
        <p className="text-muted-foreground text-lg mb-8">
          We were unable to process your payment. Please try again or contact support if the issue persists.
        </p>

        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-8">
          <p className="text-sm font-medium text-destructive mb-2">Common reasons for payment failure:</p>
          <ul className="text-sm text-destructive/80 space-y-1 text-left max-w-md mx-auto">
            <li>• Insufficient funds</li>
            <li>• Incorrect card details</li>
            <li>• Card expired or blocked</li>
            <li>• Payment cancelled by user</li>
          </ul>
        </div>

        <button
          onClick={() => navigate({ to: '/' })}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-8 rounded-lg transition-colors shadow-sm"
        >
          <ArrowLeft className="h-5 w-5" />
          Try Again
        </button>
      </div>
    </div>
  );
}
