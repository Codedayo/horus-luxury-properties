import React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { User, Sparkles } from 'lucide-react';

interface DemoLoginButtonProps {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showIcon?: boolean;
}

const DemoLoginButton: React.FC<DemoLoginButtonProps> = ({
  variant = 'default',
  size = 'default',
  className = '',
  showIcon = true
}) => {
  const { signInAsDemo, loading } = useAuth();
  const { toast } = useToast();

  const handleDemoLogin = async () => {
    try {
      await signInAsDemo();
      toast({
        title: "Demo Login Successful! 🎉",
        description: "Welcome to Horus Luxury Properties! You can now test all features.",
      });
    } catch (error) {
      toast({
        title: "Demo Login Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  };

  return (
    <Button
      onClick={handleDemoLogin}
      disabled={loading}
      variant={variant}
      size={size}
      className={`${className} ${showIcon ? 'gap-2' : ''}`}
    >
      {showIcon && <Sparkles className="w-4 h-4" />}
      {loading ? 'Signing in...' : 'Try Demo'}
    </Button>
  );
};

export default DemoLoginButton;
