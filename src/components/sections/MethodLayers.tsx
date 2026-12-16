import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { practitioner } from '@/content/practitioner';

function StepSymbol({ index }: { index: number }) {
  // 每個步驟一個極簡幾何幼線標誌（結構框架 → 暢通道路 → 充實氣血 → 平衡繁榮）
  if (index === 0) {
    return (
      <svg className="h-7 w-7 text-ink" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M7 26V8M25 26V8M5 13H27M11 26V13M21 26V13" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="h-7 w-7 text-ink" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 16H28M12 9L19 16L12 23" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg className="h-7 w-7 text-ink" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="16" r="3" fill="#7E3327" />
      </svg>
    );
  }
  return (
    <svg className="h-7 w-7 text-ink" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 16H26M16 6V26" stroke="#B99B6B" strokeWidth="1.2" />
    </svg>
  );
}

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

        {/* 四步橫向步驟圖（全站視覺記憶點） */}
        <div className="relative mt-16">
          {/* 桌面橫向幼線道路軸 */}
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-[1px] bg-gold lg:block"
            aria-hidden="true"
          />
          {/* 手機直向幼線 */}
          <div
            className="pointer-events-none absolute bottom-10 left-7 top-7 w-[1px] bg-gold lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {cityMethod.steps.map((step, idx) => (
              <li
                key={step.stepNumber}
                className="relative pl-16 lg:flex lg:flex-col lg:items-center lg:pl-0 lg:text-center"
              >
                <div className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-canvas lg:static lg:mb-6">
                  <StepSymbol index={idx} />
                </div>

                <span className="text-xs font-semibold tracking-[0.2em] text-goji">
                  {step.stepNumber} ・ {step.cityStage}
                </span>

                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {step.tcmAction}
                </h3>

                <p className="mt-2.5 text-[16px] leading-[1.8] text-ink-muted">
                  {step.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 text-center">
          <p className="text-[15.5px] text-ink-soft">
            {cityMethod.sequenceNote}
          </p>
          <div className="mt-5">
            <Link
              to="/method/"
              className="inline-flex items-center gap-1.5 text-[16px] font-medium text-goji hover:text-goji-hover transition-colors"
            >
              <span>了解三層判斷與首次診症流程</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
