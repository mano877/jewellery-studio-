import { useState, type FormEvent, type ReactNode } from 'react';
import { CalendarClock, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../config/site';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { Button } from '../components/ui';
import { WhatsAppEnquiryButton } from '../components/WhatsApp';

const enquiryTypes = ['Private appointment', 'Bespoke commission', 'Engagement & bridal', 'Product enquiry', 'Aftercare & repairs'];

interface FormValues {
  name: string;
  email: string;
  type: string;
  message: string;
}
type Errors = Partial<Record<keyof FormValues, string>>;

export function validateContact(v: FormValues): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[11px] font-medium tracking-[0.2em] uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[13px] text-[#9b2c2c]">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (error?: string) =>
  `w-full border bg-pearl px-4 py-3 text-[15px] transition-colors placeholder:text-stone/60 focus:border-ink focus:outline-none ${
    error ? 'border-[#9b2c2c]' : 'border-line'
  }`;

function ContactForm() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', type: enquiryTypes[0], message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center bg-pearl p-8 sm:p-12">
        <p className="eyebrow text-gold-deep">Thank you, {values.name.split(' ')[0]}</p>
        <h3 className="mt-4 text-4xl">Your message is ready</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-stone">
          In a live store, an advisor would reply within one working day. This is a demo website, so your message has not
          been sent and your details stay in your browser.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6 bg-pearl p-6 sm:grid-cols-2 sm:p-10">
      <Field id="contact-name" label="Full name" error={errors.name}>
        <input
          id="contact-name"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={inputClass(errors.name)}
        />
      </Field>
      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={inputClass(errors.email)}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field id="contact-type" label="Nature of enquiry">
          <select id="contact-type" value={values.type} onChange={set('type')} className={inputClass()}>
            {enquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="contact-message" label="Message" error={errors.message}>
          <textarea
            id="contact-message"
            rows={5}
            value={values.message}
            onChange={set('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            placeholder="Tell us what you have in mind…"
            className={`${inputClass(errors.message)} resize-y`}
          />
        </Field>
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-stone">Demo form. Submissions are not sent anywhere.</p>
        <Button type="submit">Send message</Button>
      </div>
    </form>
  );
}

export function ContactPage() {
  usePageTitle('Contact & appointments');
  const details = [
    { icon: MapPin, title: 'Visit us', lines: site.address },
    { icon: Phone, title: 'Telephone', lines: [site.phoneDisplay] },
    { icon: Mail, title: 'Email', lines: [site.email] },
    { icon: CalendarClock, title: 'Opening hours', lines: site.hours.map((h) => `${h.days}: ${h.time}`) },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        intro="Book a private appointment, begin a bespoke commission, or ask us anything. Our advisors respond within one working day."
      />
      <section className="container-luxe grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <Reveal>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {details.map((d) => (
              <li key={d.title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/60 text-gold-deep">
                  <d.icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
                </span>
                <div>
                  <h2 className="font-display text-2xl">{d.title}</h2>
                  {d.lines.map((l) => (
                    <p key={l} className="text-[14px] leading-relaxed text-stone">
                      {l}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t border-line pt-8">
            <p className="font-display text-2xl">Prefer to chat?</p>
            <p className="mt-2 mb-5 text-[14px] text-stone">Message an advisor directly on WhatsApp.</p>
            <WhatsAppEnquiryButton message="Hello, I have a question for an advisor." variant="primary" className="w-full sm:w-auto">
              Chat on WhatsApp
            </WhatsAppEnquiryButton>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
