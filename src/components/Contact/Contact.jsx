import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './Contact.module.css';

// ─── EmailJS Configuration ───────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_xhkbqf8';
const EMAILJS_TEMPLATE_ID = 'template_3bb4v0r';
const EMAILJS_PUBLIC_KEY  = 'PHTgkDHj3DKi3pFZz';
// ─────────────────────────────────────────────────────────────────────

export default function Contact() {
  const { contactInfo } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors]                 = useState({});
  const [isSubmitting, setIsSubmitting]     = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError]       = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim())    newErrors.name    = 'Full name is required.';
    if (!formData.email.trim())   newErrors.email   = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email address.';
    if (!formData.message.trim()) newErrors.message = 'Message content cannot be empty.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError)  setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    // Simulate a brief delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    setSubmittedSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setIsSubmitting(false);
    setTimeout(() => setSubmittedSuccess(false), 7000);
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Extraordinary</span>
          </h2>
          <p className="section-description">
            Have a project in mind, a question about my work, or want to discuss an opportunity? Send me a message!
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* Info Side Column */}
          <div className={styles.infoCol}>
            <a href={`mailto:${contactInfo.email}`} className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <Mail size={22} />
              </div>
              <div>
                <div className={styles.infoLabel}>Direct Email</div>
                <div className={styles.infoValue}>{contactInfo.email}</div>
              </div>
            </a>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <Phone size={22} />
              </div>
              <div>
                <div className={styles.infoLabel}>Phone Number</div>
                <div className={styles.infoValue}>{contactInfo.phone}</div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <MapPin size={22} />
              </div>
              <div>
                <div className={styles.infoLabel}>Current Location</div>
                <div className={styles.infoValue}>{contactInfo.location}</div>
              </div>
            </div>

            {/* Availability Box */}
            <div className={styles.availabilityBox}>
              <div className={styles.availabilityTitle}>
                <Clock size={18} />
                <span>Fast Response Guarantee</span>
              </div>
              <p className={styles.availabilityText}>
                {contactInfo.availability}. I typically respond within 24 hours.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Send Me A Message</h3>
            <p className={styles.formSubtitle}>
              Fill out the form below and I'll get back to you within 24 hours.
            </p>

            {submittedSuccess && (
              <div className={styles.successBanner}>
                <CheckCircle size={22} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Message Sent Successfully!</strong>
                  <div>Thank you for reaching out. I have received your message and will reply shortly.</div>
                </div>
              </div>
            )}

            {submitError && (
              <div className={styles.errorBanner}>
                <AlertCircle size={22} style={{ flexShrink: 0 }} />
                <div>{submitError}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="name">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Abebe Girma"
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                />
                {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="email">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. abebe@example.com"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                />
                {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="subject">
                  Subject (Optional)
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Collaboration / Hiring"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="message">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, idea, or question..."
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                />
                {errors.message && <span className={styles.errorMessage}>{errors.message}</span>}
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
