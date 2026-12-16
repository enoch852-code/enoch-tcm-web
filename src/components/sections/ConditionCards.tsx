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
        {/* 編輯式左右橫向標題配理念句 */}
        <div className="grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="conditions-heading"
              eyebrow="CLINICAL FOCUS"
              title="四大臨床方向"
              align="left"
            />
          </div>
          <p className="text-[17px] leading-[1.85] text-ink-muted lg:col-span-7">
            {practitioner.philosophyLead}
          </p>
        </div>

        {/* 四欄幼線分隔＋hover 狀態，標題視覺重量拉勻 */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
          {conditionSummaries.map((item) => (
            <Link
              key={item.slug}
              to={item.path}
              onClick={() =>
                trackEvent('condition_card_click', {
                  location: 'home_conditions',
                  label: item.title,
                  target_path: item.path,
                })
              }
              className="group flex flex-col justify-between border-t border-border pt-6 transition-colors hover:border-goji sm:border-t lg:border-t-0 lg:px-7 lg:py-2 first:lg:pl-0 last:lg:pr-0"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-goji">
                    {item.order}
                  </span>
                  <span
                    className="h-[1px] w-6 bg-gold transition-all duration-150 group-hover:w-10 group-hover:bg-goji"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-[21px] font-semibold tracking-wide text-ink transition-colors group-hover:text-goji">
                  {item.title}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.8] text-ink-muted">
                  {item.cardSummary}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-goji">
                <span>{item.cardActionLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
