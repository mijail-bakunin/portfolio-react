import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiry: 'quote',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSelectOpen, setIsSelectOpen] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aca va la lógica para enviar los datos, no te olvides de esto H del futuro.
    setIsSubmitted(true);
    if (!formData.name || !formData.email || !formData.message) {
      //alert(t('contact_form.fill_required_fields'));
      alert("OJO");
      return;
    }
  };

  if (isSubmitted) {
    return (
      <div>
        <div className="success-message">
          <h3>{t('contact_form.success_title')}</h3>
          <p>{t('contact_form.success_message')}</p>
        </div>
        <div>
          <button onClick={() => setIsSubmitted(false)} className="submit-btn">
            {t('contact_form.send_another')}
          </button>
        </div>
      </div>
      );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">{t('contact_form.name')}</label>
        <input /* ... */ required/>
      </div>
      <div className="form-group">
        <label htmlFor="email">{t('contact_form.email')}</label>
        <input /* ... */ required/>
      </div>
      <div className="form-group">
        <label htmlFor="phone">{t('contact_form.phone')}</label>
        <input /* ... *//>
      </div>
      <div className="form-group">
        <label htmlFor="inquiry">{t('contact_form.inquiry_type')}</label>
        <div className={`select-wrapper ${isSelectOpen ? 'select-open' : ''}`}>
          <select 
            id="inquiry" 
            name="inquiry" 
            value={formData.inquiry} 
            onChange={handleChange}
            onFocus={() => setIsSelectOpen(true)}
            onBlur={() => setIsSelectOpen(false)}
          >
            <option value="quote">{t('contact_form.inquiry_options.quote')}</option>
            <option value="collaboration">{t('contact_form.inquiry_options.collaboration')}</option>
            <option value="feedback">{t('contact_form.inquiry_options.feedback')}</option>
            <option value="general">{t('contact_form.inquiry_options.general')}</option>
            <option value="other">{t('contact_form.inquiry_options.other')}</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="message">{t('contact_form.message')}</label>
        <textarea /* ... */ ></textarea>
      </div>
      <button type="submit" className="submit-btn">{t('contact_form.submit_button')}</button>
    </form>
  );
};

export default ContactForm;
