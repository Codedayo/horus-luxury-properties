import * as Sentry from '@sentry/react';

// Initialize Sentry
export const initializeErrorTracking = () => {
  const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
  
  if (sentryDsn) {
    Sentry.init({
      dsn: sentryDsn,
      environment: import.meta.env.MODE,
      integrations: [
        new Sentry.BrowserTracing({
          tracePropagationTargets: ['localhost', 'your-domain.com'],
        }),
        new Sentry.Replay(),
      ],
      tracesSampleRate: 1.0,
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
    });
  }
};

// Error boundary component
export const SentryErrorBoundary = Sentry.ErrorBoundary;

// Capture errors
export const captureError = (error: Error, context?: Record<string, unknown>) => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.captureException(error, {
      extra: context,
    });
  }
  console.error('Error captured:', error, context);
};

// Capture messages
export const captureMessage = (message: string, level: Sentry.SeverityLevel = 'info') => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.captureMessage(message, level);
  }
  console.log(`[${level.toUpperCase()}] ${message}`);
};

// Set user context
export const setUserContext = (user: { id: string; email?: string; name?: string }) => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    });
  }
};

// Clear user context
export const clearUserContext = () => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.setUser(null);
  }
};

// Add breadcrumb
export const addBreadcrumb = (
  message: string,
  category: string,
  data?: Record<string, unknown>
) => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.addBreadcrumb({
      message,
      category,
      data,
      level: 'info',
    });
  }
};

// Performance monitoring
export const startTransaction = (name: string, operation: string) => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    return Sentry.startTransaction({
      name,
      op: operation,
    });
  }
  return null;
};

// API error tracking
export const trackApiError = (
  endpoint: string,
  method: string,
  status: number,
  error: Error
) => {
  captureError(error, {
    endpoint,
    method,
    status,
    type: 'api_error',
  });
};

// Component error tracking
export const trackComponentError = (
  componentName: string,
  error: Error,
  props?: Record<string, unknown>
) => {
  captureError(error, {
    component: componentName,
    props,
    type: 'component_error',
  });
};

// User action tracking
export const trackUserAction = (
  action: string,
  details?: Record<string, unknown>
) => {
  addBreadcrumb(`User action: ${action}`, 'user_action', details);
};

// Navigation tracking
export const trackNavigation = (from: string, to: string) => {
  addBreadcrumb(`Navigation: ${from} → ${to}`, 'navigation');
};

// Form error tracking
export const trackFormError = (
  formName: string,
  field: string,
  error: string
) => {
  captureMessage(`Form error in ${formName}.${field}: ${error}`, 'warning');
};

// Payment error tracking
export const trackPaymentError = (
  paymentMethod: string,
  error: Error,
  amount?: number
) => {
  captureError(error, {
    paymentMethod,
    amount,
    type: 'payment_error',
  });
};

// Booking error tracking
export const trackBookingError = (
  bookingId: string,
  error: Error,
  step: string
) => {
  captureError(error, {
    bookingId,
    step,
    type: 'booking_error',
  });
};

// Performance tracking
export const trackPerformance = (
  name: string,
  duration: number,
  metadata?: Record<string, unknown>
) => {
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.metrics.distribution(name, duration, {
      unit: 'millisecond',
      tags: metadata,
    });
  }
};

// Custom error classes
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public endpoint: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export class ValidationError extends Error {
  constructor(
    message: string,
    public field: string,
    public value: unknown
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class PaymentError extends Error {
  constructor(
    message: string,
    public paymentMethod: string,
    public amount?: number
  ) {
    super(message);
    this.name = 'PaymentError';
  }
}

// Error handler for async operations
export const withErrorTracking = <T extends unknown[], R>(
  fn: (...args: T) => Promise<R>,
  context?: Record<string, unknown>
) => {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      captureError(error as Error, context);
      throw error;
    }
  };
};

// Error handler for React components (moved to separate .tsx file)
// This function requires JSX syntax and should be in a .tsx file
// For now, we'll provide a simpler version that doesn't use JSX
export const withComponentErrorTracking = <P extends Record<string, unknown>>(
  componentName: string
) => {
  return (error: Error, props?: P) => {
    trackComponentError(componentName, error, props);
    return error;
  };
};
