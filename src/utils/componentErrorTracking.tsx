import React from 'react';
import { trackComponentError } from './errorTracking';

// Error handler for React components with JSX
export const withComponentErrorTracking = <P extends Record<string, unknown>>(
  Component: React.ComponentType<P>,
  componentName: string
) => {
  return (props: P) => {
    try {
      return <Component {...props} />;
    } catch (error) {
      trackComponentError(componentName, error as Error, props);
      throw error;
    }
  };
};
