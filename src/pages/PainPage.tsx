import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getArticlesByCondition } from '@/content/articles';
import { painDetailContent } from '@/content/conditions';
import { faqByCondition } from '@/content/faq';
import { trackEvent } from '@/lib/analytics';
import { getSEOMetaForPath, usePageSEO } from '@/lib/seo';
import { formatDateDot } from '@/lib/utils';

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
      {/* 1. 頁面主標與低調圖片 */}
      <section aria-labelledby="pain-hero-heading" className="bg-canvas pt-10 pb-14 md:pt-12 md:pb-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            centered
            items={[
              { label: '首頁', to: '/' },
              { label: '痛症與運動損傷' },
            ]}
          />

          <div className="mx-auto max-w-2xl text-center">
            <h1
              id="pain-hero-heading"
              className="font-serif text-[2.125rem] font-semibold leading-tight text-ink sm:text-[2.625rem]"
            >
              {pageTitle}
            </h1>
            <p className="mt-4 text-[18px] tracking-wide text-ink-muted">
              {pageSubtitle}
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-xl">
            <MediaPlaceholder asset={assessmentImage} priority />
          </div>

          {/* 2. 正文分段短、每段有小標 */}
          <div className="mx-auto mt-12 max-w-narrow space-y-9">
            {narrativeSections.map((section) => (
              <div key={section.subheading}>
                <h2 className="text-xl font-semibold text-ink">
                  {section.subheading}
                </h2>
                <p className="mt-2.5 text-[17px] leading-[1.85] text-ink-muted">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 常見求診情況：兩欄清單（無卡片框） */}
      <section
        aria-labelledby="pain-presentations-heading"
        className="border-y border-border bg-rice py-16 md:py-20"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-presentations-heading"
            eyebrow="求診範圍"
            title={commonPresentations.heading}
            align="center"
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-x-12 gap-y-8 md:grid-cols-2">
            {commonPresentations.items.map((item) => (
              <div key={item.title} className="border-t border-gold/60 pt-4">
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.8] text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 評估步驟與治療配合 */}
      <section
        aria-labelledby="pain-judgment-heading"
        className="bg-canvas py-16 md:py-20"
      >
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-judgment-heading"
            eyebrow="三層評估"
            title="如何判斷與跟進"
            align="center"
          />

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
            {judgmentSteps.map((step) => (
              <div key={step.step} className="border-t border-gold/60 pt-5">
                <span className="text-sm font-semibold tracking-widest text-goji">
                  {step.step}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.8] text-ink-muted">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto my-14 max-w-5xl hairline-divider" aria-hidden="true" />

          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-xl font-semibold text-ink">
                治療方法（按判斷選用）
              </h3>
              <dl className="mt-6 space-y-5">
                {treatmentTools.tools.map((tool) => (
                  <div key={tool.name} className="border-b border-border/60 pb-4">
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
              <ul className="mt-6 space-y-3 text-[16px] text-ink-muted">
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

      {/* 5. 邊界與轉介（淺米灰底突出區塊） */}
      <section aria-labelledby="pain-boundary-heading" className="bg-canvas pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="border-l-2 border-l-goji bg-rice px-6 py-8 md:px-10 md:py-10">
            <h2
              id="pain-boundary-heading"
              className="text-xl font-semibold text-ink md:text-2xl"
            >
              {boundaryReferral.heading}
            </h2>
            <p className="mt-3 text-[16.5px] leading-[1.85] text-ink-muted">
              {boundaryReferral.lead}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-[16px] text-ink md:grid-cols-2">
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

      {/* 6. 常見問題（預設全部收合） */}
      <section aria-labelledby="pain-faq-heading" className="bg-canvas pb-16 md:pb-20">
        <div className="mx-auto max-w-narrow px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-faq-heading"
            eyebrow="診前疑問"
            title="常見問題"
            align="center"
          />
          <div className="mt-10">
            <FAQAccordion items={faqByCondition.pain} />
          </div>
        </div>
      </section>

      {/* 7. 相關文章（簡潔兩欄，無大框） */}
      <section
        aria-labelledby="pain-related-heading"
        className="border-t border-border bg-canvas py-16 md:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            headingId="pain-related-heading"
            eyebrow="延伸閱讀"
            title="相關文章"
            align="center"
          />

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {relatedArticles.map((article) => (
              <article key={article.slug} className="border-t border-gold/60 pt-4">
                <p className="text-xs tracking-[0.14em] text-ink-soft">
                  {formatDateDot(article.updatedAt)}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  <Link
                    to={`/articles/${article.slug}/`}
                    onClick={() =>
                      trackEvent('article_card_click', {
                        location: 'pain_related_articles',
                        label: article.title,
                        category: article.category,
                        target_path: `/articles/${article.slug}/`,
                      })
                    }
                    className="hover:text-goji transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15.5px] leading-[1.8] text-ink-muted">
                  {article.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA contextLabel="痛症評估預約" />
    </>
  );
}
