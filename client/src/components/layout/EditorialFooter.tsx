import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

function GoldDivider() {
  return (
    <div className="flex items-center gap-4 mb-stack-lg">
      <svg className="flex-1 h-px" aria-hidden="true">
        <defs>
          <linearGradient id="divider-left" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A7230" stopOpacity="0" />
            <stop offset="100%" stopColor="#9A7230" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <line x1="0" y1="0" x2="100%" y2="0" stroke="url(#divider-left)" strokeWidth="1" />
      </svg>
      <span className="text-secondary text-sm select-none">◆</span>
      <svg className="flex-1 h-px" aria-hidden="true">
        <defs>
          <linearGradient id="divider-right" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A7230" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9A7230" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="0" x2="100%" y2="0" stroke="url(#divider-right)" strokeWidth="1" />
      </svg>
    </div>
  );
}

export default function EditorialFooter() {
  const { messages } = useLanguage();

  const links = [
    { label: messages.contact.github, href: 'https://github.com/NembieIT', external: true },
    {
      label: messages.contact.linkedin,
      href: 'https://www.linkedin.com/in/tien-dung-mai-aa506235a/',
      external: true,
    },
    { label: 'Zalo', href: 'https://zalo.me/0382514371', external: true },
    { label: messages.contact.email, href: 'mailto:mtdung240205@gmail.com', external: false },
  ];

  return (
    <footer className="relative w-full bg-surface-container px-margin-desktop pb-stack-md pt-stack-lg">
      <div className="mx-auto flex max-w-container-max flex-col gap-stack-lg">
        <GoldDivider />
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-7">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {messages.editorial.closerKicker}
            </span>
            <h2 className="font-editorial text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] text-on-surface">
              {messages.footer.heading}
              <br />
              <span className="italic text-primary">{messages.footer.headingAccent}</span>
            </h2>
          </div>
          <nav className="flex flex-col gap-3 md:col-span-3" aria-label={messages.nav.home}>
            <Link className="footer-link" to="/">
              {messages.nav.home}
            </Link>
            <Link className="footer-link" to="/work">
              {messages.nav.work}
            </Link>
            <Link className="footer-link" to="/about">
              {messages.nav.about}
            </Link>
            <Link className="footer-link" to="/contact">
              {messages.nav.contact}
            </Link>
          </nav>
          <div className="flex flex-col gap-3 md:col-span-2">
            {links.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                className="footer-link"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-black/10 pt-6 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface-variant sm:flex-row sm:justify-between">
          <span>© 2026 Mai Tiến Dũng. {messages.footer.rights.toUpperCase()}</span>
          <span>{messages.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
