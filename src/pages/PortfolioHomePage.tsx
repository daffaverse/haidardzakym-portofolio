import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import HeaderNavbar from '../components/HeaderNavbar';
import HeroCoverSection from '../components/sections/HeroCoverSection';
import ProfileSection from '../components/sections/ProfileSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import CredentialsClosingSection from '../components/sections/CredentialsClosingSection';
import Footer from '../components/Footer';
import type { NavSection } from '../data/portfolioData';

const ROUTE_TO_SECTION_ID: Record<string, NavSection['id']> = {
  '/': 'home',
  '/profile': 'profile',
  '/experience': 'experience',
  '/projects': 'projects',
  '/achievements': 'achievements',
  '/certifications': 'certifications',
};

const SECTION_ORDER: NavSection['id'][] = [
  'home',
  'profile',
  'experience',
  'projects',
  'achievements',
  'certifications',
];

export default function PortfolioHomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<NavSection['id']>(
    ROUTE_TO_SECTION_ID[location.pathname] ?? 'home'
  );

  // Sync direct route entries (/profile, /experience, /projects, etc.) to smooth section scroll
  useEffect(() => {
    const targetId = ROUTE_TO_SECTION_ID[location.pathname];
    if (!targetId) return;

    const timer = setTimeout(() => {
      setActiveSection(targetId);
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 30);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Scroll-spy to highlight active Navbar pill automatically while scrolling
  useEffect(() => {
    const handleScrollSpy = () => {
      const offset = window.scrollY + 220;
      let current: NavSection['id'] = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleSelectSection = (nav: NavSection) => {
    setActiveSection(nav.id);
    if (location.pathname !== nav.route) {
      navigate(nav.route);
      return;
    }
    if (nav.id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(nav.id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <div className="architectural-canvas flex min-h-screen flex-col">
      <HeaderNavbar activeSection={activeSection} onSelectSection={handleSelectSection} />
      <main className="flex-1">
        <HeroCoverSection />
        <ProfileSection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsClosingSection />
      </main>
      <Footer />
    </div>
  );
}
