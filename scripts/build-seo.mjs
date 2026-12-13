// يولّد بعد البناء: صفحات HTML لكل مسار مع ميتا صحيحة، sitemap.xml حقيقي،
// 404.html بحالة 404، وقواعد _redirects للمسارات الديناميكية.
// يُشغّل تلقائياً بعد `vite build` (وندوز: npm run build).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const dist = resolve(root, 'dist');
const SITE = 'https://lingoarab.com';
const today = new Date().toISOString().slice(0, 10);

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html غير موجود — شغّل vite build أولاً');
  process.exit(1);
}
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const blog = JSON.parse(readFileSync(resolve(root, 'src/content/blog.json'), 'utf8'));

const ROUTES = [
  { path: '/', title: 'لينجو عرب — تعلم الإنجليزية مجاناً للناطقين بالعربية', desc: '300 درس تفاعلي من A1 إلى C2، مفردات وقواعد واستماع ومحادثة، مع تتبع تقدم وشهادة إتمام. مجاني بالكامل.', priority: 1.0, freq: 'weekly' },
  { path: '/courses', title: 'الكورسات — منهج CEFR كامل من A1 إلى C2 | لينجو عرب', desc: 'منهج متكامل على 6 مستويات و300 درس تفاعلي: مفردات، قواعد، استماع، محادثة وتمارين.', priority: 0.9, freq: 'weekly' },
  { path: '/free-lessons', title: 'دروس إنجليزية مجانية — ابدأ بدون تسجيل | لينجو عرب', desc: 'دروس مجانية من كل المستويات مع أمثلة ونطق، بدون الحاجة لإنشاء حساب.', priority: 0.9, freq: 'weekly' },
  { path: '/placement-test', title: 'اختبار تحديد مستوى الإنجليزية مجاناً (21 سؤالاً) | لينجو عرب', desc: 'اعرف مستواك الحقيقي في الإنجليزية خلال 5–7 دقائق، واحصل على خطة دراسية من مستواك.', priority: 0.9, freq: 'monthly' },
  { path: '/blog', title: 'مدونة لينجو عرب — مقالات ونصائح لتعلم الإنجليزية', desc: 'مقالات عملية في القواعد والمفردات والنطق وطرق الدراسة، مكتوبة للناطقين بالعربية.', priority: 0.8, freq: 'weekly' },
  { path: '/ai-voice-chat', title: 'محادثة صوتية بالإنجليزية مع الذكاء الاصطناعي | لينجو عرب', desc: 'تدرّب على المحادثة الإنجليزية بصوتك في سيناريوهات واقعية: مطعم، مطار، فندق، تسوق.', priority: 0.8, freq: 'monthly' },
  { path: '/ai-tutor', title: 'المعلم الذكي — محادثة إنجليزية حية | لينجو عرب', desc: 'مكالمة صوتية تفاعلية مع معلم ذكاء اصطناعي لتصحيح النطق والقواعد أثناء الكلام.', priority: 0.7, freq: 'monthly' },
  { path: '/about', title: 'من نحن | لينجو عرب', desc: 'منصة عربية مجانية لتعلم اللغة الإنجليزية، مبنية على معايير CEFR ومحتوى مصمم للناطقين بالعربية.', priority: 0.6, freq: 'yearly' },
  { path: '/faq', title: 'الأسئلة الشائعة | لينجو عرب', desc: 'أجوبة عن التسجيل، المستويات، الشهادة، والاستخدام المجاني لمنصة لينجو عرب.', priority: 0.6, freq: 'monthly' },
  { path: '/contact', title: 'تواصل معنا | لينجو عرب', desc: 'راسل فريق لينجو عرب للدعم والاستفسارات — نرد خلال 24–48 ساعة.', priority: 0.4, freq: 'yearly' },
  { path: '/leaderboard', title: 'لوحة المتصدرين الأسبوعية | لينجو عرب', desc: 'ترتيب المتعلمين حسب نقاط الخبرة الأسبوعية والشهرية.', priority: 0.4, freq: 'daily' },
  { path: '/challenges', title: 'التحديات اليومية | لينجو عرب', desc: 'تحديات تعلم يومية وأسبوعية تكسبك نقاط خبرة إضافية.', priority: 0.3, freq: 'weekly' },
  { path: '/weekly-prize', title: 'صدارة الأسبوع | لينجو عرب', desc: 'أعلى المتعلمين نقاطاً كل أسبوع وشارة «الأكثر تعلماً».', priority: 0.3, freq: 'weekly' },
  { path: '/verify-certificate', title: 'التحقق من الشهادة | لينجو عرب', desc: 'تحقق من صحة أي شهادة صادرة من لينجو عرب برمز الشهادة.', priority: 0.3, freq: 'yearly' },
  { path: '/privacy-policy', title: 'سياسة الخصوصية | لينجو عرب', desc: 'كيف نجمع بياناتك ونحميها، وحقوقك في الوصول والحذف.', priority: 0.2, freq: 'yearly' },
  { path: '/terms', title: 'الشروط والأحكام | لينجو عرب', desc: 'شروط استخدام منصة لينجو عرب وحقوق والتزامات المستخدم.', priority: 0.2, freq: 'yearly' },
  { path: '/cookie-policy', title: 'سياسة ملفات الارتباط | لينجو عرب', desc: 'ملفات الارتباط التي نستخدمها وكيف تتحكم بها.', priority: 0.2, freq: 'yearly' },
];

// معاينات الدروس العامة
const previewIds = [
  'A1-u01-l01', 'A1-u02-l01', 'A1-u03-l01', 'A1-u04-l01', 'A1-u05-l01',
  'A2-u01-l01', 'A2-u02-l01', 'A2-u03-l01',
  'B1-u01-l01', 'B1-u02-l01',
];
for (const id of previewIds) {
  ROUTES.push({
    path: `/preview/lesson/${id}`,
    title: `درس تجريبي مجاني — ${id.replace('u', 'الوحدة ').replace('-l', ' · الدرس ')} | لينجو عرب`,
    desc: 'معاينة مجانية لدرس تفاعلي: مفردات مع النطق والترجمة وأمثلة جملية.',
    priority: 0.7,
    freq: 'monthly',
  });
}

// مسارات تطبيقية: تُبنى كملفات، بلا فهرسة
const PRIVATE_ROUTES = [
  '/auth', '/verify-email', '/reset-password', '/onboarding', '/learn',
  '/settings', '/profile', '/notifications', '/certificate',
  '/placement-test/start', '/placement-test/result', '/admin', '/weak-points',
];

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const withMeta = (baseHtml, { title, desc, url, image, type = 'website', extraHead = '', body = '' }) => {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*"/, `<meta name="title" content="${esc(title)}"`);
  html = html.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(desc)}"`);
  html = html.replace(/<meta property="og:type" content="[^"]*"/, `<meta property="og:type" content="${type}"`);
  html = html.replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
  html = html.replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(title)}"`);
  html = html.replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(desc)}"`);
  html = html.replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${image}"`);
  html = html.replace(/<meta name="twitter:url" content="[^"]*"/, `<meta name="twitter:url" content="${url}"`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${esc(title)}"`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${esc(desc)}"`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${image}"`);
  html = html.replace(
    /<!-- canonical injected per-route via React Helmet -->/,
    `<link rel="canonical" href="${url}" />`,
  );
  if (!html.includes('rel="canonical"')) {
    html = html.replace('</head>', `<link rel="canonical" href="${url}" />\n</head>`);
  }
  html = html.replace('</head>', `${extraHead}\n</head>`);
  // محتوى ثابت يفهمه أي زاحف لا ينفّذ JS
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript>${body}</noscript>`);
  return html;
};

// نكتب <path>.html وليس <path>/index.html: Cloudflare Pages يخدم
// /courses كـ 200 مباشرةً بدون تحويل 308 إلى /courses/ (الذي يكسر canonical).
const writePage = (path, html) => {
  if (path === '/') {
    writeFileSync(join(dist, 'index.html'), html);
    return;
  }
  const clean = path.replace(/^\//, '');
  const file = join(dist, `${clean}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

// 1) الصفحات الثابتة
const urls = [];
for (const r of ROUTES) {
  const url = `${SITE}${r.path === '/' ? '/' : r.path}`;
  const body = `<h1>${esc(r.title)}</h1><p>${esc(r.desc)}</p><p><a href="${url}">${esc(r.title)}</a></p>`;
  writePage(r.path, withMeta(template, { title: r.title, desc: r.desc, url, image: `${SITE}/og-image.png`, body }));
  urls.push({ loc: url, lastmod: today, freq: r.freq, priority: r.priority });
}

// 1.5) المسارات الخاصة — تحمل noindex ولا تدخل sitemap
for (const path of PRIVATE_ROUTES) {
  const html = withMeta(template, {
    title: 'Lingo Arab — حسابك',
    desc: 'صفحة داخلية في منصة لينجو عرب.',
    url: `${SITE}${path}`,
    image: `${SITE}/og-image.png`,
    body: '<p>هذه الصفحة تتطلب تشغيل JavaScript.</p>',
  }).replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, nofollow" />');
  writePage(path, html);
}

// 2) المدونة: كل مقال بصفحة HTML كاملة الميتا
for (const post of blog.articles) {
  const url = `${SITE}/blog/${post.slug}`;
  const img = post.featured_image?.startsWith('http') ? post.featured_image : `${SITE}${post.featured_image || '/og-image.png'}`;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title_ar,
    description: post.excerpt_ar,
    image: [img],
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.published_at || post.created_at,
    inLanguage: 'ar',
    author: { '@type': 'Organization', name: post.author_name || 'Lingo Arab' },
    publisher: { '@type': 'Organization', name: 'Lingo Arab', logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: post.category?.name_ar || 'تعلم الإنجليزية',
  };
  const extraHead = [
    `<link rel="alternate" hreflang="ar" href="${url}" />`,
    `<meta property="article:published_time" content="${post.published_at || post.created_at}" />`,
    `<meta property="article:modified_time" content="${post.updated_at || post.published_at || post.created_at}" />`,
    `<script type="application/ld+json">${JSON.stringify(articleLd)}</script>`,
  ].join('\n');
  // نص المقال داخل noscript للزحارف التي لا تنفّذ JS
  const paragraphs = String(post.content_ar)
    .split('\n')
    .filter((l) => l.trim())
    .slice(0, 60)
    .map((l) => (l.startsWith('#') ? `<h2>${esc(l.replace(/^#+\s*/, ''))}</h2>` : `<p>${esc(l)}</p>`))
    .join('');
  const body = `<article><h1>${esc(post.title_ar)}</h1><p>${esc(post.excerpt_ar)}</p>${paragraphs}</article>`;
  writePage(`/blog/${post.slug}`, withMeta(template, {
    title: `${post.title_ar} | لينجو عرب`,
    desc: post.excerpt_ar.slice(0, 155),
    url,
    image: img,
    type: 'article',
    extraHead,
    body,
  }));
  urls.push({ loc: url, lastmod: (post.updated_at || post.published_at || today).slice(0, 10), freq: 'monthly', priority: 0.7 });
}

// 3) sitemap
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

// 3.5) RSS للمدونة
const rssItems = blog.articles
  .slice(0, 30)
  .map(
    (post) => `    <item>
      <title>${esc(post.title_ar)}</title>
      <link>${SITE}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.published_at || post.created_at).toUTCString()}</pubDate>
      <description>${esc(post.excerpt_ar.slice(0, 300))}</description>
    </item>`,
  )
  .join('\n');
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>مدونة لينجو عرب</title>
    <link>${SITE}/blog</link>
    <description>مقالات ونصائح لتعلم اللغة الإنجليزية للناطقين بالعربية</description>
    <language>ar</language>
    <atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;
mkdirSync(join(dist, 'blog'), { recursive: true });
writeFileSync(join(dist, 'blog/rss.xml'), rss);

// 3.7) هيكل SPA للمسارات الديناميكية (لا يستخدم /index.html لأن Pages يعيد توجيهه إلى /)
const shell = withMeta(template, {
  title: 'لينجو عرب — تعلم الإنجليزية مجاناً',
  desc: 'دروس تفاعلية لتعلم الإنجليزية من A1 إلى C2.',
  url: `${SITE}/app`,
  image: `${SITE}/og-image.png`,
  body: '<p>هذه الصفحة تتطلب تشغيل JavaScript.</p>',
}).replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, follow" />');
writeFileSync(join(dist, 'shell.html'), shell);

// 4) 404 حقيقية (حالة 404 من Cloudflare Pages)
const notFound = withMeta(template, {
  title: 'الصفحة غير موجودة (404) | لينجو عرب',
  desc: 'الرابط الذي تحاول الوصول إليه غير موجود. جرّب الرئيسية أو صفحة الكورسات.',
  url: `${SITE}/404`,
  image: `${SITE}/og-image.png`,
  body: '<h1>الصفحة غير موجودة</h1><p>جرّب <a href="https://lingoarab.com/">الرئيسية</a> أو <a href="https://lingoarab.com/courses">الكورسات</a>.</p>',
}).replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, follow" />');
writeFileSync(join(dist, '404.html'), notFound);

// 5) قواعد إعادة التوجيه: المسارات الديناميكية فقط، وما عداها 404 حقيقية
const redirectLines = [
  '/signup /auth 301',
  '/pricing / 301',
  '/en / 301',
  '/voice-chat /ai-voice-chat 301',
  '/english-voice-ai /ai-voice-chat 301',
  ...(blog.redirects || []).map(([from, to]) => `/blog/${from} /blog/${to} 301`),
  '/app/* /shell.html 200',
  '/lesson/* /shell.html 200',
  '/preview/lesson/* /shell.html 200',
  '/courses/* /shell.html 200',
];
writeFileSync(join(dist, '_redirects'), redirectLines.join('\n') + '\n');

console.log(`SEO build: ${urls.length} URLs, ${blog.articles.length} blog pages, sitemap + 404 + redirects ✓`);
