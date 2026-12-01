import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import HeaderNavbar from '../components/HeaderNavbar';
import HeroCoverSection from '../components/sections/HeroCoverSection';
import ProfileSection from '../components/sections/ProfileSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import CredentialsClosingSection from '../components/sections/CredentialsClosingSection';
import Footer from '../components/Footer';
import { scrollToSection } from '../lib/scroll';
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

  // Direct route entries (/profile, /projects, ...) glide to the matching section
  useEffect(() => {
    const targetId = ROUTE_TO_SECTION_ID[location.pathname];
    if (!targetId) return;

    const timer = setTimeout(() => {
      setActiveSection(targetId);
      scrollToSection(targetId, targetId === 'home' && location.key === 'default' ? 'auto' : 'smooth');
    }, 60);

    return () => clearTimeout(timer);
  }, [location.pathname, location.key]);

  // Scroll-spy keeps the navbar pill in sync while scrolling
  useEffect(() => {
    const handleScrollSpy = () => {
      const header = document.querySelector('header');
      const headerH = header ? header.getBoundingClientRect().height : 72;
      const probe = window.scrollY + headerH + 160;
      let current: NavSection['id'] = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleSelectSection = (nav: NavSection) => {
    setActiveSection(nav.id);
    if (location.pathname !== nav.route) {
      navigate(nav.route);
      return;
    }
    scrollToSection(nav.id);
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
