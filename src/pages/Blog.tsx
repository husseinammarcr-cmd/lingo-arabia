import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Eye, ArrowLeft, BookOpen, Tag, Loader2, Filter, Search, Clock, Sparkles } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '@/components/DashboardLayout';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { blogPosts as staticArticles, blogCategories as staticCategories, readingMinutes } from '@/lib/blogSource';

const SITE_URL = 'https://lingoarab.com';

// Static Organization Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Lingo Arab",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}/logo.png`,
    "width": 512,
    "height": 512
  },
  "description": "منصة تعليمية عربية لتعلم اللغة الإنجليزية",
  "sameAs": [
    "https://www.tiktok.com/@lingo.arab"
  ]
};

// WebPage Schema for Blog listing
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "مدونة Lingo Arab - مقالات تعلم الإنجليزية",
  "description": "اكتشف مقالات ونصائح مفيدة لتحسين مهاراتك في اللغة الإنجليزية للناطقين بالعربية",
  "url": `${SITE_URL}/blog`,
  "inLanguage": "ar",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Lingo Arab",
    "url": SITE_URL
  },
  "about": {
    "@type": "Thing",
    "name": "تعلم اللغة الإنجليزية"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Lingo Arab",
    "url": SITE_URL
  }
};

// Breadcrumb Schema for Blog listing
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "الرئيسية",
      "item": SITE_URL
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "المدونة",
      "item": `${SITE_URL}/blog`
    }
  ]
};

const POSTS_PER_PAGE = 6;

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' as const },
  }),
};

const Blog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get('category') || undefined;
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const articles = staticArticles
    .filter(a => (categorySlug ? a.category?.slug === categorySlug : true))
    .filter(a => (normalizedQuery
      ? `${a.title_ar} ${a.excerpt_ar} ${a.title_en}`.toLowerCase().includes(normalizedQuery)
      : true));
  const categories = staticCategories;
  const articlesLoading = false;
  const categoriesLoading = false;

  const totalPages = Math.ceil((articles?.length || 0) / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = articles?.slice(startIndex, startIndex + POSTS_PER_PAGE) || [];

  // Generate ItemList schema for articles
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "مقالات LingoArab",
    "description": "مقالات ونصائح لتعلم اللغة الإنجليزية للناطقين بالعربية",
    "numberOfItems": articles?.length || 0,
    "itemListElement": currentPosts.map((article, index) => ({
      "@type": "ListItem",
      "position": startIndex + index + 1,
      "item": {
        "@type": "Article",
        "headline": article.title_ar,
        "description": article.excerpt_ar,
        "url": `${SITE_URL}/blog/${article.slug}`,
        "image": article.featured_image || `${SITE_URL}/og-image.png`,
        "datePublished": article.published_at || article.created_at,
        "author": {
          "@type": "Person",
          "name": article.author_name
        },
        "publisher": {
          "@type": "Organization",
          "name": "LingoArab",
          "logo": {
            "@type": "ImageObject",
            "url": `${SITE_URL}/logo.png`
          }
        }
      }
    }))
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleCategoryFilter = (slug?: string) => {
    if (slug) {
      setSearchParams({ category: slug });
    } else {
      setSearchParams({});
    }
    setCurrentPage(1);
  };

  const activeCategory = categories?.find(c => c.slug === categorySlug);

  return (
    <DashboardLayout titlePrimary="The" titleAccent="Journal." showGreeting={false} showBack={false} testId="blog-page">
      <Helmet>
        <title>المدونة - Lingo Arab | مقالات تعلم الإنجليزية</title>
        <meta name="description" content="اكتشف مقالات ونصائح مفيدة لتحسين مهاراتك في اللغة الإنجليزية. نشارك معك أفضل الاستراتيجيات والموارد لرحلة تعلم ناجحة." />
        <link rel="canonical" href={`${SITE_URL}/blog`} />
        
        {/* OpenGraph */}
        <meta property="og:title" content="المدونة - Lingo Arab" />
        <meta property="og:description" content="اكتشف مقالات ونصائح مفيدة لتحسين مهاراتك في اللغة الإنجليزية" />
        <meta property="og:url" content={`${SITE_URL}/blog`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
        <meta property="og:site_name" content="Lingo Arab" />
        <meta property="og:locale" content="ar_SA" />
        
        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="المدونة - Lingo Arab" />
        <meta name="twitter:description" content="اكتشف مقالات ونصائح مفيدة لتحسين مهاراتك في اللغة الإنجليزية" />
        <meta name="twitter:image" content={`${SITE_URL}/og-image.png`} />
        
        {/* JSON-LD Schemas */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      </Helmet>
      
      <div dir="rtl">
        <main className="py-4 sm:py-8">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-right mb-10 border-b border-border pb-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-5 h-5" />
              <span className="font-medium">مصادر تعليمية</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              المدونة
            </h1>
            <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
              اكتشف مقالات ونصائح مفيدة لتحسين مهاراتك في اللغة الإنجليزية. نشارك معك
              أفضل الاستراتيجيات والموارد لرحلة تعلم ناجحة.
            </p>

            <div className="relative mt-6 max-w-xl">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setCurrentPage(1); }}
                placeholder="ابحث في المقالات… (قواعد، مفردات، نصائح)"
                aria-label="ابحث في مقالات المدونة"
                className="w-full rounded-2xl border border-border bg-card pr-12 pl-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </motion.section>

          {/* Categories Filter */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">التصنيفات:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={!categorySlug ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleCategoryFilter()}
                className="rounded-md"
              >
                الكل
              </Button>
              {categoriesLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                categories?.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={categorySlug === cat.slug ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleCategoryFilter(cat.slug)}
                    className="rounded-md gap-2"
                    
                  >
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {cat.name_ar}
                  </Button>
                ))
              )}
            </div>
          </motion.section>

          {/* Active Category Info */}
          {activeCategory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 bg-muted/50 rounded-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5"  />
                <span>عرض المقالات في تصنيف: <strong>{activeCategory.name_ar}</strong></span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleCategoryFilter()}>
                إلغاء الفلتر
              </Button>
            </motion.div>
          )}

          {/* المقال المميّز */}
          {!categorySlug && !normalizedQuery && currentPage === 1 && staticArticles[0] && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-10"
            >
              <Link to={`/blog/${staticArticles[0].slug}`} className="block group">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-border bg-card hover:border-primary/40 transition-colors">
                  <div className="relative h-56 md:h-full min-h-[220px] bg-muted">
                    {staticArticles[0].featured_image ? (
                      <img
                        src={staticArticles[0].featured_image}
                        alt={staticArticles[0].title_ar}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="eager"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-muted-foreground/30" />
                      </div>
                    )}
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                      <Sparkles className="w-3.5 h-3.5" /> الأحدث
                    </span>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-center text-right">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      {staticArticles[0].category && (
                        <Badge variant="secondary" className="text-xs">{staticArticles[0].category.name_ar}</Badge>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {readingMinutes(staticArticles[0])} دقائق قراءة
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {staticArticles[0].title_ar}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3">
                      {staticArticles[0].excerpt_ar}
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">
                      اقرأ المقال <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.section>
          )}

          {/* Blog Grid */}
          <section className="mb-12">
            {articlesLoading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            ) : currentPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {currentPosts.map((article, index) => (
                  <motion.div
                    key={article.id}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUpVariants}
                  >
                    <Link to={`/blog/${article.slug}`}>
                      <Card className="overflow-hidden h-full border-border bg-card hover:border-primary/40 transition-colors duration-300 group rounded-md">
                        {/* Featured Image */}
                        <div className="relative h-48 overflow-hidden bg-muted">
                          {article.featured_image ? (
                            <img
                              src={article.featured_image}
                              alt={article.title_ar}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen className="w-16 h-16 text-muted-foreground/30" />
                            </div>
                          )}
                          {article.category && (
                            <div className="absolute top-3 right-3">
                              <Badge
                                className="text-xs bg-primary text-primary-foreground"
                              >
                                {article.category.name_ar}
                              </Badge>
                            </div>
                          )}
                        </div>

                        <CardContent className="p-5">
                          {/* Meta Info */}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(article.published_at || article.created_at)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{readingMinutes(article)} د</span>
                            </div>
                          </div>

                          {/* Title */}
                          <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                            {article.title_ar}
                          </h2>

                          {/* Excerpt */}
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                            {article.excerpt_ar}
                          </p>

                          {/* Read More Button */}
                          <Button
                            variant="ghost"
                            className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn"
                          >
                            <span>اقرأ المزيد</span>
                            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover/btn:-translate-x-1" />
                          </Button>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  لا توجد مقالات
                </h3>
                <p className="text-muted-foreground">
                  {categorySlug ? 'لا توجد مقالات في هذا التصنيف' : 'سنضيف محتوى جديد قريباً، ترقبوا!'}
                </p>
              </div>
            )}
          </section>

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Pagination>
                <PaginationContent className="flex-row-reverse">
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        onClick={() => setCurrentPage(page)}
                        isActive={currentPage === page}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-8 mt-12">
          <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
            <p>LingoArab © {new Date().getFullYear()} - جميع الحقوق محفوظة</p>
          </div>
        </footer>
      </div>
    </DashboardLayout>
  );
};

export default Blog;
