import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  Pencil,
  Check,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import type { ContactInfo } from '../types/portfolio';

interface ContactSectionProps {
  contact: ContactInfo;
  ownerName: string;
  isEditMode: boolean;
  onUpdateContact: (updated: ContactInfo) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({
  contact,
  ownerName,
  isEditMode,
  onUpdateContact,
}: ContactSectionProps) {
  const [editingLinks, setEditingLinks] = useState(false);
  const [contactDraft, setContactDraft] = useState<ContactInfo>(contact);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(null);

  const startEditLinks = () => {
    setContactDraft(contact);
    setEditingLinks(true);
  };

  const saveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContact(contactDraft);
    setEditingLinks(false);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject for your inquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setTimeout(() => {
      setSubmittedSnapshot({ ...form });
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 350);
  };

  const buildMailtoHref = () => {
    if (!submittedSnapshot) return `mailto:${contact.email}`;
    const subject = encodeURIComponent(submittedSnapshot.subject);
    const body = encodeURIComponent(
      `From: ${submittedSnapshot.name} (${submittedSnapshot.email})\n\n${submittedSnapshot.message}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-indigo-300 mb-2">Contact</p>
            <h2
              id="contact-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
            >
              Get in touch for internships & opportunities
            </h2>
          </div>

          {!editingLinks && (
            <button
              type="button"
              onClick={startEditLinks}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                isEditMode
                  ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-200'
                  : 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit Contact Info
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Channels / Editable Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            {editingLinks ? (
              <form
                onSubmit={saveLinks}
                className="p-6 rounded-2xl bg-[#0A1022] border border-slate-800 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-white">
                  Edit Contact Channels
                </h3>

                <div>
                  <label htmlFor="contact-email-edit" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email-edit"
                    type="email"
                    value={contactDraft.email}
                    onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-github-edit" className="block text-xs font-medium text-slate-300 mb-1.5">
                    GitHub Profile URL
                  </label>
                  <input
                    id="contact-github-edit"
                    type="url"
                    value={contactDraft.github}
                    onChange={(e) => setContactDraft({ ...contactDraft, github: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-linkedin-edit" className="block text-xs font-medium text-slate-300 mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    id="contact-linkedin-edit"
                    type="url"
                    value={contactDraft.linkedin}
                    onChange={(e) => setContactDraft({ ...contactDraft, linkedin: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-location-edit" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Location / Availability
                  </label>
                  <input
                    id="contact-location-edit"
                    type="text"
                    value={contactDraft.location}
                    onChange={(e) => setContactDraft({ ...contactDraft, location: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#050814] border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingLinks(false)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-300 border border-slate-800 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Info
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 sm:p-7 rounded-2xl bg-[#090F22] border border-slate-800/80 space-y-6">
                <p className="text-sm text-slate-300 leading-relaxed">
                  I am open to software development internships, collaborative student projects,
                  and placement interviews. Reach out directly via email or send a message using the form.
                </p>

                <div className="space-y-4 pt-2 border-t border-slate-800/70">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-400/25 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-indigo-300" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-400">Email</span>
                      <span className="text-sm font-medium text-slate-100 group-hover:text-indigo-300 transition-colors break-all">
                        {contact.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-400/25 flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4 text-indigo-300" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-400">GitHub</span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-100 group-hover:text-indigo-300 transition-colors break-all">
                        {contact.github.replace(/^https?:\/\//, '')}
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </div>
                  </a>

                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-400/25 flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4 text-indigo-300" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-400">LinkedIn</span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-100 group-hover:text-indigo-300 transition-colors break-all">
                        {contact.linkedin.replace(/^https?:\/\//, '')}
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </div>
                  </a>

                  {contact.location && (
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-slate-800/70 border border-slate-700/60 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-slate-300" />
                      </div>
                      <div>
                        <span className="block text-xs text-slate-400">Availability</span>
                        <span className="text-sm text-slate-200">{contact.location}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            {status === 'sent' && submittedSnapshot ? (
              <div
                role="status"
                aria-live="polite"
                className="p-6 sm:p-8 rounded-2xl bg-[#090F22] border border-emerald-500/35 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Message Prepared for {ownerName}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                      Thank you, <span className="font-medium text-white">{submittedSnapshot.name}</span>.
                      Your inquiry regarding <span className="font-medium text-white">{submittedSnapshot.subject}</span> has
                      been validated. You can open it directly in your email client below.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setSubmittedSnapshot(null);
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white border border-slate-800 rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-2xl bg-[#090F22] border border-slate-800/80 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="form-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Alex Morgan"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'form-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border text-slate-100 placeholder:text-slate-500 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-slate-700 focus:border-indigo-400'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="form-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Email
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="recruiter@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'form-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border text-slate-100 placeholder:text-slate-500 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-slate-700 focus:border-indigo-400'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="form-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="form-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Software Engineering Internship Inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'form-subject-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border text-slate-100 placeholder:text-slate-500 focus:outline-none ${
                      errors.subject
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-700 focus:border-indigo-400'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="form-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="form-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share details about the role, project, or interview timeline..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'form-message-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#050814] border text-slate-100 placeholder:text-slate-500 focus:outline-none resize-y ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-700 focus:border-indigo-400'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="form-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
