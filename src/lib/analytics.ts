/**
 * أحداث المنتج (GA4). لا تعتمد على المكتبة: gtag يُحمَّل في index.html،
 * وإذا حُجب (مانع إعلانات) تصبح الدالة no-op بلا أخطاء.
 */
type Params = Record<string, string | number | boolean | undefined>;

export const trackEvent = (name: string, params: Params = {}): void => {
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', name, params);
  } catch {
    /* ignore */
  }
};

export default trackEvent;
