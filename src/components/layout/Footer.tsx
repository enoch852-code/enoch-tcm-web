import { Link } from 'react-router-dom';
import { siteConfig } from '@/content/site';

export function Footer() {
  return (
    <footer className="border-t border-border bg-rice pt-12 pb-24 md:py-14">
      <div className="mx-auto max-w-content px-4 text-center sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-serif text-xl font-semibold tracking-[0.1em] text-ink hover:text-goji transition-colors"
        >
          {siteConfig.siteName}
        </Link>
        <p className="mt-1 text-[11px] font-medium tracking-[0.26em] text-ink-soft">
          {siteConfig.siteNameEn}
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          {siteConfig.practitionerTitle}
        </p>

        <nav
          aria-label="頁尾導航"
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px]"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-ink-muted hover:text-goji transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact/"
            className="font-medium text-goji hover:text-goji-hover transition-colors"
          >
            預約・聯絡
          </Link>
        </nav>

        <div className="mx-auto my-7 h-[1px] max-w-md bg-border" aria-hidden="true" />

        <p className="mx-auto max-w-2xl text-sm text-ink-soft">
          {siteConfig.disclaimers.footer}
        </p>
        <p className="mt-3 text-xs text-ink-soft">
          © {new Date().getFullYear()} {siteConfig.copyrightName} ・ {siteConfig.domain}
        </p>
      </div>
    </footer>
  );
}
