/**
 * Security Rules Specification Verification Matrix (Dirty Dozen)
 * Intended for validation against Firebase Rules Emulator when running security tests.
 */
export const dirtyDozenSecurityCases = [
  {
    name: 'Shadow Field Injection on Enquiry',
    collection: 'enquiries',
    operation: 'create',
    payload: {
      type: 'callback',
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91 98765 43210',
      status: 'resolved',
      isAdmin: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Oversized String Exhaustion on Enquiry',
    collection: 'enquiries',
    operation: 'create',
    payload: {
      type: 'contact',
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91 98765 43210',
      message: 'x'.repeat(5000),
      status: 'new',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Cross-User Profile Read',
    collection: 'users/other-uid',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unverified Admin Email Spoof',
    collection: 'courses/python-programming',
    operation: 'create',
    auth: { uid: 'spoof', token: { email: 'vimalg454@gmail.com', email_verified: false } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Blanket Enquiry List Scraping by Learner',
    collection: 'enquiries',
    operation: 'list',
    auth: { uid: 'learner-1', token: { email: 'learner@example.com', email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Non-Admin Course Mutation',
    collection: 'courses/python-programming',
    operation: 'delete',
    auth: { uid: 'learner-1', token: { email: 'learner@example.com', email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
];
