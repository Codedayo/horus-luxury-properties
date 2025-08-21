import { useState, useEffect, useCallback } from 'react';
import { Property } from '@/types/property';

interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

interface CacheOptions {
  ttl?: number; // Time to live in milliseconds
  maxSize?: number; // Maximum number of items in cache
}

class Cache {
  private cache = new Map<string, CacheItem<unknown>>();
  private maxSize: number;
  private defaultTTL: number;

  constructor(options: CacheOptions = {}) {
    this.maxSize = options.maxSize || 100;
    this.defaultTTL = options.ttl || 5 * 60 * 1000; // 5 minutes default
  }

  set<T>(key: string, data: T, ttl?: number): void {
    // Remove oldest items if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey) {
        this.cache.delete(oldestKey);
      }
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    // Check if item has expired
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  has(key: string): boolean {
    return this.cache.has(key) && this.get(key) !== null;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }

  // Clean up expired items
  cleanup(): void {
    const now = Date.now();
    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        this.cache.delete(key);
      }
    }
  }
}

// Global cache instance
const globalCache = new Cache();

export const useCache = <T>(
  key: string,
  fetcher: () => Promise<T>,
  options: CacheOptions = {}
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      setData(result);
      globalCache.set(key, result, options.ttl);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [key, fetcher, options.ttl]);

  const getCachedData = useCallback(() => {
    return globalCache.get<T>(key);
  }, [key]);

  const setCachedData = useCallback((newData: T) => {
    setData(newData);
    globalCache.set(key, newData, options.ttl);
  }, [key, options.ttl]);

  const invalidateCache = useCallback(() => {
    globalCache.delete(key);
    setData(null);
  }, [key]);

  useEffect(() => {
    // Check cache first
    const cachedData = getCachedData();
    if (cachedData !== null) {
      setData(cachedData);
      return;
    }

    // Fetch if not in cache
    fetchData();
  }, [key, getCachedData, fetchData]);

  // Cleanup expired items periodically
  useEffect(() => {
    const interval = setInterval(() => {
      globalCache.cleanup();
    }, 60000); // Clean up every minute

    return () => clearInterval(interval);
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    setData: setCachedData,
    invalidate: invalidateCache,
    isCached: globalCache.has(key)
  };
};

// Hook for simple cache operations
export const useCacheOperations = () => {
  const get = useCallback(<T>(key: string): T | null => {
    return globalCache.get<T>(key);
  }, []);

  const set = useCallback(<T>(key: string, data: T, ttl?: number): void => {
    globalCache.set(key, data, ttl);
  }, []);

  const has = useCallback((key: string): boolean => {
    return globalCache.has(key);
  }, []);

  const remove = useCallback((key: string): boolean => {
    return globalCache.delete(key);
  }, []);

  const clear = useCallback((): void => {
    globalCache.clear();
  }, []);

  const size = useCallback((): number => {
    return globalCache.size();
  }, []);

  return {
    get,
    set,
    has,
    remove,
    clear,
    size
  };
};

// Hook for property-specific caching
export const usePropertyCache = () => {
  const { get, set, has, remove } = useCacheOperations();

  const getProperty = useCallback((id: string) => {
    return get<Property>(`property:${id}`);
  }, [get]);

  const setProperty = useCallback((property: Property) => {
    set(`property:${property.id}`, property, 10 * 60 * 1000); // 10 minutes
  }, [set]);

  const getProperties = useCallback((filters: string) => {
    return get<Property[]>(`properties:${filters}`);
  }, [get]);

  const setProperties = useCallback((properties: Property[], filters: string) => {
    set(`properties:${filters}`, properties, 5 * 60 * 1000); // 5 minutes
  }, [set]);

  const invalidateProperty = useCallback((id: string) => {
    remove(`property:${id}`);
  }, [remove]);

  const invalidateProperties = useCallback((filters?: string) => {
    if (filters) {
      remove(`properties:${filters}`);
    } else {
      // Remove all property lists
      // This is a simplified approach - in a real app you'd want more sophisticated invalidation
      globalCache.clear();
    }
  }, [remove]);

  return {
    getProperty,
    setProperty,
    getProperties,
    setProperties,
    invalidateProperty,
    invalidateProperties,
    hasProperty: (id: string) => has(`property:${id}`),
    hasProperties: (filters: string) => has(`properties:${filters}`)
  };
};
