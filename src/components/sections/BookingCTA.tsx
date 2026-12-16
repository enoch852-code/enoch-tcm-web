import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';

export interface BookingCTAProps {
  contextLabel?: string;
}

export function BookingCTA({ contextLabel = 'APPOINTMENT' }: BookingCTAProps) {
  return (
    <section
      aria-labelledby="booking-cta-heading"
      className="border-t border-border bg-canvas py-14 md:py-16"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
              {contextLabel}
            </p>
            <h2
              id="booking-cta-heading"
              className="mt-2 font-serif text-2xl font-semibold text-ink md:text-[2rem]"
            >
              {siteConfig.clinic.name}（{siteConfig.clinic.district}）
            </h2>
            <p className="mt-3 text-[16.5px] text-ink-muted">
              {siteConfig.clinic.address} ・ {siteConfig.clinic.hours}
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {siteConfig.disclaimers.footer}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Button
              to={siteConfig.clinic.whatsappHref}
              size="lg"
              className="w-full sm:w-auto sm:min-w-[196px]"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  location: 'booking_cta_section',
                  target_path: siteConfig.clinic.whatsappHref,
                })
              }
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp 預約查詢
            </Button>

            <Button
              to="/contact/"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[168px]"
              onClick={() =>
                trackEvent('booking_cta_click', {
                  location: 'booking_cta_contact_link',
                  target_path: '/contact/',
                })
              }
            >
              到診與準備指引
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
