import React from 'react';

interface State {
  hasError: boolean;
  message?: string;
}

/**
 * حاجز أخطاء عام: أي خطأ في العرض يعرض رسالة قابلة للاستخدام بدل صفحة بيضاء،
 * ويسجّل الحدث في GA4 حتى نعرف أين يتعطل المستخدمون.
 */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.('event', 'exception', {
        description: error instanceof Error ? error.message : String(error),
        fatal: true,
        component_stack: String(info?.componentStack || '').slice(0, 500),
      });
    } catch {
      /* ignore */
    }
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div dir="rtl" className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">حدث خطأ غير متوقع</h1>
          <p className="text-muted-foreground text-sm">
            تعذّر عرض هذه الصفحة. جرّب إعادة التحميل، وإذا تكرر الخطأ راسلنا عبر صفحة التواصل.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-sm"
            >
              إعادة التحميل
            </button>
            <a href="/" className="px-5 py-2.5 rounded-full border border-border text-foreground font-bold text-sm">
              الرئيسية
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
