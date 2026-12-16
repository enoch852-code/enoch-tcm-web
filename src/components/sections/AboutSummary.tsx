import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { practitioner } from '@/content/practitioner';

export function AboutSummary() {
  const hasPortrait = practitioner.heroPortrait.status === 'ready';

  return (
    <section
      aria-labelledby="about-summary-heading"
      className="border-y border-border bg-rice py-16 md:py-20"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* 左邊相位：未有真人相前以細面積排版名牌代替大米色空框 */}
          <div className="lg:col-span-4">
            {hasPortrait ? (
              <MediaPlaceholder
                asset={practitioner.heroPortrait}
                className="mx-auto max-w-[320px] lg:max-w-none"
              />
            ) : (
              <div className="mx-auto max-w-[290px] border-t-2 border-t-goji bg-canvas px-7 py-8 shadow-[0_8px_28px_-16px_rgba(33,25,22,0.12)] lg:mx-0">
                <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-ink-soft">
                  PRACTITIONER
                </p>
                <p className="mt-4 font-serif text-3xl font-semibold tracking-wider text-ink">
                  黃歷恒
                </p>
                <p className="mt-1 text-xs tracking-[0.22em] text-ink-soft">
                  ENOCH WONG
                </p>
                <div className="my-5 h-[1px] w-10 bg-gold" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ink-muted">
                  香港註冊中醫師
                  <br />
                  柔式正骨・理筋調氣
                </p>
              </div>
            )}
          </div>

          {/* 右邊簡介與 4 項核心資歷 */}
          <div className="lg:col-span-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
              PRACTITIONER PROFILE
            </p>
            <h2
              id="about-summary-heading"
              className="mt-2.5 font-serif text-2xl font-semibold text-ink md:text-[2.125rem]"
            >
              {practitioner.nameZh}
              <span className="ml-2.5 font-sans text-base font-normal tracking-wider text-ink-soft">
                {practitioner.nameEn}
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-[17px] leading-[1.85] text-ink-muted">
              {practitioner.aboutShortBio}
            </p>

            <ul className="mt-7 grid gap-x-10 gap-y-3 border-t border-border pt-6 text-[16px] text-ink sm:grid-cols-2">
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

            <div className="mt-7">
              <Link
                to="/about/"
                className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-goji hover:text-goji-hover transition-colors"
              >
                <span>查看完整師承、武術與運動背景</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
