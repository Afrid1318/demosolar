/**
 * Aadil Solar Energy - Contact Form Handler
 * Provides client-side validation, accessible feedback, and transparent static-site mailto generation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('ase-contact-form');
  const formAlert = document.getElementById('form-status-alert');

  if (!contactForm) return;

  const fields = {
    name: document.getElementById('contact-name'),
    company: document.getElementById('contact-company'),
    email: document.getElementById('contact-email'),
    phone: document.getElementById('contact-phone'),
    service: document.getElementById('contact-service'),
    location: document.getElementById('contact-location'),
    capacity: document.getElementById('contact-capacity'),
    message: document.getElementById('contact-message'),
    privacy: document.getElementById('contact-privacy')
  };

  const validateField = (input, validator, errorMsg) => {
    const feedback = input.parentElement.querySelector('.form-feedback');
    const isValid = validator(input.value);

    if (!isValid) {
      input.classList.add('has-error');
      if (feedback) {
        feedback.textContent = errorMsg;
        feedback.classList.add('is-visible', 'error');
      }
      return false;
    } else {
      input.classList.remove('has-error');
      if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('is-visible', 'error');
      }
      return true;
    }
  };

  const validators = {
    name: val => val.trim().length >= 2,
    email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
    phone: val => /^[+0-9\s-]{8,15}$/.test(val.trim()),
    location: val => val.trim().length >= 2,
    message: val => val.trim().length >= 10,
    privacy: () => fields.privacy.checked
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;

    if (!validateField(fields.name, validators.name, 'Please enter your full name (at least 2 characters).')) {
      isFormValid = false;
    }

    if (!validateField(fields.email, validators.email, 'Please provide a valid email address.')) {
      isFormValid = false;
    }

    if (!validateField(fields.phone, validators.phone, 'Please provide a valid phone number.')) {
      isFormValid = false;
    }

    if (!validateField(fields.location, validators.location, 'Please specify your project location.')) {
      isFormValid = false;
    }

    if (!validateField(fields.message, validators.message, 'Please provide message details (at least 10 characters).')) {
      isFormValid = false;
    }

    if (!fields.privacy.checked) {
      isFormValid = false;
      const privacyFeedback = fields.privacy.closest('.checkbox-wrap').nextElementSibling;
      if (privacyFeedback && privacyFeedback.classList.contains('form-feedback')) {
        privacyFeedback.textContent = 'Please acknowledge that you agree to be contacted regarding this solar enquiry.';
        privacyFeedback.classList.add('is-visible', 'error');
      }
    } else {
      const privacyFeedback = fields.privacy.closest('.checkbox-wrap').nextElementSibling;
      if (privacyFeedback && privacyFeedback.classList.contains('form-feedback')) {
        privacyFeedback.classList.remove('is-visible', 'error');
      }
    }

    if (!isFormValid) {
      if (formAlert) {
        formAlert.className = 'form-alert warning';
        formAlert.textContent = 'Please complete all required fields correctly before submitting.';
      }
      return;
    }

    const subject = encodeURIComponent(`Solar Project Enquiry: ${fields.name.value} - ${fields.service.value}`);
    const bodyContent =
`Name: ${fields.name.value}
Company: ${fields.company.value || 'Not specified'}
Email: ${fields.email.value}
Phone: ${fields.phone.value}
Service of Interest: ${fields.service.value}
Project Location: ${fields.location.value}
Approximate Capacity: ${fields.capacity.value || 'Not specified'}

Project Requirements:
${fields.message.value}`;

    const mailtoUrl = `mailto:info@aadilsolarenergy.com?subject=${subject}&body=${encodeURIComponent(bodyContent)}`;

    if (formAlert) {
      formAlert.className = 'form-alert success';
      const strong = document.createElement('strong');
      strong.textContent = 'Form Validated Successfully.';

      const emailLink = document.createElement('a');
      emailLink.href = mailtoUrl;
      emailLink.style.cssText = 'color: #0E6251; font-weight: 700; text-decoration: underline;';
      emailLink.textContent = 'click here to open in your email client';

      const phoneLink = document.createElement('a');
      phoneLink.href = 'tel:+919894384197';
      phoneLink.style.cssText = 'color: #0E6251; font-weight: 700; text-decoration: underline;';
      phoneLink.textContent = '+91 9894384197';

      formAlert.replaceChildren(
        strong,
        document.createElement('br'),
        document.createTextNode('This is a static deployment. To dispatch your enquiry immediately to our official inbox, '),
        emailLink,
        document.createTextNode(', or call us directly at '),
        phoneLink,
        document.createTextNode('.')
      );
    }

    window.location.href = mailtoUrl;
  });
});
