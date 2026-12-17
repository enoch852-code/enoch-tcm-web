import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/app/Layout';
import { AboutPage } from '@/pages/AboutPage';
import { ArticlePage } from '@/pages/ArticlePage';
import { ArticlesPage } from '@/pages/ArticlesPage';
import { ContactPage } from '@/pages/ContactPage';
import { FertilityPage } from '@/pages/FertilityPage';
import { GynaecologyPage } from '@/pages/GynaecologyPage';
import { HomePage } from '@/pages/HomePage';
import { InsomniaPage } from '@/pages/InsomniaPage';
import { MethodPage } from '@/pages/MethodPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PainPage } from '@/pages/PainPage';

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/pain" element={<PainPage />} />
        <Route path="/pain/" element={<PainPage />} />
        <Route path="/gynaecology" element={<GynaecologyPage />} />
        <Route path="/gynaecology/" element={<GynaecologyPage />} />
        <Route path="/fertility" element={<FertilityPage />} />
        <Route path="/fertility/" element={<FertilityPage />} />
        <Route path="/insomnia" element={<InsomniaPage />} />
        <Route path="/insomnia/" element={<InsomniaPage />} />
        <Route path="/method" element={<MethodPage />} />
        <Route path="/method/" element={<MethodPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/" element={<ArticlesPage />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route path="/articles/:slug/" element={<ArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/" element={<ContactPage />} />

        {/* 舊 WordPress 路徑 SPA 跳轉兜底 */}
        <Route path="/page/*" element={<Navigate to="/pain/" replace />} />
        <Route path="/專科治療/*" element={<Navigate to="/pain/" replace />} />
        <Route path="/關於我們/*" element={<Navigate to="/about/" replace />} />
        <Route path="/about-us/*" element={<Navigate to="/about/" replace />} />
        <Route path="/our-team/*" element={<Navigate to="/about/" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
