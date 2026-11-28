import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { ContactMessageInput } from '@shared/index';
import Reveal from '../components/common/Reveal';
import TiltCard from '../components/editorial/TiltCard';
import { useLanguage } from '../i18n/LanguageContext';
import type { Messages } from '../i18n/translations';

const INITIAL_FORM: ContactMessageInput = { name: '', email: '', message: '' };
const PORTFOLIO_EMAIL = 'mtdung240205@gmail.com';

function buildGmailComposeUrl(messages: Messages, form: ContactMessageInput): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PORTFOLIO_EMAIL,
    su: messages.contact.gmailSubject(form.name),
    body: form.message,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function Contact() {
  const { messages } = useLanguage();
  const [form, setForm] = useState<ContactMessageInput>(INITIAL_FORM);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const setField = (field: keyof ContactMessageInput, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const gmailComposeHref = useMemo(() => buildGmailComposeUrl(messages, form), [messages, form]);

  useEffect(() => {
    if (!confirmOpen) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setConfirmOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [confirmOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    window.open(gmailComposeHref, '_blank', 'noopener,noreferrer');
    setConfirmOpen(false);
    setForm(INITIAL_FORM);
  };

  const socialLinks = [
    {
      name: messages.contact.github,
      detail: 'github.com/NembieIT',
      href: 'https://github.com/NembieIT',
    },
    {
      name: messages.contact.linkedin,
      detail: 'linkedin.com/in/tien-dung-mai',
      href: 'https://www.linkedin.com/in/tien-dung-mai-aa506235a/',
    },
    { name: 'Zalo', detail: '0382514371', href: 'https://zalo.me/0382514371' },
    { name: messages.contact.email, detail: PORTFOLIO_EMAIL, href: `mailto:${PORTFOLIO_EMAIL}` },
  ];

  return (
    <div className="relative w-full bg-background">
      <section className="px-margin-desktop pb-stack-xl pt-stack-xl">
        <div className="mx-auto max-w-container-max">
          <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-4 font-label-sm text-label-sm uppercase tracking-[0.22em] text-on-surface-variant">
            <span>◆ {messages.editorial.closerKicker}</span>
            <span>{messages.editorial.issue}</span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="font-editorial text-[clamp(3.2rem,10vw,9rem)] font-medium uppercase leading-[0.86] tracking-[-0.04em] text-on-background">
              {messages.contact.heading}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {messages.contact.description}
            </p>
          </Reveal>

          <div className="mt-stack-lg grid grid-cols-1 gap-stack-lg lg:grid-cols-12">
            <div className="flex flex-col gap-stack-md lg:col-span-5">
              <Reveal className="flex flex-col gap-5 border-t-2 border-primary pt-6">
                <span className="font-label-sm text-label-sm uppercase tracking-[0.22em] text-primary">
                  ◆ {messages.editorial.nowBuilding}
                </span>
                <p className="font-editorial text-headline-lg text-on-background">
                  {messages.editorial.nowBuildingText}
                </p>
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse motion-reduce:animate-none"
                  />
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    {messages.editorial.availability}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={100} className="flex flex-col gap-4 border-t border-black/15 pt-6">
                <span className="font-label-sm text-label-sm uppercase tracking-[0.22em] text-on-surface-variant">
                  {messages.contact.localTime}
                </span>
                <HoChiMinhClock />
              </Reveal>
              <Reveal delay={180} className="flex flex-col gap-4 border-t border-black/15 pt-6">
                <span className="font-label-sm text-label-sm uppercase tracking-[0.22em] text-on-surface-variant">
                  {messages.contact.direct}
                </span>
                {socialLinks.map(({ name, detail, href }) => (
                  <a
                    key={name}
                    href={href}
                    {...(href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group flex min-h-11 items-center justify-between gap-4 border-b border-black/10 pb-3 transition-colors duration-300 hover:border-primary"
                  >
                    <span className="font-body-lg text-body-lg text-on-surface transition-colors duration-300 group-hover:text-primary">
                      {name}
                    </span>
                    <span className="font-code-md text-code-md text-on-surface-variant transition-colors group-hover:text-primary">
                      {detail}
                    </span>
                  </a>
                ))}
              </Reveal>
            </div>

            <Reveal delay={120} className="ornament-corners lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-10 border border-black/15 bg-surface p-gutter shadow-sm md:p-stack-md"
              >
                <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">
                  01 / {messages.contact.messageLabel}
                </span>
                <FloatingField
                  id="name"
                  label={messages.contact.nameLabel}
                  placeholder={messages.contact.namePlaceholder}
                  value={form.name}
                  onChange={(value) => setField('name', value)}
                  type="text"
                />
                <FloatingField
                  id="email"
                  label={messages.contact.emailLabel}
                  placeholder={messages.contact.emailPlaceholder}
                  value={form.email}
                  onChange={(value) => setField('email', value)}
                  type="email"
                />
                <FloatingField
                  id="message"
                  label={messages.contact.messageLabel}
                  placeholder={messages.contact.messagePlaceholder}
                  value={form.message}
                  onChange={(value) => setField('message', value)}
                  multiline
                />
                <button
                  type="submit"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-8 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7A2518]"
                >
                  {messages.contact.submit}
                  <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1">
                    send
                  </span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-surface-container px-margin-desktop py-stack-lg">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter md:grid-cols-2 md:items-center">
          <Reveal className="flex flex-col gap-5">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              ◆ {messages.editorial.fieldOffice}
            </span>
            <h2 className="font-editorial text-[clamp(2.25rem,5vw,4rem)] leading-none text-on-background">
              Cần Thơ
            </h2>
            <p className="max-w-sm font-body-lg text-body-lg text-on-surface-variant">
              {messages.editorial.locationNote}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <TiltCard className="ornament-corners relative min-h-[320px] overflow-hidden border border-black/15 bg-surface shadow-sm">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(var(--color-outline-variant)_1px,transparent_1px),linear-gradient(90deg,var(--color-outline-variant)_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
              />
              <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center gap-6 p-gutter text-center">
                <span className="font-editorial text-display-lg text-on-background">10.0452° N</span>
                <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] text-on-surface-variant">
                  105.7469° E · ICT · UTC+7
                </span>
                <div className="flex items-center gap-2 border border-secondary/40 bg-background/90 px-4 py-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-primary animate-pulse motion-reduce:animate-none"
                  />
                  <span className="font-label-sm text-label-sm text-on-surface">ICT</span>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {confirmOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gmail-confirm-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-margin-desktop"
        >
          <button
            type="button"
            aria-label={messages.contact.cancel}
            onClick={() => setConfirmOpen(false)}
            className="absolute inset-0 bg-[#1A1008]/55 backdrop-blur-sm animate-[fade-in_0.25s_ease-out]"
          />
          <div className="relative w-full max-w-md border border-black/15 bg-surface p-stack-md shadow-2xl animate-[modal-in_0.25s_ease-out]">
            <div className="mb-gutter flex flex-col items-center gap-5 text-center">
              <span className="flex h-14 w-14 items-center justify-center bg-primary/10">
                <span className="material-symbols-outlined text-[28px] text-primary">
                  forward_to_inbox
                </span>
              </span>
              <h2
                id="gmail-confirm-title"
                className="font-editorial text-headline-lg text-on-surface"
              >
                {messages.contact.gmailConfirmTitle}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {messages.contact.gmailConfirmText}
              </p>
            </div>
            <div className="mb-gutter max-h-40 overflow-y-auto border border-black/10 bg-surface-container-low p-gutter">
              <span className="mb-2 block font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                {messages.contact.messageLabel}
              </span>
              <p className="whitespace-pre-wrap break-words font-body-md text-body-md text-on-surface">
                {form.message}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-11 border border-outline-variant px-6 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant transition-colors duration-300 hover:border-on-surface hover:text-on-surface"
              >
                {messages.contact.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                autoFocus
                className="inline-flex min-h-11 items-center gap-2 bg-primary px-6 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-primary transition-transform duration-300 hover:translate-x-1"
              >
                {messages.contact.confirmOpen}
                <span className="material-symbols-outlined text-base">arrow_outward</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

type FloatingFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email';
  multiline?: boolean;
};

function FloatingField({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  multiline = false,
}: FloatingFieldProps) {
  const fieldClasses =
    'peer w-full min-h-12 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface focus:outline-none focus:border-primary transition-colors placeholder-transparent';

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          className={`${fieldClasses} resize-none`}
          placeholder={placeholder}
          required
          rows={4}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          className={fieldClasses}
          placeholder={placeholder}
          required
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-4 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant transition-all peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-primary peer-valid:-top-3 peer-valid:text-[10px] peer-valid:text-primary"
      >
        {label}
      </label>
    </div>
  );
}

function HoChiMinhClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  const time = now.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return <span className="font-code-md text-code-md text-primary">{time} ICT</span>;
}
