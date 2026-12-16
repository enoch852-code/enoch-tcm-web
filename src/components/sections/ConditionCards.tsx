import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { conditionSummaries } from '@/content/conditions';
import { practitioner } from '@/content/practitioner';
import { trackEvent } from '@/lib/analytics';

export function ConditionCards() {
  return (
    <section
      aria-labelledby="conditions-heading"
      className="bg-canvas py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        {/* 置中理念句一段 */}
        <p className="mx-auto max-w-2xl text-center text-[18px] leading-[1.9] text-ink">
          {practitioner.philosophyLead}
        </p>

        <div className="mx-auto my-12 h-[1px] w-16 bg-gold" aria-hidden="true" />

        <SectionHeading
          headingId="conditions-heading"
          eyebrow="診療範疇"
          title="四大臨床方向"
          align="center"
        />

        {/* 四欄等寬結構，簡潔細線與編號，不用大塊卡片邊框 */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {conditionSummaries.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between border-t border-gold/60 pt-5"
            >
              <div>
                <span className="text-sm font-semibold tracking-widest text-goji">
                  {item.order}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.8] text-ink-muted">
                  {item.cardSummary}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={item.path}
                  onClick={() =>
                    trackEvent('condition_card_click', {
                      location: 'home_conditions',
                      label: item.title,
                      target_path: item.path,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-goji hover:text-goji-hover transition-colors"
                >
                  <span>{item.cardActionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
