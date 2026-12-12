/**
 * @file Registers optional browser performance measurements.
 * @module WebVitals
 */
/**
 * Loads the metrics library only when a callback is provided.
 * @param {function(Object): void} [onPerfEntry] - Receives each Web Vitals metric.
 */
const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
