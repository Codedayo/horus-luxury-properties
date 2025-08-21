import { useEffect, useRef, useCallback } from 'react';

interface PerformanceMetrics {
  timeToFirstByte: number;
  timeToFirstPaint: number;
  timeToFirstContentfulPaint: number;
  timeToLargestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
}

export const usePerformance = () => {
  const metricsRef = useRef<PerformanceMetrics>({
    timeToFirstByte: 0,
    timeToFirstPaint: 0,
    timeToFirstContentfulPaint: 0,
    timeToLargestContentfulPaint: 0,
    cumulativeLayoutShift: 0,
    firstInputDelay: 0,
  });

  const observerRef = useRef<PerformanceObserver | null>(null);

  const measureNavigationTiming = useCallback(() => {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        metricsRef.current.timeToFirstByte = navigation.responseStart - navigation.requestStart;
        metricsRef.current.timeToFirstPaint = navigation.loadEventEnd - navigation.loadEventStart;
      }
    }
  }, []);

  const measurePaintTiming = useCallback(() => {
    if ('PerformanceObserver' in window) {
      observerRef.current = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-paint') {
            metricsRef.current.timeToFirstPaint = entry.startTime;
          } else if (entry.name === 'first-contentful-paint') {
            metricsRef.current.timeToFirstContentfulPaint = entry.startTime;
          }
        }
      });

      try {
        observerRef.current.observe({ entryTypes: ['paint'] });
      } catch (e) {
        console.warn('PerformanceObserver not supported:', e);
      }
    }
  }, []);

  const measureLargestContentfulPaint = useCallback(() => {
    if ('PerformanceObserver' in window) {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          metricsRef.current.timeToLargestContentfulPaint = lastEntry.startTime;
        }
      });

      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.warn('LCP PerformanceObserver not supported:', e);
      }
    }
  }, []);

  const measureCumulativeLayoutShift = useCallback(() => {
    if ('PerformanceObserver' in window) {
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += (entry as PerformanceEntry & { value: number }).value;
          }
        }
        metricsRef.current.cumulativeLayoutShift = clsValue;
      });

      try {
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        console.warn('CLS PerformanceObserver not supported:', e);
      }
    }
  }, []);

  const measureFirstInputDelay = useCallback(() => {
    if ('PerformanceObserver' in window) {
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          metricsRef.current.firstInputDelay = entry.processingStart - entry.startTime;
        }
      });

      try {
        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        console.warn('FID PerformanceObserver not supported:', e);
      }
    }
  }, []);

  const getMetrics = useCallback(() => {
    return { ...metricsRef.current };
  }, []);

  const logMetrics = useCallback(() => {
    const metrics = getMetrics();
    console.group('🚀 Performance Metrics');
    console.log('Time to First Byte:', metrics.timeToFirstByte.toFixed(2), 'ms');
    console.log('Time to First Paint:', metrics.timeToFirstPaint.toFixed(2), 'ms');
    console.log('Time to First Contentful Paint:', metrics.timeToFirstContentfulPaint.toFixed(2), 'ms');
    console.log('Time to Largest Contentful Paint:', metrics.timeToLargestContentfulPaint.toFixed(2), 'ms');
    console.log('Cumulative Layout Shift:', metrics.cumulativeLayoutShift.toFixed(3));
    console.log('First Input Delay:', metrics.firstInputDelay.toFixed(2), 'ms');
    console.groupEnd();
  }, [getMetrics]);

  useEffect(() => {
    measureNavigationTiming();
    measurePaintTiming();
    measureLargestContentfulPaint();
    measureCumulativeLayoutShift();
    measureFirstInputDelay();

    // Log metrics after a delay to allow for measurements
    const timeoutId = setTimeout(logMetrics, 3000);

    return () => {
      clearTimeout(timeoutId);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [
    measureNavigationTiming,
    measurePaintTiming,
    measureLargestContentfulPaint,
    measureCumulativeLayoutShift,
    measureFirstInputDelay,
    logMetrics,
  ]);

  return {
    getMetrics,
    logMetrics,
  };
}; 