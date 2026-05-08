/**
 * Set a value in localStorage with an expiry time.
 * @param {string} key
 * @param {*} value  – will be JSON-serialised
 * @param {number} ttlMs – time to live in milliseconds (default 15 min)
 */
export function setCacheItem(key, value, ttlMs = 15 * 60 * 1000) {
  try {
    const entry = { value, expiresAt: Date.now() + ttlMs };
    localStorage.setItem(key, JSON.stringify(entry));
  } catch {
    // Storage quota exceeded – silently skip
  }
}

/**
 * Get a value from localStorage if it hasn't expired.
 * Returns null when missing or stale.
 * @param {string} key
 * @returns {*|null}
 */
export function getCacheItem(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { value, expiresAt } = JSON.parse(raw);
    if (Date.now() > expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

/**
 * Remove a key from localStorage.
 * @param {string} key
 */
export function removeCacheItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}
