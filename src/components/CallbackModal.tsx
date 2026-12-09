import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { COMPANY_INFO, OFFICIAL_COURSES } from '../data/courses';
import { submitEnquiry } from '../lib/firebase';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import type { EnquiryType } from '../types/copperr';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourseTitle?: string;
  defaultType?: EnquiryType;
}

export function CallbackModal({
  isOpen,
  onClose,
  defaultCourseTitle = '',
  defaultType = 'callback',
}: CallbackModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [courseTitle, setCourseTitle] = useState(defaultCourseTitle);
  const [preferredTime, setPreferredTime] = useState('10:00 AM – 1:00 PM IST');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    setCourseTitle(defaultCourseTitle);
  }, [defaultCourseTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const validateAndSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+0-9\s()-]{7,24}$/;

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phoneRegex.test(phone.trim())) {
      setError('Please enter a valid phone number (7–24 digits/characters).');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        type: defaultCourseTitle ? 'course_enquiry' : defaultType,
        name,
        email,
        phone,
        organization,
        courseTitle,
        preferredTime,
        message,
      });
      setSubmittedId(id);
    } catch (err) {
      console.error(err);
      setError(
        'We could not submit your request right now. Please try again or call +91 97890 50066.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F17]/75 backdrop-blur-sm"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
            className="bg-white border border-slate-200 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-[#B85A26] mb-1">
                  {COMPANY_INFO.name}
                </p>
                <h2
                  id="callback-modal-title"
                  className="text-xl font-display font-bold text-[#0F172A]"
                >
                  {defaultCourseTitle ? 'Programme Enquiry' : 'Request Callback'}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedId ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-bold text-[#0F172A]">
                  Callback Request Recorded
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, {name}. Our academic and training coordination team will
                  reach out on {phone} during your preferred window ({preferredTime}).
                </p>
                <p className="text-xs font-mono text-slate-500">
                  Reference ID: {submittedId}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-slate-800 active:scale-[0.98] rounded-lg transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} className="p-6 space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cb-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cb-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="cb-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cb-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="cb-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@institution.edu"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cb-org"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      College / Organisation
                    </label>
                    <input
                      id="cb-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cb-course"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Programme of Interest
                    </label>
                    <select
                      id="cb-course"
                      value={courseTitle}
                      onChange={(e) => setCourseTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    >
                      <option value="">General / Custom Programme</option>
                      <option value="Corporate & MNC Training">
                        Corporate & MNC Training
                      </option>
                      {OFFICIAL_COURSES.map((c) => (
                        <option key={c.slug} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="cb-time"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Preferred Callback Window
                    </label>
                    <select
                      id="cb-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                    >
                      <option value="10:00 AM – 1:00 PM IST">10:00 AM – 1:00 PM IST</option>
                      <option value="2:00 PM – 5:00 PM IST">2:00 PM – 5:00 PM IST</option>
                      <option value="5:00 PM – 7:00 PM IST">5:00 PM – 7:00 PM IST</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cb-msg"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Notes or Cohort Details
                  </label>
                  <textarea
                    id="cb-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share cohort size, target department, or training goals..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/30 focus:border-[#B85A26]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 tabular-nums">
                    Or call {COMPANY_INFO.phone}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:scale-[0.98] disabled:opacity-60 rounded-lg transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
