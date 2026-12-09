# Copperr Technology — Firestore Security Specification

## 1. Data Invariants
1. **Course Integrity**: Courses in `/courses/{courseId}` are publicly readable without exposing PII, and can only be created, updated, or deleted by a verified administrator.
2. **Enquiry & Callback Isolation**: Records in `/enquiries/{enquiryId}` contain visitor PII (`email`, `phone`, `name`). Public reads or unauthenticated list queries are strictly forbidden. Only verified administrators or the verified owner (`ownerUid == request.auth.uid`) may read an enquiry.
3. **Immutable Audit Timestamps & Status Locking**: Every created enquiry must initialize `status == 'new'` and `createdAt == request.time`. Only an administrator may transition `status` (`new` -> `contacted` -> `resolved`), and once `status == 'resolved'`, updates are locked unless overridden by an admin.
4. **User Profile Ownership & Anti-Privilege-Escalation**: Users can only read and write `/users/{userId}` when `request.auth.uid == userId` and `email_verified == true`. Users cannot assign admin roles or shadow fields (`hasOnly` enforced).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Enquiry**: Creating an enquiry with `status: "resolved"` or `isAdmin: true`.
2. **Oversized String Exhaustion**: Sending a 50KB `message` or 500-char `name` in `/enquiries/{id}`.
3. **Invalid Document ID Poisoning**: Targeting `/enquiries/../../../etc/passwd` or a 300-char ID.
4. **Cross-User Profile Read**: Signed-in user A reading `/users/userB`.
5. **Unverified Admin Email Spoof**: User with `email: "vimalg454@gmail.com"` and `email_verified: false` attempting admin write on `/courses/{id}`.
6. **Blanket Enquiry List Scraping**: Non-admin signed-in user running `getDocs(collection(db, 'enquiries'))` without scoping to `ownerUid == request.auth.uid`.
7. **Timestamp Forgery**: Creating an enquiry or profile with `createdAt` set to a past client-supplied timestamp instead of `request.time`.
8. **Immutable Field Tampering**: User updating `uid` or `createdAt` on `/users/{userId}`.
9. **Array Flood on Course/Profile**: Saving 500 items in `savedCourses` or non-string entries.
10. **Non-Admin Course Mutation**: Standard signed-in learner attempting `setDoc` or `deleteDoc` on `/courses/python-programming`.
11. **Owner Spoofing on Enquiry**: Signed-in user A creating an enquiry with `ownerUid: "userB"`.
12. **Terminal Status Bypass**: Non-admin attempting to update an enquiry document.
