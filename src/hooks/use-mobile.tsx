import { useState, useEffect, useCallback, useMemo } from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean>(false)

  const checkIsMobile = useCallback(() => {
    return window.innerWidth < MOBILE_BREAKPOINT
  }, [])

  useEffect(() => {
    // Set initial value
    setIsMobile(checkIsMobile())

    // Create media query listener for better performance
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    // Use modern addEventListener if available, fallback to addListener
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
    } else {
      // Fallback for older browsers
      (mediaQuery as MediaQueryList & { addListener: (callback: (event: MediaQueryListEvent) => void) => void }).addListener(handleChange)
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange)
      } else {
        // Fallback for older browsers
        (mediaQuery as MediaQueryList & { removeListener: (callback: (event: MediaQueryListEvent) => void) => void }).removeListener(handleChange)
      }
    }
  }, [checkIsMobile])

  // Memoize the result to prevent unnecessary re-renders
  return useMemo(() => isMobile, [isMobile])
}
