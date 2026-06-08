import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CareerPage } from './pages/CareerPage';
import { TeamPage } from './pages/TeamPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';

function App() {
  return (
    <BrowserRouter>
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
