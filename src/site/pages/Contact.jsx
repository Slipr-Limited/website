import React, { useState } from 'react';
import { PageHero, Band } from '../ui';
import { EMAIL } from '../links';

const TOPICS = ['General question', 'Account problem', 'Payment or withdrawal', 'Dispute or complaint', 'Partnership or media', 'Bug report'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', topic: TOPICS[0], message: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // There is no contact endpoint on the server, so the message goes from the visitor's own email app.
  const submit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Slipr: ${form.topic}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero title="Talk to us." text="For anything about a purchase or withdrawal, include the username on your account." />
      <Band className="split top">
        <div>
          <h2>Write to us.</h2>
          <p className="lead">Questions, disputes and press all come to one inbox.</p>
          <p style={{ marginTop: 18, fontSize: 24, fontWeight: 700 }}><a className="teal" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <form className="form" onSubmit={submit}>
          <label>Your name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Topic
            <select value={form.topic} onChange={set('topic')}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label>Message<textarea required value={form.message} onChange={set('message')} /></label>
          <button type="submit" className="btn solid">Open in my email app</button>
          <span className="muted" style={{ fontSize: 13 }}>This opens a ready-written email. Press send there to reach us.</span>
        </form>
      </Band>
    </>
  );
}
