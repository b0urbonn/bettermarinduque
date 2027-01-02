import { lazy, Suspense } from 'react';
import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import TabBar from './components/layout/TabBar';
import Home from './pages/Home';
import ScrollToTop from './components/ui/ScrollToTop';
import NotFound from './pages/NotFound';
import { isMeilisearchEnabled } from './lib/meilisearch';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

// The home page loads at once; every other page downloads when it is opened.
const AboutBetterMarinduque = lazy(
  () => import('./components/home/AboutBetterMarinduque')
);
const Services = lazy(() => import('./pages/Services'));
const ServiceGuide = lazy(() => import('./pages/ServiceGuide'));
const Government = lazy(() => import('./pages/Government'));
const Search = lazy(() => import('./pages/Search'));
const Transparency = lazy(() => import('./pages/Transparency'));
const Visit = lazy(() => import('./pages/Visit'));
const History = lazy(() => import('./pages/History'));
const Tools = lazy(() => import('./pages/Tools'));
const MobileApp = lazy(() => import('./pages/MobileApp'));
const Stories = lazy(() => import('./pages/Stories'));
const MunicipalitiesPage = lazy(() => import('./pages/MunicipalitiesPage'));
const MunicipalityPage = lazy(() => import('./pages/MunicipalityPage'));

const loading = (
  <div
    className="flex min-h-screen items-center justify-center"
    role="status"
    aria-label="Loading"
  >
    <span className="h-8 w-8 motion-safe:animate-spin rounded-full border-2 border-primary-200 border-t-primary-700" />
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <Suspense fallback={loading}>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main id="main-content" tabIndex={-1} className="flex-grow">
                <Suspense fallback={loading}>
                  <ScrollToTop />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                      path="/municipalities"
                      element={<MunicipalitiesPage />}
                    />
                    <Route
                      path="/municipalities/:slug"
                      element={<MunicipalityPage />}
                    />
                    <Route path="/about" element={<AboutBetterMarinduque />} />
                    <Route path="/services/:category" element={<Services />} />
                    <Route path="/services" element={<Services />} />
                    <Route
                      path="/services/:category/:documentSlug"
                      element={<ServiceGuide />}
                    />
                    <Route
                      path="/government/:category"
                      element={<Government />}
                    />
                    <Route path="/government" element={<Government />} />
                    <Route
                      path="/government/:category/:documentSlug"
                      element={<Government />}
                    />
                    <Route path="/transparency" element={<Transparency />} />
                    <Route path="/stories" element={<Stories />} />
                    <Route path="/visit" element={<Visit />} />
                    <Route path="/tools" element={<Tools />} />
                    <Route path="/mobile-app" element={<MobileApp />} />
                    <Route path="/history" element={<History />} />
                    <Route
                      path="/transparency/:slug"
                      element={<Transparency />}
                    />
                    {isMeilisearchEnabled && (
                      <Route path="/search" element={<Search />} />
                    )}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
              <TabBar />
            </div>
          </Suspense>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
