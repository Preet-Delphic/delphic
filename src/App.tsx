import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CareerPage } from './pages/CareerPage';
import { TeamPage } from './pages/TeamPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/SmoothScroll';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
      </Routes>
      <Footer />
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
