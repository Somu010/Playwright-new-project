/**
 * Utility helper functions for tests
 */

/**
 * Get current date in a specific format
 */
export function getCurrentDate(format = 'YYYY-MM-DD') {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  switch (format) {
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    case 'DD/MM/YYYY':
      return `${day}/${month}/${year}`;
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    default:
      return `${year}-${month}-${day}`;
  }
}

/**
 * Wait for a specific time (in milliseconds)
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate a random string
 */
export function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random email
 */
export function generateRandomEmail() {
  return `user_${generateRandomString(5)}@example.com`;
}

/**
 * Generate a random number within range
 */
export function generateRandomNumber(min = 0, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Log test information
 */
export function logInfo(message) {
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
}

/**
 * Log test warning
 */
export function logWarning(message) {
  console.warn(`[WARNING] ${new Date().toISOString()} - ${message}`);
}

/**
 * Log test error
 */
export function logError(message) {
  console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
}
