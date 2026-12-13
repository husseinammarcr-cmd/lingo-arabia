// يبني src/content/blog.json من ملفات المحتوى الحالية (TS) بضمان:
// - شرائح URL نظيفة (إزالة الشرطات الزائدة، تقصير الروابط الطويلة)
// - استبعاد المقالات خارج التخصص (تعليم العربية)
// - حساب زمن القراءة
import { build } from 'esbuild';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const out = resolve(root, '.cache-blog.mjs');

await build({
  entryPoints: [resolve(root, 'src/lib/staticBlogData.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: out,
  logLevel: 'error',
});

const mod = await import(out + '?t=' + Date.now());
const articles = mod.allStaticArticles ?? [];
const categories = mod.staticCategories ?? [];

const SLUG_MAP = {
  'learning-tips-2-how-to-build-a-daily-english-learning-habit-in-30-': 'daily-english-habit',
  'vocabulary-7-500-essential-english-words-every-beginner-should-': '500-essential-english-words',
  'vocabulary-8-english-travel-vocabulary-everything-you-need-at-t': 'english-travel-vocabulary',
  'vocabulary-9-learn-english-business-and-workplace-terminology': 'business-workplace-english',
};

// مقالات مستبعدة: خارج تخصص المنصة (تعليم العربية لا الإنجليزية)
const EXCLUDE = new Set(['learn-arabic-quickly']);

const cleanSlug = (slug) => {
  if (SLUG_MAP[slug]) return SLUG_MAP[slug];
  return slug.replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-').toLowerCase();
};

const readingMinutes = (text) => {
  const words = String(text || '').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
};

const seen = new Set();
const cleaned = articles
  .filter((a) => !EXCLUDE.has(a.slug))
  .map((a) => {
    let slug = cleanSlug(a.slug);
    if (seen.has(slug)) slug = `${slug}-2`;
    seen.add(slug);
    return {
      ...a,
      // الواجهة عربية فقط: content_en/excerpt_en يشكّلان ~41% من حجم
      // الملف ويُحمّلان مع كل صفحة مدونة (كان 269KB gzip) — يُحذفان.
      content_en: '',
      excerpt_en: '',
      slug,
      reading_minutes: readingMinutes(a.content_ar),
      category: a.category ? { ...a.category, slug: cleanSlug(a.category.slug) } : null,
    };
  })
  .sort((x, y) => new Date(y.published_at || y.created_at).getTime() - new Date(x.published_at || x.created_at).getTime());

const payload = {
  generated_at: new Date().toISOString(),
  categories: categories.map((c) => ({ ...c, slug: cleanSlug(c.slug) })),
  articles: cleaned,
  redirects: Object.entries(SLUG_MAP),
};

mkdirSync(resolve(root, 'src/content'), { recursive: true });
writeFileSync(resolve(root, 'src/content/blog.json'), JSON.stringify(payload, null, 2));
console.log(`blog.json: ${cleaned.length} articles, ${payload.categories.length} categories`);
console.log('redirects:', payload.redirects.map(([f, t]) => `${f} -> ${t}`).join(', '));
