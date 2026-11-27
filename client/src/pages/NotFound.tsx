import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function NotFound() {
  const { messages } = useLanguage();

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-margin-desktop text-center">
      <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">404</span>
      <h1 className="font-editorial text-[clamp(2.5rem,7vw,5rem)] leading-none text-on-background">
        {messages.pageNotFound.heading}
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant">
        {messages.pageNotFound.text}
      </p>
      <Link
        to="/"
        className="mt-4 inline-flex min-h-11 items-center border-b border-primary pb-1 font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary"
      >
        {messages.pageNotFound.back}
      </Link>
    </section>
  );
}
