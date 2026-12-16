import { CalendarCheck } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="border-t border-border bg-canvas px-4 pb-6 pt-3 lg:hidden"
    >
      <nav aria-label="手機主導航" className="flex flex-col divide-y divide-border/50">
        {siteConfig.navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex min-h-[48px] items-center justify-between px-2 text-[17px] font-medium transition-colors',
                isActive ? 'text-goji' : 'text-ink hover:text-goji',
              )
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="pt-4">
          <Button
            to={siteConfig.ctaNav.to}
            className="w-full"
            onClick={() => {
              trackEvent('booking_cta_click', {
                location: 'mobile_drawer',
                target_path: siteConfig.ctaNav.to,
              });
              onClose();
            }}
          >
            {siteConfig.ctaNav.label}診症
          </Button>
        </div>
      </nav>
    </div>
  );
}

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-canvas px-4 py-2.5 md:hidden"
      role="region"
      aria-label="快速預約列"
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        <Button
          to={siteConfig.clinic.bookingHref}
          size="md"
          className="flex-1 text-[16px]"
          onClick={() =>
            trackEvent('booking_cta_click', {
              location: 'mobile_sticky_bar',
              target_path: siteConfig.clinic.bookingHref,
            })
          }
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          預約診症
        </Button>
      </div>
    </div>
  );
}
