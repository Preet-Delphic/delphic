import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/SmoothScroll';
import { ScrollHoverGuard } from './components/ScrollHoverGuard';
import { ScrollToTop } from './components/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const CareerPage = lazy(() => import('./pages/CareerPage').then(m => ({ default: m.CareerPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then(m => ({ default: m.TeamPage })));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage').then(m => ({ default: m.ActivitiesPage })));

function PageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#0048A0] border-t-transparent" />
    </div>
  );
}

function App() {
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <BrowserRouter>
        <SmoothScroll />
        <ScrollHoverGuard />
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
          </Routes>
        </Suspense>
        <Footer />
        <Chatbot />
      </BrowserRouter>
    </div>
  );
}

export default App;
