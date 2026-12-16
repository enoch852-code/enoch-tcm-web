import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';

export interface BookingCTAProps {
  contextLabel?: string;
}

export function BookingCTA({ contextLabel = '預約診症' }: BookingCTAProps) {
  return (
    <section
      aria-labelledby="booking-cta-heading"
      className="border-t border-border bg-canvas py-16 md:py-20"
    >
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.2em] text-ink-soft">
          {contextLabel}
        </p>
        <h2
          id="booking-cta-heading"
          className="mt-3 text-2xl font-semibold text-ink md:text-[2rem]"
        >
          {siteConfig.clinic.name}（{siteConfig.clinic.district}）
        </h2>

        <p className="mt-4 text-[17px] text-ink-muted">
          {siteConfig.clinic.address} ・ {siteConfig.clinic.hours}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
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

        <p className="mt-8 text-sm text-ink-soft">
          {siteConfig.disclaimers.footer}
        </p>
      </div>
    </section>
  );
}
