import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { practitioner } from '@/content/practitioner';

export function AboutSummary() {
  return (
    <section
      aria-labelledby="about-summary-heading"
      className="border-y border-border bg-rice py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        {/* 左右對稱兩欄等高 */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <div className="lg:col-span-5">
            <MediaPlaceholder
              asset={practitioner.heroPortrait}
              tone="stone"
              className="h-full min-h-[340px]"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-ink-soft">
                關於黃醫師
              </p>
              <h2
                id="about-summary-heading"
                className="mt-2.5 text-2xl font-semibold text-ink md:text-[2rem]"
              >
                {practitioner.nameZh}{' '}
                <span className="ml-1 text-base font-normal tracking-wider text-ink-soft">
                  {practitioner.nameEn}
                </span>
              </h2>

              <p className="mt-4 text-[16.5px] leading-[1.85] text-ink-muted">
                {practitioner.aboutShortBio}
              </p>

              <ul className="mt-7 grid gap-x-8 gap-y-2.5 border-t border-border pt-6 text-[15.5px] text-ink sm:grid-cols-2">
                {practitioner.credentials.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                to="/about/"
                className="inline-flex items-center gap-1.5 text-[16px] font-medium text-goji hover:text-goji-hover transition-colors"
              >
                <span>查看完整師承與背景</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
