import React from 'react';
import ContactForm from './ContactForm';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const MailIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> );
const LinkedinIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> );
const GithubIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> );
const WhatsAppIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> );
const TelegramIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 L11 13 L2 9 L22 2 Z M22 2 L15 22 L11 13 L2 9 L22 2 Z"></path></svg> );
const TwitterIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg> );
const InstagramIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> );
const DiscordIcon = () => ( <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.12,2.88a1,1,0,0,0-1,0,11.83,11.83,0,0,1-3.41,1.48,1,1,0,0,0-.65.12,9.15,9.15,0,0,0-6.12,0,1,1,0,0,0-.65-.12A11.83,11.83,0,0,1,5.88,2.88a1,1,0,0,0-1,0,12.24,12.24,0,0,0-2,6.29,1,1,0,0,0,.15.78,11.43,11.43,0,0,0,3,4.55,1,1,0,0,0,.52.26,1,1,0,0,0,.35-.08,10.23,10.23,0,0,0,2.62-.89,1,1,0,0,1,1,0,10.49,10.49,0,0,0,5,0,1,1,0,0,1,1,0,10.23,10.23,0,0,0,2.62.89,1,1,0,0,0,.35.08,1,1,0,0,0,.52-.26,11.43,11.43,0,0,0,3-4.55,1,1,0,0,0,.15-.78A12.24,12.24,0,0,0,21.12,2.88Z"></path></svg> );

const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className="page-container">
          <h1 className="page-title">{t('contact_page.title')}</h1>
          <div className="page-content">
            <p>
              {t('contact_page.intro')}
            </p>
            <div className="contact-links">
              <a href="mailto:youremail@example.com" className="contact-link">
                <MailIcon />
                <span>youremail@example.com</span>
              </a>
              <a href="#" className="contact-link">
                <LinkedinIcon />
                <span>LinkedIn</span>
              </a>
              <a href="#" className="contact-link">
                <GithubIcon />
                <span>GitHub</span>
              </a>
              <a href="#" className="contact-link">
                <TwitterIcon />
                <span>Twitter / X</span>
              </a>
              <a href="#" className="contact-link">
                <InstagramIcon />
                <span>Instagram</span>
              </a>
              <a href="#" className="contact-link">
                <DiscordIcon />
                <span>Discord</span>
              </a>
              <a href="#" className="contact-link">
                <TelegramIcon />
                <span>Telegram</span>
              </a>
              <a href="#" className="contact-link">
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>
          </div>
          <ContactForm />
        </div>
      </div>


    </motion.div>
  );
};

export default ContactPage;