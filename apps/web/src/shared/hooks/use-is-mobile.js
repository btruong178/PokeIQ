/**
 * @file Tracks whether the window is at or below the mobile breakpoint.
 */
import { useState, useEffect } from 'react';

/** Media query matching the layout's mobile breakpoint. */
const MOBILE_QUERY = '(max-width: 768px)';

/**
 * Tracks whether the viewport is 768px wide or narrower using a media-query listener.
 * @returns {boolean} Whether the viewport is within the mobile breakpoint.
 */
function useIsMobile() {
    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia(MOBILE_QUERY).matches
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(MOBILE_QUERY);
        const handler = (e) => setIsMobile(e.matches);
        mediaQuery.addEventListener('change', handler);
        setIsMobile(mediaQuery.matches);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    return isMobile;
}

export default useIsMobile;
