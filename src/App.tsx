import { Component, lazy, Suspense, type ComponentType, type ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const Iris = lazy(() => import('./pages/Iris'));
const AgentX = lazy(() => import('./pages/AgentX'));
const Odoo = lazy(() => import('./pages/Odoo'));
const AgentsInUse = lazy(() => import('./pages/AgentsInUse'));
const BookCall = lazy(() => import('./pages/BookCall'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="section">
        <div className="wrap page-msg">
          <h1>Something went wrong.</h1>
          <p className="lead">Please reload the page. If it keeps happening, email info@afrigentic.africa.</p>
        </div>
      </section>
    );
  }
}

const Page = ({ c: C }: { c: ComponentType }) => (
  <ErrorBoundary>
    <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
      <C />
    </Suspense>
  </ErrorBoundary>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Page c={Home} />} />
        <Route path="iris" element={<Page c={Iris} />} />
        <Route path="agentx" element={<Page c={AgentX} />} />
        <Route path="odoo" element={<Page c={Odoo} />} />
        <Route path="agents-in-use" element={<Page c={AgentsInUse} />} />
        <Route path="book-call" element={<Page c={BookCall} />} />
        <Route path="policy" element={<Page c={Privacy} />} />
        <Route path="terms-and-conditions" element={<Page c={Terms} />} />
        <Route path="*" element={<Page c={NotFound} />} />
      </Route>
    </Routes>
  );
}
