import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { Trophy, Award, Calendar, Star, Users, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const WeeklyPrize = () => {
  const navigate = useNavigate();
  const { data: weeklyLeaders, isLoading } = useLeaderboard('global', 'weekly', undefined, undefined, 10);

  // Filter out founder (rank 0) for display
  const topUsers = (weeklyLeaders || []).filter(u => !u.is_founder).slice(0, 3);

  const rules = [
    'يتم احتساب النقاط الأسبوعية (Weekly XP) فقط، وليس المجموع الكلي.',
    'تبدأ فترة الاحتساب يوم السبت وتنتهي يوم الجمعة.',
    'تُحدَّث صدارة الأسبوع كل يوم جمعة بناءً على أعلى نقاط أسبوعية.',
    'المتصدرون الثلاثة يحصلون على شارة «الأكثر تعلماً» في ملفهم الشخصي.',
    'يجب أن يكون الحساب شخصياً؛ الأنشطة الآلية أو المكررة تُستثنى من الصدارة.',
  ];

  const medalColors = [
    'from-yellow-400 to-amber-500',
    'from-gray-300 to-gray-400',
    'from-orange-400 to-orange-600',
  ];

  const medalLabels = ['🥇', '🥈', '🥉'];

  return (
    <>
      <Helmet>
        <title>صدارة الأسبوع – أعلى المتعلمين نقاطاً | Lingo Arab</title>
        <meta name="description" content="شاهد ترتيب أعلى المتعلمين نقاطاً كل أسبوع في Lingo Arab، وتعرّف على طريقة احتساب النقاط الأسبوعية." />
        <link rel="canonical" href="https://lingoarab.com/weekly-prize" />
        <link rel="alternate" hrefLang="ar" href="https://lingoarab.com/weekly-prize" />
        <link rel="alternate" hrefLang="x-default" href="https://lingoarab.com/weekly-prize" />
        <meta property="og:title" content="صدارة الأسبوع | Lingo Arab" />
        <meta property="og:description" content="ترتيب أعلى المتعلمين نقاطاً كل أسبوع في Lingo Arab." />
        <meta property="og:url" content="https://lingoarab.com/weekly-prize" />
        <meta property="og:site_name" content="Lingo Arab" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="صدارة الأسبوع | Lingo Arab" />
        <meta name="twitter:description" content="ترتيب أعلى المتعلمين نقاطاً كل أسبوع في Lingo Arab." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "name": "Lingo Arab",
              "url": "https://lingoarab.com",
              "logo": "https://lingoarab.com/logo.png"
            },
            {
              "@type": "WebPage",
              "name": "صدارة الأسبوع",
              "url": "https://lingoarab.com/weekly-prize",
              "description": "ترتيب أعلى المتعلمين نقاطاً كل أسبوع في Lingo Arab.",
              "inLanguage": "ar",
              "isPartOf": { "@type": "WebSite", "name": "Lingo Arab", "url": "https://lingoarab.com" }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://lingoarab.com/" },
                { "@type": "ListItem", "position": 2, "name": "صدارة الأسبوع", "item": "https://lingoarab.com/weekly-prize" }
              ]
            }
          ]
        })}</script>
      </Helmet>

      <div dir="rtl" className="min-h-screen bg-background">
        <Header showBack showAuthButton />

        <main className="container mx-auto px-4 py-8 max-w-3xl space-y-8">
          {/* Hero */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg mx-auto">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">
              🏆 صدارة الأسبوع
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              قائمة أعلى المتعلمين نقاطاً هذا الأسبوع — التعلّم المستمر هو الجائزة الحقيقية.
            </p>
          </div>

          {/* Badge Card */}
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
              <div className="flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div className="text-center sm:text-right space-y-2 flex-1">
                <h2 className="text-2xl font-bold text-foreground">شارة «الأكثر تعلماً»</h2>
                <p className="text-muted-foreground">تُمنح لأعلى ثلاث نقاط أسبوعية كل يوم جمعة، وتظهر في الملف الشخصي.</p>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">تُحدَّث كل يوم جمعة</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Weekly Top 3 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                المتصدرون هذا الأسبوع
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {isLoading ? (
                <div className="text-center py-8 text-muted-foreground">جارٍ التحميل...</div>
              ) : topUsers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">لا توجد بيانات بعد لهذا الأسبوع</div>
              ) : (
                topUsers.map((user, i) => (
                  <div
                    key={user.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border ${i === 0 ? 'border-yellow-400/50 bg-yellow-50/50 dark:bg-yellow-900/10' : 'border-border'}`}
                  >
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${medalColors[i]} flex items-center justify-center text-white font-bold text-lg shadow`}>
                      {medalLabels[i]}
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar_url || `/avatars/avatar-${(i % 10) + 1}.png`} />
                      <AvatarFallback>{(user.display_name || user.name || 'U').charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-foreground truncate">{user.display_name || user.name || 'متعلم'}</p>
                      {user.current_level && (
                        <Badge variant="secondary" className="text-xs">{user.current_level}</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 font-bold text-primary">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{user.weekly_xp || 0}</span>
                    </div>
                  </div>
                ))
              )}
              <Button variant="outline" className="w-full mt-2" onClick={() => navigate('/leaderboard')}>
                عرض قائمة المتصدرين الكاملة
              </Button>
            </CardContent>
          </Card>

          {/* Rules */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                قواعد الصدارة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* How to climb */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                كيف تتقدّم في القائمة؟
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { step: '1', title: 'تعلّم يومياً', desc: 'أكمل الدروس واكسب نقاط XP' },
                  { step: '2', title: 'حافظ على السلسلة', desc: 'الاستمرارية ترفع نقاطك أسبوعياً' },
                  { step: '3', title: 'اصعد القائمة', desc: 'تابع ترتيبك في لوحة المتصدرين' },
                ].map((item) => (
                  <div key={item.step} className="text-center p-4 rounded-xl bg-muted/50 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mx-auto">
                      {item.step}
                    </div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center pb-8">
            <Button variant="hero" size="xl" onClick={() => navigate('/app/courses')}>
              ابدأ التعلّم الآن 🚀
            </Button>
          </div>
        </main>
      </div>
    </>
  );
};

export default WeeklyPrize;
