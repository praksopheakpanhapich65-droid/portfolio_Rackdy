import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Content Creation / Reel Collaboration',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', text: 'Sending message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus({
          state: 'success',
          text: `Thank you ${form.name}! Your inquiry has been received.`,
        });
        setForm({
          name: '',
          email: '',
          topic: 'Content Creation / Reel Collaboration',
          message: '',
        });
        return;
      }
      throw new Error('Server unavailable');
    } catch {
      const mailtoSubject = encodeURIComponent(`[Portfolio] ${form.topic} — ${form.name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        state: 'success',
        text: `Opening your email client to send directly to ${PROFILE.email}.`,
      });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel modal-panel--contact">
        <div className="modal-header">
          <div>
            <span className="work-category-chip">Get In Touch</span>
            <h3 id="contact-modal-title" className="modal-title">
              Let&apos;s Work Together
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close contact dialog"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <label className="form-field">
            <span>Your Name</span>
            <input
              type="text"
              required
              placeholder="e.g. Sokha"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </label>

          <label className="form-field">
            <span>Email Address</span>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </label>

          <label className="form-field">
            <span>Collaboration Topic</span>
            <select
              value={form.topic}
              onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
            >
              <option>Content Creation / Reel Collaboration</option>
              <option>Digital Marketing Campaign</option>
              <option>Social Media Graphic Design</option>
              <option>Full-Time / Part-Time Role</option>
            </select>
          </label>

          <label className="form-field">
            <span>Message</span>
            <textarea
              rows="4"
              required
              placeholder="Tell Rackdy about your project or campaign..."
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            />
          </label>

          {status.text && (
            <p className={`form-status form-status--${status.state}`} role="status">
              {status.text}
            </p>
          )}

          <div className="form-actions">
            <a href={`mailto:${PROFILE.email}`} className="btn-outline-pill">
              Email Directly
            </a>
            <button
              type="submit"
              className="btn-primary-pill"
              disabled={status.state === 'submitting'}
            >
              {status.state === 'submitting' ? 'Sending...' : 'Send Message ↗'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
