import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MobileNavDrawer, MobileStickyBar } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-goji focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        跳至主要內容
      </a>

      {/* 實心純白固定頁首，滾動時收窄高度並避免下方文字重影 */}
      <header
        className={cn(
          'sticky top-0 z-40 border-b border-border bg-canvas transition-[box-shadow] duration-150',
          isScrolled && 'shadow-[0_2px_12px_-6px_rgba(33,25,22,0.12)]',
        )}
      >
        <div
          className={cn(
            'mx-auto flex max-w-content items-center justify-between gap-6 px-4 transition-[height] duration-150 sm:px-6 lg:px-8',
            isScrolled ? 'h-14' : 'h-16 md:h-[68px]',
          )}
        >
          <Link
            to="/"
            className="flex shrink-0 flex-col leading-tight"
            aria-label="黃歷恒中醫師主頁"
          >
            <span
              className={cn(
                'font-serif font-semibold tracking-[0.08em] text-ink transition-all duration-150',
                isScrolled ? 'text-lg' : 'text-[19px] sm:text-xl',
              )}
            >
              {siteConfig.siteName}
            </span>
            <span className="text-[10px] font-medium tracking-[0.24em] text-ink-soft">
              {siteConfig.siteNameEn}
            </span>
          </Link>

          <nav
            aria-label="主導航"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {siteConfig.navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap py-1 text-[15px] font-medium tracking-wider transition-colors',
                    isActive
                      ? 'text-goji underline decoration-goji/75 decoration-1 underline-offset-[6px]'
                      : 'text-ink-muted hover:text-ink',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Button
                to={siteConfig.ctaNav.to}
                size="md"
                className={cn(isScrolled && 'min-h-[38px] py-1.5')}
                onClick={() =>
                  trackEvent('booking_cta_click', {
                    location: 'header_desktop',
                    target_path: siteConfig.ctaNav.to,
                  })
                }
              >
                {siteConfig.ctaNav.label}
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink hover:text-goji lg:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? '關閉導航選單' : '開啟導航選單'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
      </header>

      <MobileStickyBar />
    </>
  );
}
