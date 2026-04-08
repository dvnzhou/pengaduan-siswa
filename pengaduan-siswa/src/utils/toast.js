const TOAST_KEY = "app_toast";

export const showToast = (message, type = "info", duration = 2500) => {
  const detail = { message, type, duration, ts: Date.now() };
  try {
    sessionStorage.setItem(TOAST_KEY, JSON.stringify(detail));
  } catch {
    // Ignore storage errors (private mode, quota)
  }
  window.dispatchEvent(new CustomEvent("app-toast", { detail }));
};

export const consumeQueuedToast = () => {
  try {
    const raw = sessionStorage.getItem(TOAST_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(TOAST_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
};
