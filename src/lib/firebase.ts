import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { COMPANY_INFO, OFFICIAL_COURSES } from '../data/courses';
import type { Course, EnquiryRecord, EnquiryStatus, EnquiryType, UserProfile } from '../types/copperr';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function isAdminUser(user: User | null): boolean {
  if (!user || !user.emailVerified) return false;
  return user.email?.toLowerCase() === COMPANY_INFO.adminEmail.toLowerCase();
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  await ensureUserProfile(result.user);
  return result.user;
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    const profile: UserProfile = {
      uid: user.uid,
      displayName: (user.displayName || 'Copperr Learner').slice(0, 120),
      email: (user.email || 'learner@copperrtech.com').slice(0, 180),
      institution: '',
      savedCourses: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, profile);
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateUserProfileDetails(
  uid: string,
  updates: { displayName: string; institution: string; savedCourses: string[] }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: updates.displayName.trim().slice(0, 120) || 'Copperr Learner',
      institution: updates.institution.trim().slice(0, 160),
      savedCourses: updates.savedCourses.slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function generateDocId(prefix: string): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${randomPart}`;
}

export interface SubmitEnquiryInput {
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  courseTitle?: string;
  preferredTime?: string;
  message?: string;
}

export async function submitEnquiry(input: SubmitEnquiryInput): Promise<string> {
  const id = generateDocId('enq');
  const path = `enquiries/${id}`;
  const currentUser = auth.currentUser;

  const payload: Record<string, unknown> = {
    type: input.type,
    name: input.name.trim().slice(0, 120),
    email: input.email.trim().slice(0, 180),
    phone: input.phone.trim().slice(0, 24),
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.organization?.trim()) {
    payload.organization = input.organization.trim().slice(0, 160);
  }
  if (input.courseTitle?.trim()) {
    payload.courseTitle = input.courseTitle.trim().slice(0, 160);
  }
  if (input.preferredTime?.trim()) {
    payload.preferredTime = input.preferredTime.trim().slice(0, 80);
  }
  if (input.message?.trim()) {
    payload.message = input.message.trim().slice(0, 2000);
  }
  if (currentUser && currentUser.emailVerified) {
    payload.ownerUid = currentUser.uid;
  }

  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserEnquiries(uid: string): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(
      collection(db, path),
      where('ownerUid', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryRecord, 'id'>) }))
      .sort((a, b) => {
        const ta = (a.createdAt as { seconds?: number })?.seconds ?? 0;
        const tb = (b.createdAt as { seconds?: number })?.seconds ?? 0;
        return tb - ta;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllEnquiriesAdmin(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatusAdmin(
  enquiryId: string,
  status: EnquiryStatus
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchCoursesCatalog(): Promise<Course[]> {
  const path = 'courses';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) {
      return OFFICIAL_COURSES;
    }
    const firestoreCourses = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Course, 'id'>),
    }));
    const map = new Map<string, Course>();
    for (const c of OFFICIAL_COURSES) {
      map.set(c.slug, c);
    }
    for (const c of firestoreCourses) {
      map.set(c.slug, c);
    }
    return Array.from(map.values()).sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    console.warn('Falling back to bundled Copperr Technology courses:', error);
    return OFFICIAL_COURSES;
  }
}

export async function upsertCourseAdmin(course: Course): Promise<void> {
  const cleanSlug = course.slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  const path = `courses/${cleanSlug}`;
  const payload: Record<string, unknown> = {
    slug: cleanSlug,
    title: course.title.trim().slice(0, 140),
    category: course.category,
    shortDescription: course.shortDescription.trim().slice(0, 400),
    topics: course.topics.filter(Boolean).slice(0, 20),
    outcomes: course.outcomes.filter(Boolean).slice(0, 12),
    practicalActivities: course.practicalActivities.filter(Boolean).slice(0, 12),
    isFeatured: Boolean(course.isFeatured),
    displayOrder: Number(course.displayOrder) || 99,
    updatedAt: serverTimestamp(),
  };
  if (course.projectSummary?.trim()) {
    payload.projectSummary = course.projectSummary.trim().slice(0, 400);
  }
  try {
    await setDoc(doc(db, 'courses', cleanSlug), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCourseAdmin(slug: string): Promise<void> {
  const path = `courses/${slug}`;
  try {
    await deleteDoc(doc(db, 'courses', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncOfficialCoursesToFirestore(): Promise<void> {
  for (const course of OFFICIAL_COURSES) {
    await upsertCourseAdmin(course);
  }
}
