/**
 * مصدر بيانات المدونة الموحّد: src/content/blog.json
 * (يُبنى بـ `node scripts/build-blog-json.mjs` من ملفات المحتوى الأصلية)
 *
 * نفس الملف يُستخدم في الواجهة، وفي توليد صفحات ما قبل العرض (prerender)،
 * وفي sitemap — فتبقى العناوين والروابط متطابقة دائماً.
 */
import data from '../content/blog.json';

export interface BlogCategory {
  id: string;
  name_ar: string;
  name_en: string;
  slug: string;
  color: string;
}

export interface BlogPost {
  id: string;
  title_ar: string;
  title_en: string;
  slug: string;
  excerpt_ar: string;
  excerpt_en: string;
  content_ar: string;
  content_en: string;
  featured_image: string | null;
  author_name: string;
  category: BlogCategory | null;
  views_count: number;
  published_at: string;
  created_at: string;
  updated_at: string;
  reading_minutes?: number;
}

export const blogCategories = data.categories as BlogCategory[];
export const blogPosts = data.articles as BlogPost[];
export const blogRedirects = data.redirects as Array<[string, string]>;

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((a) => a.slug === slug);

export const getRelatedPosts = (post: BlogPost, limit = 3): BlogPost[] => {
  const sameCategory = blogPosts.filter(
    (p) => p.slug !== post.slug && p.category?.slug && p.category.slug === post.category?.slug,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = blogPosts.filter(
    (p) => p.slug !== post.slug && !sameCategory.some((s) => s.slug === p.slug),
  );
  return [...sameCategory, ...others].slice(0, limit);
};

export const readingMinutes = (post: BlogPost): number =>
  post.reading_minutes ?? Math.max(2, Math.round(post.content_ar.split(/\s+/).length / 180));
