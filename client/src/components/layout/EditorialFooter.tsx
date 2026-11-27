import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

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
    <footer className="relative w-full border-t border-white/10 bg-surface-container-lowest px-margin-desktop pb-stack-md pt-stack-lg">
      <div className="mx-auto flex max-w-container-max flex-col gap-stack-lg">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-7">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {messages.editorial.closerKicker}
            </span>
            <h2 className="font-editorial text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] text-on-background">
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
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline sm:flex-row sm:justify-between">
          <span>© 2026 Mai Tiến Dũng. {messages.footer.rights.toUpperCase()}</span>
          <span>{messages.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
