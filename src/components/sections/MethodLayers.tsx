import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { practitioner } from '@/content/practitioner';
import { cn } from '@/lib/utils';

export function MethodLayers() {
  const { cityMethod } = practitioner;

  return (
    <section
      aria-labelledby="method-heading"
      className="border-t border-border bg-canvas py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="method-heading"
          eyebrow={cityMethod.eyebrow}
          title={cityMethod.heading}
          align="center"
        />

        {/* 編號道路圖：放大雙環節點＋宋體步驟編號＋金線流向指示 */}
        <div className="relative mt-14">
          {/* 桌面橫向主道路線 */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-[1px] bg-gold lg:block"
            aria-hidden="true"
          />
          {/* 手機直向主道路線 */}
          <div
            className="pointer-events-none absolute bottom-12 left-7 top-7 w-[1px] bg-gold lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {cityMethod.steps.map((step, idx) => {
              const isFinalStep = idx === cityMethod.steps.length - 1;
              return (
                <li
                  key={step.stepNumber}
                  className="relative pl-[4.75rem] lg:flex lg:flex-col lg:items-center lg:pl-0 lg:text-center"
                >
                  {/* 桌面步驟之間道路箭頭 */}
                  {!isFinalStep && (
                    <span
                      className="pointer-events-none absolute -right-4 top-[1.35rem] z-10 hidden h-5 w-5 items-center justify-center bg-canvas text-gold lg:flex"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  )}

                  {/* 編號道路節點 */}
                  <div
                    className={cn(
                      'absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border p-1 bg-canvas lg:static lg:mb-6 lg:h-16 lg:w-16',
                      isFinalStep ? 'border-goji/70' : 'border-gold',
                    )}
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        'flex h-full w-full items-center justify-center rounded-full border font-serif text-lg font-semibold tracking-wider lg:text-xl',
                        isFinalStep
                          ? 'border-goji/30 bg-goji-tint text-goji'
                          : 'border-gold/40 bg-paper text-ink',
                      )}
                    >
                      {step.stepNumber}
                    </div>
                  </div>

                  <span className="text-xs font-semibold tracking-[0.2em] text-goji">
                    {step.cityStage}
                  </span>

                  <h3 className="mt-1.5 text-[19px] font-semibold text-ink">
                    {step.tcmAction}
                  </h3>

                  <p className="mt-2.5 text-[16px] leading-[1.8] text-ink-muted">
                    {step.summary}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[15.5px] text-ink-soft">
            {cityMethod.sequenceNote}
          </p>
          <Link
            to="/method/"
            className="inline-flex shrink-0 items-center gap-1.5 text-[15.5px] font-medium text-goji hover:text-goji-hover transition-colors"
          >
            <span>了解三層判斷與首次診症流程</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
