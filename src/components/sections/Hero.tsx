import { Button } from '@/components/ui/Button';
import { practitioner } from '@/content/practitioner';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-espresso py-20 text-white md:py-28"
    >
      {/* 極低調城市道路／經絡幼線意象，不用圖庫照片 */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 1200 500"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-60 250 H1260 M600 -20 V520 M0 120 H1200 M0 380 H1200"
          stroke="#B99B6B"
          strokeWidth="0.8"
        />
        <circle cx="600" cy="250" r="140" stroke="#B99B6B" strokeWidth="0.8" />
        <circle cx="600" cy="250" r="260" stroke="#B99B6B" strokeWidth="0.6" />
        <path
          d="M220 250 C340 160, 460 160, 600 250 C740 340, 860 340, 980 250"
          stroke="#B99B6B"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-content px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.22em] text-white/75 sm:text-sm">
          {practitioner.academicBadge}
        </p>

        <h1
          id="hero-heading"
          className="mx-auto mt-6 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.3] text-white sm:text-5xl md:text-[3.25rem]"
        >
          先正骨，後通絡，
          <br className="sm:hidden" />
          再養氣血。
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-[1.85] text-white/85 md:text-[18px]">
          {practitioner.heroSubtitle}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
            variant="outlineLight"
            size="lg"
            className="w-full sm:w-auto sm:min-w-[168px]"
          >
            {practitioner.heroSecondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
