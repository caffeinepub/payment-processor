import { useNavigate } from '@tanstack/react-router';
import { Shield, CreditCard } from 'lucide-react';
import LoginButton from './LoginButton';

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const getAppIdentifier = () => {
    try {
      return encodeURIComponent(window.location.hostname || 'payment-processor');
    } catch {
      return 'payment-processor';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-3 group"
          >
            <div className="bg-primary/10 p-2.5 rounded-xl group-hover:bg-primary/20 transition-colors">
              <CreditCard className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col items-start">
              <h1 className="text-xl font-bold text-foreground">SecurePay</h1>
              <p className="text-xs text-muted-foreground">Trusted Payment Processing</p>
            </div>
          </button>
          <LoginButton />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-border/40 bg-background/80 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" />
              <span>© {currentYear} SecurePay. All transactions are encrypted and secure.</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with ❤️ using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${getAppIdentifier()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
