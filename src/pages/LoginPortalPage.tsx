import { useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  Bookmark,
  Check,
  Database,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { ScrollReveal } from '../components/MotionPrimitives';
import { COURSE_CATEGORIES } from '../data/courses';
import {
  deleteCourseAdmin,
  fetchAllEnquiriesAdmin,
  fetchUserEnquiries,
  isAdminUser,
  logoutUser,
  signInWithGoogle,
  syncOfficialCoursesToFirestore,
  updateEnquiryStatusAdmin,
  updateUserProfileDetails,
  upsertCourseAdmin,
} from '../lib/firebase';
import type {
  Course,
  CourseCategory,
  EnquiryRecord,
  EnquiryStatus,
  UserProfile,
} from '../types/copperr';

interface LoginPortalPageProps {
  user: User | null;
  authReady: boolean;
  profile: UserProfile | null;
  courses: Course[];
  onRefreshCourses: () => Promise<void>;
  onRefreshProfile: () => Promise<void>;
  onNavigate: (path: string) => void;
}

export function LoginPortalPage({
  user,
  authReady,
  profile,
  courses,
  onRefreshCourses,
  onRefreshProfile,
  onNavigate,
}: LoginPortalPageProps) {
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Profile editor state
  const [displayName, setDisplayName] = useState('');
  const [institution, setInstitution] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  // Admin Course Modal/Panel state
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<CourseCategory>('Programming');
  const [newDesc, setNewDesc] = useState('');
  const [newTopics, setNewTopics] = useState('');
  const [newOutcomes, setNewOutcomes] = useState('');
  const [newActivities, setNewActivities] = useState('');
  const [newProject, setNewProject] = useState('');
  const [adminBusy, setAdminBusy] = useState(false);
  const [adminFeedback, setAdminFeedback] = useState('');

  const isAdmin = isAdminUser(user);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setInstitution(profile.institution || '');
    } else if (user) {
      setDisplayName(user.displayName || '');
    }
  }, [profile, user]);

  useEffect(() => {
    if (!authReady || !user) {
      setEnquiries([]);
      return;
    }
    let active = true;
    const load = async () => {
      setLoadingEnquiries(true);
      try {
        const list = isAdmin
          ? await fetchAllEnquiriesAdmin()
          : await fetchUserEnquiries(user.uid);
        if (active) setEnquiries(list);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoadingEnquiries(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [authReady, user, isAdmin]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithGoogle();
      await onRefreshProfile();
    } catch (err) {
      console.error(err);
      setAuthError('Sign-in was cancelled or blocked. Please allow popups and try again.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleProfileSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    setProfileSavedMsg('');
    try {
      await updateUserProfileDetails(user.uid, {
        displayName,
        institution,
        savedCourses: profile?.savedCourses || [],
      });
      await onRefreshProfile();
      setProfileSavedMsg('Profile saved.');
    } catch (err) {
      console.error(err);
      setProfileSavedMsg('Could not save profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleRemoveSavedCourse = async (slug: string) => {
    if (!user || !profile) return;
    const next = profile.savedCourses.filter((s) => s !== slug);
    await updateUserProfileDetails(user.uid, {
      displayName: profile.displayName,
      institution: profile.institution || '',
      savedCourses: next,
    });
    await onRefreshProfile();
  };

  const handleAdminStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateEnquiryStatusAdmin(id, status);
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status } : e))
    );
  };

  const handleSyncOfficialCatalog = async () => {
    setAdminBusy(true);
    setAdminFeedback('');
    try {
      await syncOfficialCoursesToFirestore();
      await onRefreshCourses();
      setAdminFeedback('Official 14-programme catalog synced to Firestore.');
    } catch (err) {
      console.error(err);
      setAdminFeedback('Sync failed. Check permissions.');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleAddCourse = async (e: FormEvent) => {
    e.preventDefault();
    setAdminBusy(true);
    setAdminFeedback('');
    try {
      const slug = newTitle
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      await upsertCourseAdmin({
        slug,
        title: newTitle,
        category: newCategory,
        shortDescription: newDesc,
        topics: newTopics
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        outcomes: newOutcomes
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        practicalActivities: newActivities
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        projectSummary: newProject.trim() || undefined,
        isFeatured: false,
        displayOrder: courses.length + 1,
      });
      await onRefreshCourses();
      setNewTitle('');
      setNewDesc('');
      setNewTopics('');
      setNewOutcomes('');
      setNewActivities('');
      setNewProject('');
      setShowAddCourse(false);
      setAdminFeedback('Course saved to catalog.');
    } catch (err) {
      console.error(err);
      setAdminFeedback('Could not save course. Check required fields.');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleDeleteCourse = async (slug: string) => {
    setAdminBusy(true);
    try {
      await deleteCourseAdmin(slug);
      await onRefreshCourses();
      setAdminFeedback(`Removed "${slug}" from Firestore catalog.`);
    } catch (err) {
      console.error(err);
      setAdminFeedback('Delete failed.');
    } finally {
      setAdminBusy(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] bg-[#FAFAFA] flex items-center justify-center p-6">
        <p className="text-sm text-slate-500">Checking account session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#FAFAFA] py-16 lg:py-24 px-4">
        <ScrollReveal immediate delay={0.04} distance={50} duration={0.82}>
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#B85A26] mb-2">
                Copperr Technology Portal
              </p>
              <h1 className="text-2xl font-display font-bold text-[#0F172A] mb-2">
                Sign in to your account
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Access your saved programmes, track submitted callback or training enquiries, and manage institutional requests.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={signingIn}
              onClick={handleGoogleSignIn}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Continue with Google'}
            </button>

            <p className="text-xs text-slate-500 leading-relaxed">
              Authenticated access is secured via Google Identity and Firestore security rules.
            </p>
          </div>
        </ScrollReveal>
      </div>
    );
  }

  const savedCourseObjs = (profile?.savedCourses || [])
    .map((slug) => courses.find((c) => c.slug === slug))
    .filter(Boolean) as Course[];

  return (
    <div className="bg-[#FAFAFA] min-h-[75vh] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Portal Header */}
        <ScrollReveal immediate delay={0.02} distance={46} duration={0.78}>
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#B85A26] mb-1">
                {isAdmin ? 'Administrator Portal' : 'Learner & Coordinator Portal'}
              </p>
              <h1 className="text-2xl font-display font-bold text-[#0F172A]">
                {profile?.displayName || user.displayName || 'Copperr Account'}
              </h1>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>

            <button
              type="button"
              onClick={() => logoutUser()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 border border-slate-300 hover:border-slate-900 rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Profile & Saved Courses */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal immediate delay={0.12} distance={50} duration={0.8}>
              <form
                onSubmit={handleProfileSave}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="text-lg font-display font-bold text-[#0F172A]">
                  Profile Details
                </h2>
                <div>
                  <label
                    htmlFor="p-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Display Name
                  </label>
                  <input
                    id="p-name"
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="p-inst"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    College / Organisation
                  </label>
                  <input
                    id="p-inst"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg cursor-pointer"
                  >
                    {savingProfile ? 'Saving...' : 'Save Profile'}
                  </button>
                  {profileSavedMsg && (
                    <span className="text-xs text-slate-600">{profileSavedMsg}</span>
                  )}
                </div>
              </form>
            </ScrollReveal>

            <ScrollReveal delay={0.18} distance={50} duration={0.8}>
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-display font-bold text-[#0F172A]">
                    Saved Courses
                  </h2>
                  <Bookmark className="w-4 h-4 text-[#B85A26]" />
                </div>

                {savedCourseObjs.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No courses saved yet. Bookmark courses from the catalog to build your shortlist.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {savedCourseObjs.map((c) => (
                      <li
                        key={c.slug}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => onNavigate(`/courses/${c.slug}`)}
                          className="text-left text-sm font-semibold text-[#0F172A] hover:text-[#B85A26] cursor-pointer"
                        >
                          {c.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSavedCourse(c.slug)}
                          aria-label={`Remove ${c.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Enquiries & Admin Management */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal immediate delay={0.16} distance={50} duration={0.8}>
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-display font-bold text-[#0F172A]">
                    {isAdmin ? 'All Submitted Enquiries & Callbacks' : 'My Enquiries & Callbacks'}
                  </h2>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {enquiries.length} Records
                  </span>
                </div>

                {loadingEnquiries ? (
                  <p className="text-sm text-slate-500">Loading records...</p>
                ) : enquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No enquiry or callback records found yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {enquiries.map((enq) => (
                      <div key={enq.id} className="py-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#0F172A]">
                            {enq.name}{' '}
                            <span className="font-normal text-slate-500">
                              · {enq.type.replace('_', ' ')}
                            </span>
                          </p>
                          {isAdmin ? (
                            <select
                              aria-label={`Status for ${enq.name}`}
                              value={enq.status}
                              onChange={(e) =>
                                handleAdminStatusChange(
                                  enq.id,
                                  e.target.value as EnquiryStatus
                                )
                              }
                              className="text-xs font-semibold border border-slate-300 rounded-md px-2.5 py-1 bg-white"
                            >
                              <option value="new">Status: New</option>
                              <option value="contacted">Status: Contacted</option>
                              <option value="resolved">Status: Resolved</option>
                            </select>
                          ) : (
                            <span className="text-xs font-mono text-[#B85A26]">
                              Status: {enq.status}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 tabular-nums">
                          {enq.email} · {enq.phone}
                          {enq.organization ? ` · ${enq.organization}` : ''}
                        </p>
                        {enq.courseTitle && (
                          <p className="text-xs font-medium text-slate-700">
                            Programme: {enq.courseTitle}
                          </p>
                        )}
                        {enq.message && (
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {enq.message}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>

            {isAdmin && (
              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-display font-bold text-[#0F172A]">
                        Admin Course Catalog Management
                      </h2>
                      <p className="text-xs text-slate-500">
                        Sync official programmes to Firestore or add a custom programme.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={adminBusy}
                        onClick={handleSyncOfficialCatalog}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-300 hover:border-slate-900 rounded-lg cursor-pointer"
                      >
                        <Database className="w-3.5 h-3.5" />
                        <span>Sync 14 Official Courses</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddCourse((p) => !p)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Course</span>
                      </button>
                    </div>
                  </div>

                  {adminFeedback && (
                    <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                      <Check className="w-4 h-4" />
                      <span>{adminFeedback}</span>
                    </p>
                  )}

                  {showAddCourse && (
                    <form
                      onSubmit={handleAddCourse}
                      className="p-5 bg-[#FAFAFA] border border-slate-200 rounded-lg space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Course Title"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                        <select
                          value={newCategory}
                          onChange={(e) =>
                            setNewCategory(e.target.value as CourseCategory)
                          }
                          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                        >
                          {COURSE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        required
                        rows={2}
                        placeholder="Short description (min 10 chars)"
                        value={newDesc}
                        onChange={(e) => setNewDesc(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <textarea
                        required
                        rows={2}
                        placeholder="Topics covered (one per line)"
                        value={newTopics}
                        onChange={(e) => setNewTopics(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <textarea
                        required
                        rows={2}
                        placeholder="Learning outcomes (one per line)"
                        value={newOutcomes}
                        onChange={(e) => setNewOutcomes(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <textarea
                        required
                        rows={2}
                        placeholder="Practical activities (one per line)"
                        value={newActivities}
                        onChange={(e) => setNewActivities(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Project summary (optional)"
                        value={newProject}
                        onChange={(e) => setNewProject(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      />
                      <button
                        type="submit"
                        disabled={adminBusy}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0B0F17] rounded-lg cursor-pointer"
                      >
                        Save Course to Firestore
                      </button>
                    </form>
                  )}

                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                    {courses.map((c) => (
                      <div
                        key={c.slug}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm"
                      >
                        <div>
                          <span className="font-semibold text-[#0F172A]">
                            {c.title}
                          </span>
                          <span className="text-xs text-slate-500 ml-2">
                            · {c.category}
                          </span>
                        </div>
                        {c.id && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCourse(c.slug)}
                            aria-label={`Delete ${c.title} from Firestore`}
                            className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
