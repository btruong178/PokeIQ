/**
 * @file Selects picker controls for small screens and touch-first devices.
 */
import { useState, useEffect } from 'react';

/** Keep phone controls in landscape, including when browser chrome reduces height. */
export const MOBILE_QUERY = '(max-width: 768px), (pointer: coarse), (max-width: 960px) and (max-height: 500px)';

/**
 * Updates quiz controls as viewport size or primary input changes.
 * @returns {boolean} Whether to use the zone picker instead of dragging.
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
