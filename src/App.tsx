import { useCallback, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { CallbackModal } from './components/CallbackModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { ARCHITECTURAL_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { OFFICIAL_COURSES } from './data/courses';
import {
  auth,
  ensureUserProfile,
  fetchCoursesCatalog,
  fetchUserProfile,
  updateUserProfileDetails,
} from './lib/firebase';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CorporatePage } from './pages/CorporatePage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { LoginPortalPage } from './pages/LoginPortalPage';
import { ServicesPage } from './pages/ServicesPage';
import type { Course, CourseCategory, UserProfile } from './types/copperr';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
  const [courses, setCourses] = useState<Course[]>(OFFICIAL_COURSES);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackCourse, setCallbackCourse] = useState<string>('');

  const refreshCourses = useCallback(async () => {
    const data = await fetchCoursesCatalog();
    setCourses(data);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!auth.currentUser) {
      setProfile(null);
      return;
    }
    const p = await fetchUserProfile(auth.currentUser.uid);
    if (p) {
      setProfile(p);
    } else {
      const created = await ensureUserProfile(auth.currentUser);
      setProfile(created);
    }
  }, []);

  useEffect(() => {
    void refreshCourses();
  }, [refreshCourses]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        try {
          const p = await ensureUserProfile(nextUser);
          setProfile(p);
        } catch (err) {
          console.error(err);
        }
      } else {
        setProfile(null);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    const onPop = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleNavigate = useCallback(
    (path: string, category?: CourseCategory) => {
      const [rawPath, hashPart] = path.split('#');
      const normalized = normalizePath(rawPath || '/');
      if (category) {
        setSelectedCategory(category);
      } else if (normalized === '/courses') {
        setSelectedCategory('All');
      }
      if (normalized !== currentPath) {
        window.history.pushState({}, '', hashPart ? `${normalized}#${hashPart}` : normalized);
        setCurrentPath(normalized);
      }
      if (hashPart) {
        window.setTimeout(() => {
          const target = document.getElementById(hashPart);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath]
  );

  const handleOpenCallback = useCallback((courseTitle?: string) => {
    setCallbackCourse(courseTitle || '');
    setCallbackOpen(true);
  }, []);

  const handleToggleSaveCourse = useCallback(
    async (slug: string) => {
      if (!user) {
        handleNavigate('/login');
        return;
      }
      const currentSaved = profile?.savedCourses || [];
      const exists = currentSaved.includes(slug);
      const nextSaved = exists
        ? currentSaved.filter((s) => s !== slug)
        : [...currentSaved, slug].slice(0, 20);
      await updateUserProfileDetails(user.uid, {
        displayName: profile?.displayName || user.displayName || 'Copperr Learner',
        institution: profile?.institution || '',
        savedCourses: nextSaved,
      });
      await refreshProfile();
    },
    [user, profile, handleNavigate, refreshProfile]
  );

  const courseDetailSlug = currentPath.startsWith('/courses/')
    ? currentPath.replace('/courses/', '').trim()
    : null;

  const renderPage = () => {
    if (currentPath === '/about') {
      return (
        <AboutPage
          onNavigate={(p) => handleNavigate(p)}
          onOpenCallback={() => handleOpenCallback()}
        />
      );
    }
    if (currentPath === '/services') {
      return (
        <ServicesPage
          onNavigate={(p) => handleNavigate(p)}
          onOpenCallback={handleOpenCallback}
        />
      );
    }
    if (currentPath === '/courses' || courseDetailSlug) {
      return (
        <CoursesPage
          courses={courses}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeCourseSlug={courseDetailSlug}
          onNavigate={(p) => handleNavigate(p)}
          onOpenCallback={handleOpenCallback}
          savedSlugs={profile?.savedCourses || []}
          onToggleSaveCourse={handleToggleSaveCourse}
          isSignedIn={Boolean(user)}
        />
      );
    }
    if (currentPath === '/corporate') {
      return <CorporatePage onNavigate={(p) => handleNavigate(p)} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onOpenCallback={() => handleOpenCallback()} />;
    }
    if (currentPath === '/login') {
      return (
        <LoginPortalPage
          user={user}
          authReady={authReady}
          profile={profile}
          courses={courses}
          onRefreshCourses={refreshCourses}
          onRefreshProfile={refreshProfile}
          onNavigate={(p) => handleNavigate(p)}
        />
      );
    }
    return (
      <HomePage
        courses={courses}
        onNavigate={handleNavigate}
        onOpenCallback={handleOpenCallback}
      />
    );
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0F172A]">
          <Navbar
            currentPath={currentPath}
            onNavigate={handleNavigate}
            onOpenCallback={() => handleOpenCallback()}
            user={user}
          />

          <motion.main
            key={currentPath}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="flex-1"
          >
            {renderPage()}
          </motion.main>

          <Footer
            onNavigate={handleNavigate}
            onOpenCallback={() => handleOpenCallback()}
          />

          <CallbackModal
            isOpen={callbackOpen}
            onClose={() => setCallbackOpen(false)}
            defaultCourseTitle={callbackCourse}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
