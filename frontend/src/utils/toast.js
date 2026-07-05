/**
 * Lightweight toast notification manager.
 * No external dependencies — uses a simple event emitter pattern.
 */

const listeners = new Set();
let idCounter = 0;

export const toast = {
  /**
   * @param {string} message
   * @param {'success'|'error'|'info'|'warning'} type
   * @param {number} duration  ms before auto-dismiss (0 = manual)
   */
  show(message, type = 'info', duration = 4000) {
    const id = ++idCounter;
    const entry = { id, message, type, duration };
    listeners.forEach((cb) => cb({ action: 'add', entry }));
    return id;
  },

  success(message, duration = 4000) { return this.show(message, 'success', duration); },
  error(message, duration = 5000)   { return this.show(message, 'error',   duration); },
  info(message, duration = 4000)    { return this.show(message, 'info',    duration); },
  warning(message, duration = 4500) { return this.show(message, 'warning', duration); },

  dismiss(id) {
    listeners.forEach((cb) => cb({ action: 'remove', id }));
  },

  /** Internal — subscribe to toast events */
  subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
};
