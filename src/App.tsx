import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import TrainingPage from './pages/TrainingPage';
import SchoolsPage from './pages/SchoolsPage';
import PremiumPage from './pages/PremiumPage';
import ChatPage from './pages/ChatPage';
import OrientationPage from './pages/OrientationPage';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#fff' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/schools" element={<SchoolsPage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/orientation" element={<OrientationPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
