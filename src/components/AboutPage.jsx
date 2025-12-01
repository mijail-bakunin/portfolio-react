import React from 'react';
import { useTranslation } from 'react-i18next';
import ImageGallery from '../components/ImageGallery';
import SkillTag from '../components/SkillTag';

const AboutPage = () => {
  const { t } = useTranslation();

  const skills = [
    'React', 'Angular', 'Node.js', 'Express', 'Django', 'Spring Boot', 'Laravel',
    'JavaScript', 'Python', 'Java', 'Kotlin', 'Ruby',
    'PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j',
    t('about_page.p6'), t('about_page.p7'), t('about_page.p8'),
    t('about_page.p9'), t('about_page.p10'),
    t('about_page.p11'), t('about_page.p12'), t('about_page.p13') 
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">{t('about_page.title')}</h1>
      <div className="page-content">
        <p>{t('about_page.p1')}</p>
        <p>{t('about_page.p2')}</p>
        <p>{t('about_page.p3')}</p>
        <p><strong>{t('about_page.p4')}</strong></p>
        <br></br>
        <br></br>
        <br></br>
        <br></br>

        <ImageGallery />

        <section className="scroll-section">
          <h2>{t('about_page.p5')}</h2>
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <SkillTag key={idx} name={skill} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;