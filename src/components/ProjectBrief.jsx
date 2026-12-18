import React, { useState } from 'react';
import { PROFILE } from '../data/profile';

export default function ProjectBrief() {
  const [status, setStatus] = useState('');
  const [manualCopy, setManualCopy] = useState('');

  async function prepareBrief(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get('topic')} inquiry from ${data.get('name').trim()}`;
    const message = [
      'Hi Rackdy,', '', data.get('message').trim(), '',
      data.get('name').trim(), data.get('email').trim(),
    ].join('\r\n');

    if (event.nativeEvent.submitter?.value === 'copy') {
      const text = `${subject}\n\n${message}`;
      try {
        await navigator.clipboard.writeText(text);
        setStatus('Brief copied. Paste it into an email to ' + PROFILE.email + '.');
      } catch {
        setManualCopy(text);
        setStatus('Select and copy the brief below.');
      }
      return;
    }

    setStatus('Send the draft in your email app. If nothing opens, copy your brief and email it to ' + PROFILE.email + '.');
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  return (
    <form
      className="project-brief"
      onSubmit={prepareBrief}
      onChange={() => { setStatus(''); setManualCopy(''); }}
      aria-labelledby="brief-heading"
    >
      <h3 id="brief-heading">Start a project</h3>
      <div className="brief-fields">
        <label>Your name
          <input name="name" autoComplete="name" placeholder="Name" required maxLength={80} pattern=".*\S.*" />
        </label>
        <label>Your email
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength={160} />
        </label>
      </div>
      <label>What do you need?
        <select name="topic">
          <option>Short-form video</option>
          <option>Digital marketing campaign</option>
          <option>Graphic design</option>
          <option>Content planning</option>
          <option>Job opportunity</option>
          <option>Other collaboration</option>
        </select>
      </label>
      <label>Project details
        <textarea
          name="message" rows={4} maxLength={800} required
          placeholder="Your idea, audience and timeline…"
          onChange={({ target }) => target.setCustomValidity(target.value.trim() ? '' : 'Please describe the project.')}
        />
      </label>
      <div className="brief-actions">
        <button className="btn-primary-pill" type="submit" value="draft">
          Open email draft <span className="btn-arrow" aria-hidden="true">↗</span>
        </button>
        <button className="copy-btn" type="submit" value="copy">Copy brief</button>
      </div>
      <p role="status">{status || 'You’ll review and send the message in your email app.'}</p>
      {manualCopy && <textarea aria-label="Brief to copy" rows={5} value={manualCopy} readOnly onFocus={e => e.target.select()} />}
    </form>
  );
}
