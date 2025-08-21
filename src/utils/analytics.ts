// Analytics tracking utilities
export const initializeAnalytics = () => {
  const gaId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
  if (gaId && typeof window !== 'undefined') {
    // Initialize Google Analytics
    window.gtag = window.gtag || function(...args: unknown[]) {
      (window.gtag as { q?: unknown[] }).q = (window.gtag as { q?: unknown[] }).q || [];
      (window.gtag as { q: unknown[] }).q.push(args);
    };
    
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);
    
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }
};

// Track page views
export const trackPageView = (path: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', import.meta.env.VITE_GOOGLE_ANALYTICS_ID, {
      page_path: path,
      page_title: title
    });
  }
};

// Track events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value
    });
  }
};

// Track user interactions
export const trackPropertyView = (propertyId: string, propertyTitle: string) => {
  trackEvent('view_property', 'engagement', propertyTitle);
};

export const trackBookingStart = (propertyId: string, propertyTitle: string) => {
  trackEvent('begin_checkout', 'ecommerce', propertyTitle);
};

export const trackBookingComplete = (propertyId: string, amount: number) => {
  trackEvent('purchase', 'ecommerce', propertyId, amount);
};

export const trackSearch = (query: string, results: number) => {
  trackEvent('search', 'engagement', query, results);
};

// Performance tracking
export const trackPerformance = (name: string, duration: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'timing_complete', {
      name,
      value: duration
    });
  }
};
