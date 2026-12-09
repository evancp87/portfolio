import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Avatar from '../assets/Images/avatar-two.png';
import gsap from 'gsap';
import { validate } from '../validation/index.js';
import {
  selectContactStatus,
  statusReset,
  submitContactForm,
} from '../features/contact/contactSlice';

const emptyForm = { email: '', name: '', message: '' };

const statusMessages = {
  pending: '📧 Hold tight while we send your message',
  succeeded: '✅ Email received, I will respond asap!',
  failed: '🤔 Email failed, please try again.',
};

const Contact = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectContactStatus);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState(null);
  const contactRef = useRef(null);

  // Don't show the last submission's result when coming back to this page
  useEffect(() => () => dispatch(statusReset()), [dispatch]);

  useEffect(() => {
    gsap.from(contactRef.current.children, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.5,
      delay: 0.5,
    });
  }, []);

  // dynamic date function for copyright
  const date = new Date();
  const year = date.getFullYear();

  const handleChange = async (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    // Re-validate only this field, keeping any errors on the other fields
    const res = await validate({ [name]: value });
    setFormError((prev) => {
      const next = [
        ...(prev || []).filter((error) => error.key !== name),
        ...(res || []),
      ];
      return next.length ? next : null;
    });
  };

  // submission and joi validation
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = await validate(formData);
    if (errors) {
      setFormError(errors);
      return;
    }

    try {
      await dispatch(submitContactForm(formData)).unwrap();
      setFormData(emptyForm);
    } catch {
      // Failure is shown via the slice's status
    }
  };
  return (
    <section className="contact">
      <div className="contact__info" ref={contactRef}>
        <div className="contact__container">
          <img
            className="contact__avatar"
            src={Avatar}
            alt="Evan Parker avatar"
          />
        </div>
        <div className="contact__copyright">
          <p> Evan Parker ⓒ {year}</p>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div
              className="error-container"
              style={{ height: formError ? 'auto' : '0' }}
            >
              {formError &&
                formError.map((error, index) =>
                  error.key === 'email' ? (
                    <p key={index} style={{ color: '#FF3E3E' }}>
                      {error.message}
                    </p>
                  ) : null
                )}
            </div>
            <label htmlFor="email"></label>

            <input
              className="contact__field contact__field--input"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email"
            />
            <div
              className="error-container"
              style={{ height: formError ? 'auto' : '0' }}
            >
              {formError &&
                formError.map((error, index) =>
                  error.key === 'name' ? (
                    <p key={index} style={{ color: '#FF3E3E' }}>
                      {error.message}
                    </p>
                  ) : null
                )}
            </div>
            <label htmlFor="name"></label>
            <input
              className="contact__field contact__field--input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="name"
            />
            <div
              className="error-container"
              style={{ height: formError ? 'auto' : '0' }}
            >
              {formError &&
                formError.map((error, index) =>
                  error.key === 'message' ? (
                    <p key={index} style={{ color: '#FF3E3E' }}>
                      {error.message}
                    </p>
                  ) : null
                )}
            </div>
            <label htmlFor="email-body"></label>
            <textarea
              className="contact__field"
              name="message"
              id=""
              cols="30"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="message"
            ></textarea>
            <button
              type="submit"
              className="contact__contact-btn"
              disabled={status === 'pending'}
            >
              <div className="contact__contact-btn-container">
                <p className="contact__contact-btn-text">Contact Me</p>
              </div>
              <div className="contact__contact-btn-inner">
                <p className="contact__contact-btn-inner-text">Now!</p>
              </div>
            </button>
            {statusMessages[status] && <p>{statusMessages[status]}</p>}
          </form>
          {/* scroll to top button- nested */}
        </div>
      </div>
      {/* Accreditation for Flaticon icons */}
      <div className="contact__accreditation">
        <a href="https://www.flaticon.com/icons" title="Flaticon icons">
          Skill icons created by Freepik - Flaticon
        </a>
      </div>
    </section>
  );
};

export default Contact;
