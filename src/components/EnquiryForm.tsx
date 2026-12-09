import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { OFFICIAL_COURSES } from '../data/courses';
import { submitEnquiry } from '../lib/firebase';
import { ARCHITECTURAL_EASE } from './MotionPrimitives';
import type { EnquiryType } from '../types/copperr';

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  defaultCourseTitle?: string;
  submitLabel?: string;
  dark?: boolean;
}

export function EnquiryForm({
  defaultType = 'contact',
  defaultCourseTitle = '',
  submitLabel = 'Send Enquiry',
  dark = false,
}: EnquiryFormProps) {
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [courseTitle, setCourseTitle] = useState(defaultCourseTitle);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const labelCls = dark
    ? 'block text-xs font-semibold text-slate-300 mb-1.5'
    : 'block text-xs font-semibold text-slate-700 mb-1.5';

  const inputCls = dark
    ? 'w-full px-3.5 py-2.5 text-sm bg-[#111824] text-white border border-white/15 rounded-lg placeholder:text-slate-500 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D97736]/40 focus:border-[#D97736]'
    : 'w-full px-3.5 py-2.5 text-sm bg-white text-[#0F172A] border border-slate-300 rounded-lg placeholder:text-slate-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#B85A26]/25 focus:border-[#B85A26]';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+0-9\s()-]{7,24}$/;

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phoneRegex.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        type,
        name,
        email,
        phone,
        organization,
        courseTitle,
        message,
      });
      setSubmittedId(id);
    } catch (err) {
      console.error(err);
      setError('Unable to submit right now. Please try again or email info@copperrtech.com.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
        className={`p-8 rounded-xl border ${
          dark
            ? 'bg-[#111824] border-white/15 text-white'
            : 'bg-slate-50 border-slate-200 text-[#0F172A]'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="text-lg font-display font-bold">
              Enquiry Submitted Successfully
            </h3>
            <p className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              Thank you, {name}. Our team has logged your enquiry and will respond via{' '}
              {email} or {phone}.
            </p>
            <p className="text-xs font-mono text-slate-500">
              Reference: {submittedId}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedId(null);
                setMessage('');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:scale-[0.98] rounded-lg transition-all cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <AnimatePresence>
        {error && (
          <motion.div
            role="alert"
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className={labelCls}>
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className={labelCls}>
            Phone Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 97890 50066"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className={labelCls}>
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="enq-org" className={labelCls}>
            College / Organisation
          </label>
          <input
            id="enq-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Institution or company name"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-type" className={labelCls}>
            Enquiry Type
          </label>
          <select
            id="enq-type"
            value={type}
            onChange={(e) => setType(e.target.value as EnquiryType)}
            className={inputCls}
          >
            <option value="contact">Institutional / General Enquiry</option>
            <option value="course_enquiry">Technology Course Enquiry</option>
            <option value="corporate_training">Corporate & MNC Training</option>
            <option value="callback">Request Callback</option>
          </select>
        </div>
        <div>
          <label htmlFor="enq-course" className={labelCls}>
            Programme / Topic
          </label>
          <select
            id="enq-course"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            className={inputCls}
          >
            <option value="">Select a programme (optional)</option>
            {OFFICIAL_COURSES.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-msg" className={labelCls}>
          Requirements & Cohort Context
        </label>
        <textarea
          id="enq-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your learners, preferred schedule, or topics..."
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:scale-[0.98] disabled:opacity-60 rounded-lg transition-all duration-150 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
