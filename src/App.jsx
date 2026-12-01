import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import CustomCursor from './components/CustomCursor';
import ScrollToTopButton from './components/ScrollToTopButton';
import PortfolioHomePage from './pages/PortfolioHomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <CustomCursor />
        <ScrollToTopButton />
        <Routes>
          <Route path="/" element={<PortfolioHomePage />} />
          <Route path="/profile" element={<PortfolioHomePage />} />
          <Route path="/experience" element={<PortfolioHomePage />} />
          <Route path="/projects" element={<PortfolioHomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/achievements" element={<PortfolioHomePage />} />
          <Route path="/certifications" element={<PortfolioHomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
