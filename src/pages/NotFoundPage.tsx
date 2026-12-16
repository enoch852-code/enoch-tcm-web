import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { conditionSummaries } from '@/content/conditions';
import { getSEOMetaForPath, usePageSEO } from '@/lib/seo';

export function NotFoundPage() {
  usePageSEO(getSEOMetaForPath('/404/'));

  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-narrow px-4 text-center sm:px-6 lg:px-8">
        <Breadcrumb
          centered
          items={[{ label: '首頁', to: '/' }, { label: '找不到頁面' }]}
        />

        <p className="text-xs font-semibold tracking-[0.2em] text-goji">404</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">
          暫時找不到這個頁面
        </h1>
        <p className="mt-4 text-[17px] leading-[1.85] text-ink-muted">
          頁面可能已更新路徑。請返回首頁，或直接進入四大診療範疇及預約聯絡頁。
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">返回首頁</Button>
          <Button to="/pain/" variant="outline">
            痛症與運動損傷
          </Button>
          <Button to="/contact/" variant="secondary">
            預約・聯絡
          </Button>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15.5px]">
            {conditionSummaries.map((item) => (
              <li key={item.slug}>
                <Link
                  to={item.path}
                  className="text-ink-muted hover:text-goji transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
