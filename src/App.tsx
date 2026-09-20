import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate} from 'react-router-dom';
import RootLayout from './components/layouts/RootLayout';
import ErrorBoundary from './components/layouts/state/ErrorBoundary';
import { NavigationLoadingProvider } from './components/layouts/state/NavigationLoadingProvider';
import ErrorFallback from './components/layouts/state/ErrorFallback';
import LoadingFallback from './components/layouts/state/LoadingFallback';

const NotFoundPage = lazy(() => import('./pages/fallback/NotFoundPage'));
const HomePage = lazy(() => import('./pages/main/HomePage'));
const ServicesPage = lazy(() => import('./pages/main/services/Services'));
const SolutionsPage = lazy(() => import('./pages/main/solutions/Solutions'));
const BookCallPage = lazy(() => import('./pages/main/book-call/BookCall'));
const CaseStudiesPage = lazy(() => import('./pages/main/case-studies/CaseStudies'));
const AboutPage = lazy(() => import('./pages/main/About'));
// Tools page is parked, not deleted. Restore this import, the route below,
// the Header nav item, the Footer link and the homepage CalculatorTeaser together.
// const ToolsPage = lazy(() => import('./pages/main/tools/Tools'));
const PrivacyPolicyPage = lazy(() => import('./pages/policy/PrivacyPolicy'));
const TermsAndConditionsPage = lazy(() => import('./pages/policy/TermsAndConditions'));

const LazyComponentWrapper = ({ component: Component }: { component: React.ComponentType }) => (
  <ErrorBoundary fallback={<ErrorFallback />}>
    <Suspense fallback={<LoadingFallback />}>
      <Component />
    </Suspense>
  </ErrorBoundary>
);

function App() {
  return (
    <NavigationLoadingProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<LazyComponentWrapper component={HomePage} />} />
          <Route path="services" element={<LazyComponentWrapper component={ServicesPage} />} />
          {/* Renamed to /industries; /solutions kept so existing links and search results still resolve. */}
          <Route path="industries" element={<LazyComponentWrapper component={SolutionsPage} />} />
          <Route path="solutions" element={<Navigate to="/industries" replace />} />
          <Route path="book-call" element={<LazyComponentWrapper component={BookCallPage} />} />
          <Route path="about" element={<LazyComponentWrapper component={AboutPage} />} />
          <Route path="case-studies" element={<LazyComponentWrapper component={CaseStudiesPage} />} />
          {/* <Route path="tools" element={<LazyComponentWrapper component={ToolsPage} />} /> */}
        </Route>
        <Route path="policy" element={<LazyComponentWrapper component={PrivacyPolicyPage} />} />
        <Route path="terms-and-conditions" element={<LazyComponentWrapper component={TermsAndConditionsPage} />} />
        <Route path="*" element={<LazyComponentWrapper component={NotFoundPage} />} />
      </Routes>
    </NavigationLoadingProvider>
  );
}

export default App;
