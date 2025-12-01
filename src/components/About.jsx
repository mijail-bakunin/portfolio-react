import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaGithub } from 'react-icons/fa';

const About = () => {
  const { t } = useTranslation();

  return (
    <section className="scroll-section">
      <h2>{t('about_section.title')}</h2>
      <p style={{ maxWidth: '800px', margin: '20px auto', color: 'var(--text-color-secondary)' }}>
        {t('about_section.placeholder_text')}
        <a className="link_about github-link" href="https://github.com/tu-usuario/tu-repositorio" target="_blank" rel="noopener noreferrer">
        <FaGithub />
        <span>    {t('about_section.see')}</span>
      </a>
      </p>
    </section>
  );
};

export default About;
