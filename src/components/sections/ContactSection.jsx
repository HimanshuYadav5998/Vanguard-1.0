import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { FORM_ENDPOINT, SITE_CONFIG } from '../../content/site';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields({ name, email, message }) {
  const errors = {};
  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }
  if (!email.trim() || !EMAIL_RE.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!message.trim() || message.trim().length < 10) {
    errors.message = 'Enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    squad: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const organiserEmail = SITE_CONFIG.contact.email?.trim() || '';

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[VANGUARD 1.0] Inquiry from ${form.name.trim()}`
    );
    const bodyLines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.squad.trim() ? `Squad / Affiliation: ${form.squad.trim()}` : null,
      '',
      form.message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${organiserEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const nextErrors = validateFields(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus('mailto');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          squad: form.squad.trim(),
          message: form.message.trim(),
          source: 'VANGUARD 1.0 Website',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
      setForm({ name: '', email: '', squad: '', message: '' });
      setErrors({});
    } catch {
      setStatus('error');
      setErrorMsg(
        'Could not send message right now. Please try again or use direct email.'
      );
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-section relative border-b border-[#34343C] bg-[#17171D] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Organiser Block */}
          <Reveal variant="left" className="lg:col-span-5">
            <SectionHeading
              headingId="contact-heading"
              eyebrow="ESTABLISH COMMUNICATION"
              title="ESTABLISH COMMUNICATION."
              subtitle="Questions about VANGUARD 1.0? Send a message to the organisers."
            />

            <div className="mt-10 divide-y divide-[#34343C] border-y border-[#34343C]">
              <div className="py-4">
                <p className="font-hud text-xs text-[#A8A8B2]">ORGANISERS</p>
                <p className="mt-1 text-base font-semibold text-[#E7E7EA]">
                  {SITE_CONFIG.organisers}
                </p>
                <p className="mt-0.5 text-base text-[#A8A8B2]">{SITE_CONFIG.venue}</p>
              </div>

              <div className="py-4">
                <p className="font-hud text-xs text-[#A8A8B2]">DIRECT EMAIL</p>
                {organiserEmail ? (
                  <a
                    href={`mailto:${organiserEmail}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-base text-[#E7E7EA] hover:text-[#FF6E7A]"
                  >
                    <Mail className="h-4 w-4 text-[#FF6E7A]" aria-hidden="true" />
                    <span>{organiserEmail}</span>
                  </a>
                ) : (
                  <p className="mt-1 font-mono text-sm tracking-[0.12em] text-[#A8A8B2]">
                    TBA — EMAIL TO BE ANNOUNCED
                  </p>
                )}
              </div>

              <div className="py-4">
                <p className="font-hud text-xs text-[#A8A8B2]">SOCIAL CHANNELS</p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {SITE_CONFIG.contact.socials.map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#34343C] bg-[#101014] px-3 py-2.5 font-mono text-xs text-[#E7E7EA] hover:border-[#FF4655]"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <div
                        key={item.label}
                        className="flex items-center justify-between border border-[#34343C] bg-[#101014] px-3 py-2.5"
                      >
                        <span className="font-mono text-xs text-[#E7E7EA]">{item.label}</span>
                        <span className="font-mono text-xs text-[#A8A8B2]">{item.handle}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal variant="right" delay={200} className="lg:col-span-7">
            <div className="chamfer-lg border border-[#34343C] bg-[#101014] p-6 sm:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#34343C] pb-4">
                <span className="font-hud text-xs text-[#E7E7EA]">
                  CONTACT FORM
                </span>
                <span className="font-mono text-xs tracking-[0.12em] text-[#A8A8B2] uppercase">
                  {FORM_ENDPOINT ? 'ENDPOINT CONNECTED' : 'MAILTO FALLBACK'}
                </span>
              </div>

              {status === 'success' ? (
                <div
                  role="status"
                  className="chamfer-sm border border-[#7CFF4F]/60 bg-[#17171D] p-6"
                >
                  <div className="flex items-center gap-3 text-[#7CFF4F]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="font-mono text-sm font-semibold tracking-[0.14em] uppercase">
                      TRANSMISSION RECEIVED
                    </p>
                  </div>
                  <p className="mt-3 text-base text-[#E7E7EA]">
                    Your message has been sent to the VANGUARD 1.0 organisers.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resetForm}
                    className="mt-5"
                  >
                    SEND ANOTHER MESSAGE
                  </Button>
                </div>
              ) : status === 'mailto' ? (
                <div
                  role="status"
                  className="chamfer-sm border border-[#36D6E7]/60 bg-[#17171D] p-6"
                >
                  <div className="flex items-center gap-3 text-[#36D6E7]">
                    <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="font-mono text-sm font-semibold tracking-[0.14em] uppercase">
                      MAILTO DISPATCH READY
                    </p>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#E7E7EA]">
                    {organiserEmail
                      ? `Form endpoint is not configured yet. Open your mail client to send this prefilled message to ${organiserEmail}.`
                      : 'Form endpoint and organiser email address are pending configuration. Open the prefilled draft in your mail client or check back once the address is published.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button as="a" href={buildMailtoHref()} variant="primary" size="sm">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>OPEN IN MAIL CLIENT</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={resetForm}
                    >
                      EDIT MESSAGE
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-[#FF4655] bg-[#17171D] p-4 text-base text-[#E7E7EA]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6E7A]" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-hud mb-2 block text-xs text-[#A8A8B2]"
                      >
                        NAME <span className="text-[#FF6E7A]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className="w-full border border-[#34343C] bg-[#17171D] px-4 py-3 text-base text-[#E7E7EA] placeholder-[#A8A8B2] focus:border-[#FF4655] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 font-mono text-xs text-[#FF6E7A]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-hud mb-2 block text-xs text-[#A8A8B2]"
                      >
                        EMAIL <span className="text-[#FF6E7A]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@domain.com"
                        className="w-full border border-[#34343C] bg-[#17171D] px-4 py-3 text-base text-[#E7E7EA] placeholder-[#A8A8B2] focus:border-[#FF4655] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 font-mono text-xs text-[#FF6E7A]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-squad"
                      className="font-hud mb-2 block text-xs text-[#A8A8B2]"
                    >
                      SQUAD / ORGANISATION (OPTIONAL)
                    </label>
                    <input
                      id="contact-squad"
                      name="squad"
                      type="text"
                      value={form.squad}
                      onChange={handleChange('squad')}
                      placeholder="College, company, or team name"
                      className="w-full border border-[#34343C] bg-[#17171D] px-4 py-3 text-base text-[#E7E7EA] placeholder-[#A8A8B2] focus:border-[#FF4655] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-hud mb-2 block text-xs text-[#A8A8B2]"
                    >
                      MESSAGE <span className="text-[#FF6E7A]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Write your message..."
                      className="w-full border border-[#34343C] bg-[#17171D] px-4 py-3 text-base text-[#E7E7EA] placeholder-[#A8A8B2] focus:border-[#FF4655] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 font-mono text-xs text-[#FF6E7A]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-xs text-[#A8A8B2]">
                      {FORM_ENDPOINT
                        ? 'Direct submission enabled.'
                        : 'No endpoint configured — uses mailto fallback.'}
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={status === 'loading'}
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {status === 'loading' ? 'SENDING…' : 'TRANSMIT MESSAGE'}
                      </span>
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
