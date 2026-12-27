import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, Copy, Mail, RotateCcw } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    consent: false,
    botcheck: false,
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = profile.email;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setStatus({ type: 'info', text: `Copy manually: ${profile.email}` });
      }
    }
  };

  const resetForm = () => {
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      message: '',
      consent: false,
      botcheck: false,
    });
    setStatus({ type: 'idle', text: '' });
    setReceipt(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;

    if (!form.consent) {
      setStatus({
        type: 'error',
        text: 'Please check the permission box so I can reply to your email.',
      });
      return;
    }

    const fullName = `${form.firstName} ${form.lastName}`.trim();
    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    });

    if (WEB3FORMS_KEY) {
      setStatus({ type: 'loading', text: 'Sending message...' });
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            from_name: 'Ravnoor Video Portfolio',
            subject: `New Portfolio Inquiry — ${fullName}`,
            replyto: form.email,
            'Sender Name': fullName,
            email: form.email,
            'Submitted On': `${submittedAt} IST`,
            Source: 'student-video-portfolio.vercel.app',
            'Permission to Reply': 'Confirmed',
            Message: form.message,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setStatus({ type: 'success', text: '' });
          setReceipt({
            name: fullName,
            email: form.email,
            mode: 'direct',
            time: `${submittedAt} IST`,
          });
          setForm({
            firstName: '',
            lastName: '',
            email: '',
            message: '',
            consent: false,
            botcheck: false,
          });
          return;
        }
        throw new Error(data.message || 'Submission failed');
      } catch {
        setStatus({
          type: 'error',
          text: 'Direct dispatch failed — opening a pre-filled email draft instead.',
        });
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName}`);
    const body = encodeURIComponent(
      `Hi Ravnoor,\n\n${form.message}\n\nBest,\n${fullName}\nReply to: ${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setReceipt({
      name: fullName,
      email: form.email,
      mode: 'mailto',
      time: `${submittedAt} IST`,
    });
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden border-t border-white/10 bg-[#09061a] pt-36 text-white"
    >
      {/* Giant stretched backdrop wordmark */}
      <div
        className="pointer-events-none select-none px-2 pt-16 pb-6 sm:pt-24 sm:pb-8"
        aria-hidden="true"
      >
        <p className="contact-giant-text text-center text-[21vw] font-black uppercase leading-[0.82] text-white/95 sm:text-[19vw]">
          CONTACT
        </p>
      </div>

      {/* Offset bottom-right vibrant royal purple panel */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 ml-auto -mt-4 w-full bg-gradient-to-br from-[#5b21b6] via-[#6d28d9] to-[#4c1d95] px-6 py-12 shadow-[0_-20px_70px_rgba(109,40,217,0.35)] sm:-mt-6 sm:px-12 sm:py-16 md:w-[86%] lg:w-[74%]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#22d3ee]">
            Reach Out · Open to Internships
          </p>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 font-mono text-[11px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#4c1d95]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {receipt ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              aria-live="polite"
              className="mt-10 rounded-3xl border border-white/25 bg-[#09061a]/35 p-8 backdrop-blur-md sm:p-10"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#22d3ee]/20 text-[#67e8f9] ring-1 ring-[#22d3ee]/40">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h3 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
                {receipt.mode === 'direct'
                  ? 'Your query has been sent!'
                  : 'Email draft ready to send!'}
              </h3>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85">
                {receipt.mode === 'direct' ? (
                  <>
                    Thank you, <strong className="text-white">{receipt.name}</strong>. Your message
                    was delivered directly to Ravnoor’s inbox — she will reply to{' '}
                    <strong className="text-[#67e8f9]">{receipt.email}</strong> shortly.
                  </>
                ) : (
                  <>
                    We opened a pre-filled draft addressed to{' '}
                    <strong className="text-[#67e8f9]">{profile.email}</strong>. Press send in your
                    email app to deliver your message.
                  </>
                )}
              </p>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                Submitted · {receipt.time}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#4c1d95] transition-colors hover:bg-[#22d3ee] hover:text-[#09061a]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Send Another Message
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  Direct Email
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="mt-10 space-y-8"
            >
              {/* Invisible honeypot field for spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={form.botcheck}
                onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">First Name</span>
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full border-b border-white/45 bg-transparent pb-3 text-base text-white placeholder:text-white/65 focus:border-[#22d3ee] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Last Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full border-b border-white/45 bg-transparent pb-3 text-base text-white placeholder:text-white/65 focus:border-[#22d3ee] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border-b border-white/45 bg-transparent pb-3 text-base text-white placeholder:text-white/65 focus:border-[#22d3ee] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="sr-only">Message</span>
                <textarea
                  required
                  rows={3}
                  placeholder="Type your message here"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none border-b border-white/45 bg-transparent pb-3 text-base text-white placeholder:text-white/65 focus:border-[#22d3ee] focus:outline-none"
                />
              </label>

              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
                <div className="max-w-md space-y-3">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-white/90">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 accent-[#22d3ee]"
                    />
                    <span>I give permission to contact me at this email address.</span>
                  </label>
                  <p className="text-xs leading-relaxed text-white/65">
                    {WEB3FORMS_KEY
                      ? 'Protected direct dispatch enabled via Web3Forms.'
                      : 'Submitting opens a pre-filled email draft directly to Ravnoor — zero third-party trackers.'}
                  </p>
                  {status.text && (
                    <p
                      className={`font-mono text-xs ${
                        status.type === 'error'
                          ? 'text-amber-200'
                          : status.type === 'success'
                            ? 'text-[#67e8f9]'
                            : 'text-white/80'
                      }`}
                    >
                      {status.text}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" />
                    Direct Email
                  </a>
                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-7 py-3 text-sm font-bold text-[#4c1d95] transition-all hover:bg-[#22d3ee] hover:border-[#22d3ee] hover:text-[#09061a] disabled:opacity-60"
                  >
                    {status.type === 'loading' ? 'Sending...' : 'Send'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
