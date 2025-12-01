import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ParticleCanvas from './components/ParticleCanvas';
import About from './components/About';
import Modal from './components/Modal';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import BlogPage from './components/BlogPage';
import SinglePostPage from './components/SinglePostPage';
import DraggableFloatingChat from './components/DraggableFloatingChat';

import i18n from './i18n';

function App() {
  const [animationState, setAnimationState] = useState('sphere');
  const [cardTargets, setCardTargets] = useState([]);
  const [showProjects, setShowProjects] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const mainRef = useRef(null);
  const [theme, setTheme] = useState('dark');
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState('EN');
  const [showHeader, setShowHeader] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [activePostSlug, setActivePostSlug] = useState(null);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.body.className = '';
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    }
  }, [theme]);

  const navigateTo = (page) => {
    setShowProjects(false);
    setExpandedProject(null);
    setAnimationState('sphere');
    setCurrentPage(page);
    if (page !== 'singlePost') {
      setActivePostSlug(null);
    }
  };

  const navigateToPost = (slug) => {
    setExpandedProject(null);
    setShowProjects(false);
    setAnimationState('sphere');
    setCurrentPage('singlePost');
    setActivePostSlug(slug);
  };

  const handleViewWork = () => {
    setCardTargets([]);
    setAnimationState('morphing');
    setTimeout(() => setShowProjects(true), 100);
  };

  const handleCloseProjects = () => {
    setShowProjects(false);
    setExpandedProject(null);
    setTimeout(() => setAnimationState('sphere'), 500);
  };

  const handleTargetsUpdate = (targets) => {
    setCardTargets(targets);
  };

  const handleExpandCard = (project) => {
    setExpandedProject(project);
  };

  const handleCloseModal = () => {
    setExpandedProject(null);
  };

  useEffect(() => {
    document.body.style.overflow = expandedProject ? 'hidden' : '';
  }, [expandedProject]);

  const toggleMenu = () => {
    setShowHeader(prev => !prev);
    setIsOpen(prev => !prev);
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage navigateToPost={navigateToPost} />;
      case 'singlePost':
        return <SinglePostPage slug={activePostSlug} navigateTo={navigateTo} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return (
          <>
            <main ref={mainRef}>
              <ParticleCanvas
                theme={theme}
                animationState={animationState}
                cardTargets={cardTargets}
                eventSourceRef={mainRef}
              />
              <div className={`hero-content ${animationState === 'morphing' ? 'slide-up' : ''}`}>
                <Hero onViewWork={handleViewWork} />
              </div>
              <div id="projects-grid" className={showProjects ? 'visible' : ''}>
                {showProjects && (
                  <Projects
                    onClose={handleCloseProjects}
                    onTargetsUpdate={handleTargetsUpdate}
                    onExpandCard={handleExpandCard}
                  />
                )}
              </div>
            </main>
            <About />
          </>
        );
    }
  };

  return (
    <>
      <DraggableFloatingChat/>
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        currentPage={currentPage}
        navigateTo={navigateTo}
        currentLanguage={language}
        changeLanguage={changeLanguage}
        isHeaderVisible={showHeader}
        isMenuOpen={isOpen}
        toggleMenu={toggleMenu}
        isBlocked={!!expandedProject}
      />

      <div className={`main-content-wrapper ${expandedProject ? 'blur-background' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (activePostSlug || '')} // Clave única para animar entre posts
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      <Modal project={expandedProject} onClose={handleCloseModal} />
    </>
  );
}

export default App;