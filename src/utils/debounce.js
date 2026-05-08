/**
 * Returns a debounced version of `fn` that delays invoking until after
 * `delay` ms have elapsed since the last invocation.
 * @param {Function} fn
 * @param {number} delay – milliseconds
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timer = null;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  }
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}
