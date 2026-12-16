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
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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

      {/* 實心純白背景，避免滾動時下方文字穿透重影 */}
      <header className="sticky top-0 z-40 border-b border-border bg-canvas">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          {/* 第一層：對稱置中品牌＋右方預約按鈕 */}
          <div className="relative flex h-16 items-center justify-between lg:h-[70px] lg:justify-center">
            <Link
              to="/"
              className="flex flex-col lg:items-center lg:text-center"
              aria-label="黃歷恒中醫師主頁"
            >
              <span className="font-serif text-xl font-semibold tracking-[0.1em] text-ink sm:text-2xl">
                {siteConfig.siteName}
              </span>
              <span className="text-[11px] font-medium tracking-[0.26em] text-ink-soft">
                {siteConfig.siteNameEn}
              </span>
            </Link>

            <div className="hidden lg:absolute lg:right-0 lg:block">
              <Button
                to={siteConfig.ctaNav.to}
                size="md"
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

          {/* 第二層：桌面置中簡化主導航 */}
          <nav
            aria-label="主導航"
            className="hidden border-t border-border/70 py-2.5 lg:flex lg:items-center lg:justify-center lg:gap-8"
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
