import React, { useState } from 'react';

import { images } from '../../constants';
import { AppWrap, MotionWrap } from '../../wrapper';
import { profile } from '../../data/content';
import { Rainbow, Heart } from '../../components/Doodles';
import './Footer.scss';

const Footer = () => {
  const [formData, setFormData] = useState({ username: '', email: '', message: '' });
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const { username, email, message } = formData;

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Submissions go to Netlify Forms (see the hidden "contact" form in public/index.html).
  const handleSubmit = () => {
    setLoading(true);
    setError(false);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': 'contact', ...formData }).toString(),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setIsFormSubmitted(true);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <div className="app__footer-grid">
        <div className="app__footer-info">
          <p className="eyebrow">
            <span role="img" aria-label="coffee">☕</span>
            Contact
          </p>
          <h2 className="head-text">
            Take a coffee &amp; <span>chat</span> with me
          </h2>
          <p className="p-text">
            Looking for an art teacher, a caring classroom helper or an illustrator? I&apos;d love to hear from you.
          </p>

          <div className="app__footer-cards">
            <a href="mailto:mollymiao0302@gmail.com" className="app__footer-card">
              <img src={images.email} alt="" />
              <span>mollymiao0302@gmail.com</span>
            </a>
            <a href="tel:+1 9734892350" className="app__footer-card">
              <img src={images.mobile} alt="" />
              <span>+1 9734892350</span>
            </a>
          </div>

          <Rainbow className="app__footer-rainbow" />
        </div>

        {!isFormSubmitted ? (
          <form
            className="app__footer-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <label htmlFor="contact-name">
              <span className="hand-text">Your name</span>
              <input id="contact-name" type="text" placeholder="Jane Doe" name="username" value={username} onChange={handleChangeInput} required />
            </label>
            <label htmlFor="contact-email">
              <span className="hand-text">Your email</span>
              <input id="contact-email" type="email" placeholder="jane@example.com" name="email" value={email} onChange={handleChangeInput} required />
            </label>
            <label htmlFor="contact-message">
              <span className="hand-text">Your message</span>
              <textarea
                id="contact-message"
                placeholder="Hi Molly, ..."
                value={message}
                name="message"
                onChange={handleChangeInput}
                required
              />
            </label>
            <button type="submit" className="btn" disabled={loading}>
              {!loading ? 'Send Message' : 'Sending...'}
            </button>
            {error && <p className="p-text app__footer-error">Sorry, something went wrong. Please email me directly.</p>}
          </form>
        ) : (
          <div className="app__footer-form app__footer-thanks">
            <Heart className="app__footer-heart" />
            <h3 className="head-text">
              Thank you for getting in touch!
            </h3>
          </div>
        )}
      </div>

      <div className="copyright">
        <p>{`© ${new Date().getFullYear()} ${profile.fullName} · Made with crayons & code`}</p>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Footer, 'app__footer'),
  'contact',
  'app__whitebg',
);