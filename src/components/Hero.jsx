import React from 'react';
import { useTranslation } from 'react-i18next';

const Hero = ({ onViewWork }) => {
  const { t } = useTranslation();

  return (
    <>
      <h2>{t('hero.title')}</h2>
      <button id="view-work-btn" onClick={onViewWork}>
        {t('hero.button')}
      </button>
    </>
  );
};

export default Hero;