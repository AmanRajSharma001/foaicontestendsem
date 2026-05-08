import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ISSProvider } from './context/ISSContext.jsx';
import { NewsProvider } from './context/NewsContext.jsx';
import MainLayout from './layouts/MainLayout.jsx';

// Lazy-loaded pages
const ISSPage  = lazy(() => import('./pages/ISSPage.jsx'));
const NewsPage = lazy(() => import('./pages/NewsPage.jsx'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ISSProvider>
          <NewsProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route index        element={<ISSPage />} />
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="*"     element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </Suspense>
          </NewsProvider>
        </ISSProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
