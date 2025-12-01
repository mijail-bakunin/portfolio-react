
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const SunIcon = () => ( <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg> );
const MoonIcon = () => ( <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg> );

const Header = ({
  theme,
  toggleTheme,
  currentPage,
  navigateTo,
  currentLanguage,
  changeLanguage,
  isHeaderVisible,
  isMenuOpen,
  toggleMenu,
  isBlocked
}) => {
  const { t } = useTranslation();
  const [isLangMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef(null);

  const languages = [
    { code: 'br', name: 'BR' }, { code: 'ch', name: 'CH' }, { code: 'co', name: 'CO' },
    { code: 'en', name: 'EN' }, { code: 'es', name: 'ES' }, { code: 'fr', name: 'FR' },
    { code: 'it', name: 'IT' }, { code: 'jp', name: 'JP' }, { code: 'ru', name: 'RU' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [langMenuRef]);

  return (
    <>
      <div className={`header-toggle-container ${isBlocked ? 'blocked-by-modal' : ''}`}>
        <button
          className={`toggle-header-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle header"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      <AnimatePresence>
        {isHeaderVisible && (
          <motion.header
            className={isBlocked ? 'blocked-by-modal' : ''}
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="logo-container">
              <div className="logo">{t('nav.name')}</div>
            </div>

            <div className="right-content">
              <nav className="navigation">
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} className={currentPage === 'home' ? 'active' : ''}>
                  {t('nav.home')}
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('blog'); }} className={currentPage === 'blog' || currentPage === 'singlePost' ? 'active' : ''}>
                  {t('nav.blog')}
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('about'); }} className={currentPage === 'about' ? 'active' : ''}>
                  {t('nav.about')}
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('contact'); }} className={currentPage === 'contact' ? 'active' : ''}>
                  {t('nav.contact')}
                </a>
              </nav>

              <div className="controls-group">
                <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                  {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
                <div className="language-switcher" ref={langMenuRef}>
                  <button className="current-lang-btn" onClick={() => setLangMenuOpen(!isLangMenuOpen)}>
                    {currentLanguage.toUpperCase()}
                    <svg className={`arrow-icon ${isLangMenuOpen ? 'open' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  {isLangMenuOpen && (
                    <div className="lang-dropdown">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            changeLanguage(lang.code);
                            setLangMenuOpen(false);
                          }}
                        >
                          {lang.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
