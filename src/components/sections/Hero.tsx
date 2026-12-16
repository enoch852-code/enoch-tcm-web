import { Button } from '@/components/ui/Button';
import { practitioner } from '@/content/practitioner';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-paper py-12 md:py-16 lg:py-[4.5rem]"
    >
      <div className="mx-auto max-w-content px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft sm:text-xs">
          ENOCH WONG TCM ・ {practitioner.academicBadge}
        </p>

        <h1
          id="hero-heading"
          className="mx-auto mt-5 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.3] text-ink sm:text-[2.75rem] lg:text-[3.125rem]"
        >
          先正骨，後通絡，
          <br className="sm:hidden" />
          再養氣血。
        </h1>

        {/* 幼金道路／經絡線視覺記號 */}
        <div className="mx-auto my-6 flex max-w-xs items-center justify-center" aria-hidden="true">
          <svg className="h-4 w-56" viewBox="0 0 224 16" fill="none">
            <path
              d="M4 8 H78 C92 8, 96 3, 112 3 C128 3, 132 8, 146 8 H220"
              stroke="#B99B6B"
              strokeWidth="1.2"
            />
            <circle cx="112" cy="3" r="2.5" fill="#7E3327" />
          </svg>
        </div>

        <p className="mx-auto max-w-2xl text-[17px] leading-[1.85] text-ink-muted md:text-[18px]">
          {practitioner.heroSubtitle}
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button
            to={siteConfig.clinic.bookingHref}
            size="lg"
            className="w-full sm:w-auto sm:min-w-[168px]"
            onClick={() =>
              trackEvent('booking_cta_click', {
                location: 'home_hero',
                target_path: siteConfig.clinic.bookingHref,
              })
            }
          >
            {practitioner.heroPrimaryCta}
          </Button>

          <Button
            to="/method/"
            variant="outline"
            size="lg"
            className="w-full bg-canvas sm:w-auto sm:min-w-[168px]"
          >
            {practitioner.heroSecondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
