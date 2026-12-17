import { AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Button } from '@/components/ui/Button';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getArticlesByCondition } from '@/content/articles';
import { painDetailContent } from '@/content/conditions';
import { faqByCondition } from '@/content/faq';
import { siteConfig } from '@/content/site';
import { trackEvent } from '@/lib/analytics';
import { getSEOMetaForPath, usePageSEO } from '@/lib/seo';

export function PainPage() {
  usePageSEO(getSEOMetaForPath('/pain/'));

  const relatedArticles = getArticlesByCondition('pain').slice(0, 2);
  const {
    pageTitle,
    pageSubtitle,
    assessmentImage,
    narrativeSections,
    commonPresentations,
    judgmentSteps,
    treatmentTools,
    boundaryReferral,
  } = painDetailContent;

  return (
    <>
      {/* 1. 編輯式開頭：取消大空框，標題後直接進入短段正文 */}
      <section
        aria-labelledby="pain-hero-heading"
        className="border-b border-border bg-paper py-12 md:py-16"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: '首頁', to: '/' },
              { label: '痛症與運動損傷' },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
                PAIN & SPORTS INJURY
              </p>
              <h1
                id="pain-hero-heading"
                className="mt-3 font-serif text-[2.25rem] font-semibold leading-tight text-ink sm:text-[2.75rem]"
              >
                {pageTitle}
              </h1>
              <p className="mt-4 text-[18px] tracking-wide text-ink-muted">
                {pageSubtitle}
              </p>
              <div className="my-6 h-[1px] w-14 bg-gold" aria-hidden="true" />

              <dl className="space-y-3 border-l-2 border-l-gold/70 pl-4 text-[15px] leading-relaxed">
                <div>
                  <dt className="font-semibold text-ink">三層評估</dt>
                  <dd className="text-ink-muted">
                    筋骨動作負荷 · 經絡氣血 · 臟腑生活內因
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">核心工具</dt>
                  <dd className="text-ink-muted">
                    柔式正骨 · 理筋筋膜 · 針灸 · 中藥與負荷調整
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">跟進重點</dt>
                  <dd className="text-ink-muted">
                    活動幅度 · 力量耐受 · 重返日常與訓練表現
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  to={siteConfig.clinic.bookingHref}
                  size="md"
                  onClick={() =>
                    trackEvent('booking_cta_click', {
                      location: 'pain_hero',
                      target_path: siteConfig.clinic.bookingHref,
                    })
                  }
                >
                  預約痛症評估
                </Button>
                <Link
                  to="/method/"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-goji hover:text-goji-hover transition-colors"
                >
                  <span>了解診症方法</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <MediaPlaceholder
                asset={assessmentImage}
                priority
                className="mt-7 max-w-md"
              />
            </div>

            <div className="space-y-8 lg:col-span-7">
              {narrativeSections.map((section) => (
                <div key={section.subheading} className="border-t border-border/70 pt-5 first:border-t-0 first:pt-0">
                  <h2 className="font-serif text-[21px] font-semibold text-ink">
                    {section.subheading}
                  </h2>
                  <p className="mt-2.5 text-[17px] leading-[1.85] text-ink-muted">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 常見求診情況：兩欄無框清單 */}
      <section
        aria-labelledby="pain-presentations-heading"
        className="bg-canvas py-16 md:py-20"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-presentations-heading"
            eyebrow="CLINICAL PRESENTATIONS"
            title={commonPresentations.heading}
            align="left"
          />

          <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-2">
            {commonPresentations.items.map((item) => (
              <div key={item.title} className="border-t border-gold/60 pt-5">
                <h3 className="text-[19px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.8] text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 評估步驟與治療配合 */}
      <section
        aria-labelledby="pain-judgment-heading"
        className="border-y border-border bg-rice py-16 md:py-20"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-judgment-heading"
            eyebrow="ASSESSMENT & CARE"
            title="如何判斷與跟進"
            align="left"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {judgmentSteps.map((step) => (
              <div key={step.step} className="border-t border-gold/70 bg-canvas p-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-goji">
                  {step.step}
                </span>
                <h3 className="mt-2.5 text-[18.5px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.8] text-ink-muted">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-12 border-t border-border pt-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-xl font-semibold text-ink">
                治療方法（按判斷選用）
              </h3>
              <dl className="mt-5 space-y-5">
                {treatmentTools.tools.map((tool) => (
                  <div key={tool.name} className="border-b border-border/70 pb-4">
                    <dt className="font-semibold text-ink">{tool.name}</dt>
                    <dd className="mt-1 text-[16px] leading-[1.8] text-ink-muted">
                      {tool.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-xl font-semibold text-ink">
                覆診檢討指標
              </h3>
              <ul className="mt-5 space-y-3 text-[16px] text-ink-muted">
                {treatmentTools.reviewIndicators.map((indicator) => (
                  <li key={indicator} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{indicator}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-border pt-5 text-[15px] leading-[1.8] text-ink-soft">
                {treatmentTools.balanceStatement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 邊界與轉介警告框（磚紅標題＋警告圖示＋專屬淺紅米安全底色） */}
      <section aria-labelledby="pain-boundary-heading" className="bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="border border-goji/25 border-l-4 border-l-goji bg-safety px-6 py-8 md:px-10 md:py-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-goji">
              SAFETY & REFERRAL
            </p>
            <div className="mt-2.5 flex items-start gap-3">
              <AlertTriangle
                className="mt-1 h-6 w-6 shrink-0 text-goji"
                aria-hidden="true"
              />
              <h2
                id="pain-boundary-heading"
                className="font-serif text-xl font-semibold text-goji md:text-2xl"
              >
                {boundaryReferral.heading}
              </h2>
            </div>
            <p className="mt-4 max-w-3xl text-[16.5px] leading-[1.85] text-ink-muted">
              {boundaryReferral.lead}
            </p>
            <ul className="mt-6 grid gap-x-10 gap-y-3 text-[16px] text-ink md:grid-cols-2">
              {boundaryReferral.redFlags.map((flag) => (
                <li key={flag} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-goji"
                    aria-hidden="true"
                  />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. 常見問題（預設全部收合） */}
      <section aria-labelledby="pain-faq-heading" className="bg-canvas pb-16 md:pb-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                headingId="pain-faq-heading"
                eyebrow="FAQ"
                title="常見問題"
                align="left"
              />
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={faqByCondition.pain} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. 相關文章：同首頁一致純文字編輯卡 */}
      <section
        aria-labelledby="pain-related-heading"
        className="border-t border-border bg-canvas py-16 md:py-20"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-related-heading"
            eyebrow="RELATED NOTES"
            title="相關診症手記"
            align="left"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-10">
            {relatedArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                location="pain_related_articles"
              />
            ))}
          </div>
        </div>
      </section>

      <BookingCTA contextLabel="APPOINTMENT" />
    </>
  );
}
