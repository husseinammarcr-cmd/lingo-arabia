// Cloudflare Pages Function: يخدم هيكل التطبيق للمسارات الديناميكية بحالة 200
// بدون تحويل 308 (تحويل الصفحات الثابتة إلى pretty URLs يكسر الروابط العميقة).
const DYNAMIC = [
  /^\/app(\/|$)/,
  /^\/lesson\/[^/]+\/?$/,
  /^\/preview\/lesson\/[^/]+\/?$/,
  /^\/courses\/[^/]+/, // ليست /courses نفسها (لها صفحة ثابتة بميتا خاصة)
];

export const onRequest = async (context) => {
  const url = new URL(context.request.url);

  if (DYNAMIC.some((re) => re.test(url.pathname))) {
    const assetUrl = new URL('/shell', url.origin); // لا /shell.html: Pages يعيد توجيه 308
    const asset = await context.env.ASSETS.fetch(new Request(assetUrl, context.request));
    const headers = new Headers(asset.headers);
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('cache-control', 'public, max-age=0, must-revalidate');
    headers.set('x-robots-tag', 'noindex, follow');
    return new Response(asset.body, { status: 200, headers });
  }

  return context.next();
};
