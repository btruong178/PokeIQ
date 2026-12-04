/**
 * @file Tracks whether the window is narrower than the mobile breakpoint.
 */
import { useState, useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;

/**
 * Tracks whether the viewport is narrower than 768px using a media-query listener.
 * @memberof module:Backend-Utils
 * @returns {boolean} Whether the viewport is below the mobile breakpoint.
 */
function useIsMobile() {
    const [isMobile, setIsMobile] = useState(
        () => window.innerWidth < MOBILE_BREAKPOINT
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
        const handler = (e) => setIsMobile(e.matches);
        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    return isMobile;
}

export default useIsMobile;
