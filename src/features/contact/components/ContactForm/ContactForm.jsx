import { useState } from 'react';
import Input from '../../../../shared/components/Input';
import Textarea from '../../../../shared/components/Textarea';
import Button from '../../../../shared/components/Button';
import ErrorBanner from '../../../../components/ErrorBanner';
import { validateContactForm } from '../../../../shared/utils/helpers';
import { createContact } from '../../../../api/contactApi';
import './ContactForm.css';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

/**
 * Contact form that submits to the API
 */
export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await createContact(formData);
      setIsSubmitted(true);
      setFormData(INITIAL_FORM);
    } catch (err) {
      setSubmitError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="contact-form__success" role="status">
        <div className="contact-form__success-icon" aria-hidden="true">✓</div>
        <h3>Thank you for reaching out!</h3>
        <p>We&apos;ve received your message and will get back to you within 24 hours.</p>
        <Button variant="outline" onClick={() => setIsSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2 className="contact-form__title">Send a Message</h2>

      <ErrorBanner message={submitError} />

      <Input
        id="contact-name"
        label="Name"
        value={formData.name}
        onChange={handleChange('name')}
        error={errors.name}
        required
        placeholder="Your full name"
        autoComplete="name"
      />

      <Input
        id="contact-email"
        label="Email"
        type="email"
        value={formData.email}
        onChange={handleChange('email')}
        error={errors.email}
        required
        placeholder="you@example.com"
        autoComplete="email"
      />

      <Input
        id="contact-subject"
        label="Subject"
        value={formData.subject}
        onChange={handleChange('subject')}
        error={errors.subject}
        required
        placeholder="How can we help?"
      />

      <Textarea
        id="contact-message"
        label="Message"
        value={formData.message}
        onChange={handleChange('message')}
        error={errors.message}
        required
        placeholder="Tell us more about your inquiry..."
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="contact-form__submit"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
