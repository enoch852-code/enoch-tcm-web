import { AboutSummary } from '@/components/sections/AboutSummary';
import { BookingCTA } from '@/components/sections/BookingCTA';
import { ConditionCards } from '@/components/sections/ConditionCards';
import { Hero } from '@/components/sections/Hero';
import { LatestArticles } from '@/components/sections/LatestArticles';
import { MethodLayers } from '@/components/sections/MethodLayers';
import { getSEOMetaForPath, usePageSEO } from '@/lib/seo';

export function HomePage() {
  usePageSEO(getSEOMetaForPath('/'));

  return (
    <>
      <Hero />
      <ConditionCards />
      <MethodLayers />
      <AboutSummary />
      <LatestArticles />
      <BookingCTA />
    </>
  );
}
