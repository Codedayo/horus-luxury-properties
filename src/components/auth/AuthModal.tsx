// =============================================================================
// MODERN AUTHENTICATION MODAL
// =============================================================================

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { SignInForm } from './SignInForm';
import { SignUpForm } from './SignUpForm';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

// =============================================================================
// TYPES
// =============================================================================

type AuthMode = 'signin' | 'signup';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: AuthMode;
  onSuccess?: () => void;
}

// =============================================================================
// COMPONENT
// =============================================================================

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultMode = 'signin',
  onSuccess,
}) => {
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const { signInAsDemo } = useAuth();
  const { toast } = useToast();

  const handleSuccess = () => {
    toast({
      title: 'Success!',
      description: mode === 'signup' 
        ? 'Account created successfully! Welcome to Horus Luxury Properties.' 
        : 'Welcome back! You have been signed in successfully.',
    });
    onSuccess?.();
    onClose();
  };

  const handleDemoSignIn = async () => {
    try {
      const result = await signInAsDemo();
      if (result.success) {
        toast({
          title: 'Demo Mode',
          description: 'You are now signed in as a demo user. Explore the platform!',
        });
        onSuccess?.();
        onClose();
      } else {
        toast({
          title: 'Error',
          description: 'Failed to sign in as demo user. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'An unexpected error occurred.',
        variant: 'destructive',
      });
    }
  };

  const handleSwitchMode = () => {
    setMode(mode === 'signin' ? 'signup' : 'signin');
  };

  const handleClose = () => {
    setMode(defaultMode);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="relative">
          <DialogTitle className="text-center text-xl font-semibold">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-6 w-6 p-0"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </DialogHeader>

        <div className="space-y-4">
          {mode === 'signin' ? (
            <SignInForm
              onSuccess={handleSuccess}
              onSwitchToSignUp={handleSwitchMode}
              onForgotPassword={() => {
                toast({
                  title: 'Password Reset',
                  description: 'Password reset functionality will be available soon.',
                });
              }}
            />
          ) : (
            <SignUpForm
              onSuccess={handleSuccess}
              onSwitchToSignIn={handleSwitchMode}
            />
          )}

          {/* Demo Sign In Button */}
          <div className="text-center">
            <Button
              variant="outline"
              onClick={handleDemoSignIn}
              className="w-full"
            >
              🚀 Try Demo Account
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
              Experience the platform with a pre-configured demo account
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
