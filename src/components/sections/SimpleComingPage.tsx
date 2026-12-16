import { Link } from 'react-router-dom';
import { Breadcrumb, type BreadcrumbItem } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/content/site';
import { getSEOMetaForPath, usePageSEO } from '@/lib/seo';

export interface SimpleComingPageProps {
  path: string;
  breadcrumbItems: BreadcrumbItem[];
  title: string;
  subtitle: string;
  summary: string;
}

export function SimpleComingPage({
  path,
  breadcrumbItems,
  title,
  subtitle,
  summary,
}: SimpleComingPageProps) {
  usePageSEO(getSEOMetaForPath(path));

  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-narrow px-4 text-center sm:px-6 lg:px-8">
        <Breadcrumb centered items={breadcrumbItems} />

        <h1 className="font-serif text-[2.125rem] font-semibold leading-tight text-ink sm:text-[2.5rem]">
          {title}
        </h1>
        <p className="mt-4 text-[18px] text-ink-muted">{subtitle}</p>
        <p className="mt-6 text-[17px] leading-[1.85] text-ink-muted">
          {summary}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button to={siteConfig.clinic.bookingHref} size="lg">
            預約查詢
          </Button>
          <Button to="/" variant="outline" size="lg">
            返回首頁
          </Button>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-sm text-ink-soft">
          <span>現可先閱覽：</span>
          <Link to="/pain/" className="ml-2 text-goji hover:underline">
            痛症與運動損傷
          </Link>
        </div>
      </div>
    </section>
  );
}
