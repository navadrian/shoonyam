'use client';

import { forwardRef, useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { SuitIcon } from '@/components/ui/SuitIcon';
import styles from './ContactForm.module.css';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactFormProps {
  /** Form title */
  title?: string;
  /** WhatsApp number for direct link */
  whatsappNumber?: string;
  /** Email for direct link */
  email?: string;
  /** Callback when form is submitted */
  onSubmit?: (data: ContactFormData) => Promise<void>;
  /** Additional class name */
  className?: string;
}

/**
 * ContactForm - Contact form with WhatsApp integration
 */
export const ContactForm = forwardRef<HTMLFormElement, ContactFormProps>(
  (
    {
      title = 'Get in Touch',
      whatsappNumber,
      email,
      onSubmit,
      className = '',
    },
    ref
  ) => {
    const [formData, setFormData] = useState<ContactFormData>({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);

      try {
        if (onSubmit) {
          await onSubmit(formData);
        }
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        setIsSubmitting(false);
      }
    };

    const formClasses = [styles.form, className].filter(Boolean).join(' ');

    return (
      <div className={formClasses}>
        {/* Quick contact buttons */}
        <div className={styles.form__quickContact}>
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
              className={styles.form__quickLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.form__quickIcon}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </span>
              <span className={styles.form__quickText}>
                <strong>WhatsApp</strong>
                <span>Quick response</span>
              </span>
            </a>
          )}

          {email && (
            <a
              href={`mailto:${email}`}
              className={styles.form__quickLink}
            >
              <span className={styles.form__quickIcon}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </span>
              <span className={styles.form__quickText}>
                <strong>Email</strong>
                <span>{email}</span>
              </span>
            </a>
          )}
        </div>

        {/* Divider */}
        <div className={styles.form__divider}>
          <span>or send us a message</span>
        </div>

        {/* Form */}
        {isSubmitted ? (
          <motion.div
            className={styles.form__success}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <SuitIcon suit="heart" size="2xl" />
            <h3>Message Sent!</h3>
            <p>We&apos;ll get back to you soon.</p>
            <Button
              variant="outline"
              onClick={() => setIsSubmitted(false)}
            >
              Send Another
            </Button>
          </motion.div>
        ) : (
          <form
            ref={ref}
            className={styles.form__form}
            onSubmit={handleSubmit}
          >
            <h3 className={styles.form__title}>{title}</h3>

            <div className={styles.form__field}>
              <label htmlFor="contact-name" className={styles.form__label}>
                Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={styles.form__input}
                placeholder="Your name"
              />
            </div>

            <div className={styles.form__row}>
              <div className={styles.form__field}>
                <label htmlFor="contact-email" className={styles.form__label}>
                  Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={styles.form__input}
                  placeholder="your@email.com"
                />
              </div>

              <div className={styles.form__field}>
                <label htmlFor="contact-phone" className={styles.form__label}>
                  Phone
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.form__input}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div className={styles.form__field}>
              <label htmlFor="contact-message" className={styles.form__label}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className={styles.form__textarea}
                placeholder="How can we help you?"
              />
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              Send Message
            </Button>
          </form>
        )}
      </div>
    );
  }
);

ContactForm.displayName = 'ContactForm';

export default ContactForm;

