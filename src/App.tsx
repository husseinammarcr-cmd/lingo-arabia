import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AnimatedCursor } from "@/components/animations/AnimatedCursor";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useLenis } from "@/hooks/useLenis";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import VerifyEmail from "./pages/VerifyEmail";
import Learn from "./pages/Learn";
import CoursesPublic from "./pages/CoursesPublic";
const AppCourses = lazy(() => import("./pages/AppCourses"));
const CourseLevel = lazy(() => import("./pages/CourseLevel"));
const CourseUnit = lazy(() => import("./pages/CourseUnit"));
const LessonPlayer = lazy(() => import("./pages/LessonPlayer"));
const PublicLessonPreview = lazy(() => import("./pages/PublicLessonPreview"));
import Onboarding from "./pages/Onboarding";
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));

import PlacementTest from "./pages/PlacementTest";
import PlacementTestStart from "./pages/PlacementTestStart";
import PlacementTestResult from "./pages/PlacementTestResult";
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const ChallengesPage = lazy(() => import("./pages/ChallengesPage"));
import Notifications from "./pages/Notifications";
const Admin = lazy(() => import("./pages/Admin"));
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
import FreeLessons from "./pages/FreeLessons";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import CookiePolicy from "./pages/CookiePolicy";
const VerifyCertificate = lazy(() => import("./pages/VerifyCertificate"));
const Certificate = lazy(() => import("./pages/Certificate"));
const WeeklyPrize = lazy(() => import("./pages/WeeklyPrize"));
const AiTutor = lazy(() => import("./pages/AiTutor"));
const AiVoiceChat = lazy(() => import("./pages/AiVoiceChat"));
const WeakPoints = lazy(() => import("./pages/WeakPoints"));




const queryClient = new QueryClient();

// يمنع "الهبوط الميت" بعد تأكيد البريد: أي مستخدم مسجّل لم يكمل ملفه
// يُنقل إلى onboarding من أي صفحة (عدا صفحات المصادقة نفسها).
const OnboardingGate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, isLoading } = useAuth();
  const exempt = ["/auth", "/onboarding", "/verify-email", "/reset-password", "/verify-certificate"];
  useEffect(() => {
    if (isLoading || !user || !profile) return;
    // المستخدمون القدامى لا يُجبَرون على شيء: البوابة للحسابات الجديدة فقط
    // (أُنشئت خلال 72 ساعة) والتي لم تتخذ أي خطوة تعلّم بعد.
    const createdAt = (user as { created_at?: string }).created_at;
    const isNewAccount = createdAt
      ? Date.now() - new Date(createdAt).getTime() < 72 * 60 * 60 * 1000
      : false;
    if (!isNewAccount) return;
    if (profile.onboarding_completed !== false) return;
    if (profile.has_taken_placement || profile.current_level || (profile.xp ?? 0) > 0) return;
    if (exempt.some((p) => location.pathname.startsWith(p))) return;
    // مرة واحدة لكل جلسة، حتى لا يُحبَس من يتنقّل بين الصفحات
    if (sessionStorage.getItem("onboarding_nudge") === "1") return;
    sessionStorage.setItem("onboarding_nudge", "1");
    navigate("/onboarding", { replace: true });
  }, [isLoading, user, profile, location.pathname, navigate]);
  return null;
};

// Smooth scroll wrapper
const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
  useLenis();
  return <>{children}</>;
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <SmoothScrollProvider>
              <AnimatedCursor />
              <Toaster />
              <Sonner />
              <BrowserRouter>
                
                
                
                <OnboardingGate />
                <ErrorBoundary>
                <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background text-primary">جارٍ التحميل…</div>}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/verify-email" element={<VerifyEmail />} />
                  <Route path="/learn" element={<Navigate to="/courses" replace />} />
                  <Route path="/units" element={<Navigate to="/courses" replace />} />
                  <Route path="/learning" element={<Navigate to="/courses" replace />} />
                  <Route path="/courses" element={<CoursesPublic />} />
                  
                  {/* Protected app routes */}
                  <Route path="/app/courses" element={<AppCourses />} />
                  <Route path="/app/courses/:level" element={<CourseLevel />} />
                  <Route path="/app/courses/:level/:unit" element={<CourseUnit />} />
                  <Route path="/app/weak-points" element={<WeakPoints />} />
                  
                  {/* Legacy routes - redirect to new paths */}
                  <Route path="/courses/:level" element={<Navigate to="/app/courses" replace />} />
                  <Route path="/courses/:level/:unit" element={<Navigate to="/app/courses" replace />} />
                  
                  <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
                  <Route path="/preview/lesson/:lessonId" element={<PublicLessonPreview />} />
                  <Route path="/placement-test" element={<PlacementTest />} />
                  <Route path="/placement-test/start" element={<PlacementTestStart />} />
                  <Route path="/placement-test/result" element={<PlacementTestResult />} />
                  <Route path="/onboarding" element={<Onboarding />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                  
                  <Route path="/leaderboard" element={<LeaderboardPage />} />
                  <Route path="/challenges" element={<ChallengesPage />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/free-lessons" element={<FreeLessons />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogArticle />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsAndConditions />} />
                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                  <Route path="/weekly-prize" element={<WeeklyPrize />} />
                  <Route path="/certificate" element={<Certificate />} />
                  <Route path="/verify-certificate" element={<VerifyCertificate />} />
                  <Route path="/ai-tutor" element={<AiTutor />} />
                  <Route path="/ai-voice-chat" element={<AiVoiceChat />} />
                  <Route path="/voice-chat" element={<AiVoiceChat />} />
                  <Route path="/english-voice-ai" element={<AiVoiceChat />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                </Suspense>
                </ErrorBoundary>
              </BrowserRouter>
            </SmoothScrollProvider>
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
