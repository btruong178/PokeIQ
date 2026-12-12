/**
 * @file Writes structured server diagnostics to standard output and standard error.
 * @module Logger
 */
/**
 * Logs an error with its origin, stack trace, and optional context.
 * @param {string} functionName - Name of the function where error occurred
 * @param {Error} error - The error object
 * @param {Object} [context={}] - Additional diagnostic fields.
 */
export const logError = (functionName, error, context = {}) => {
    const filePath = new Error().stack?.split('\n')[2]?.match(/\((.+?):\d+:\d+\)/)?.[1] || 'unknown';
    const timestamp = new Date().toISOString();

    const logMessage = [
        '\n' + '='.repeat(80),
        '❌ ERROR OCCURRED (Logger)',
        '─'.repeat(80),
        `Timestamp: ${timestamp}`,
        `Function: ${functionName}`,
        `File: ${filePath}`,
        `Message: ${error.message}`,
        Object.keys(context).length > 0 ? '─'.repeat(80) + '\nContext: ' + JSON.stringify(context, null, 2) : '',
        '─'.repeat(80),
        'Stack Trace:',
        error.stack,
        '='.repeat(80) + '\n'
    ].filter(Boolean).join('\n');

    console.error(logMessage);
};

/**
 * Logs a successful operation with optional result metadata.
 * @param {string} functionName - Origin of the logged operation.
 * @param {string} message - Description of the successful operation.
 * @param {Object} [data={}] - Additional diagnostic fields.
 */
export const logSuccess = (functionName, message, data = {}) => {
    const timestamp = new Date().toISOString();

    const logMessage = [
        '\n' + '='.repeat(80),
        '✅ SUCCESS (Logger)',
        '─'.repeat(80),
        `Timestamp: ${timestamp}`,
        `Function: ${functionName}`,
        `Message: ${message}`,
        Object.keys(data).length > 0 ? `Data: ${JSON.stringify(data, null, 2)}` : '',
        '='.repeat(80) + '\n'
    ].filter(Boolean).join('\n');

    console.log(logMessage);
};