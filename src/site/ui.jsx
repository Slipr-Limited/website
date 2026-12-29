// Shared building blocks for the marketing site.
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ICONS from './icons';
import { STORE_LINKS } from './links';
import { Pro, Results } from './RecordParts';
import lounge from './assets/lounge.webp';

const NAV = [
  ['/how-it-works', 'How it works'],
  ['/buyers', 'Buyers'],
  ['/tipsters', 'Tipsters'],
  ['/pricing', 'Pricing'],
  ['/faq', 'FAQ'],
];

export const Icon = ({ name, size = 20, color = 'currentColor' }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" style={{ color, flex: 'none' }} aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: ICONS[name].replace(/__BG__/g, '#000') }}
  />
);

export const GetApp = ({ className = 'btn dark', children = 'Get the app' }) => {
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const store = isApple ? STORE_LINKS.ios : STORE_LINKS.android;
  return store
    ? <a className={className} href={store}>{children}</a>
    : <Link className={className} to="/download">{children}</Link>;
};

const Nav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="wrap">
      <div className="nav">
        <Link to="/" className="word" aria-label="Slipr home">slipr<i>.</i></Link>
        <span className="spacer" />
        <nav className="links">
          {NAV.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <GetApp className="btn dark small" />
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <Icon name={open ? 'close' : 'list'} size={26} />
        </button>
      </div>
      {open && (
        <nav className="menu">
          {[...NAV, ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([to, label]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
};

// The home page poster: headline, the man on his beanbag and an example record.
export const HomeHero = () => (
  <div className="hero">
    <Nav />
    <div className="wrap">
      <div className="hero-body proof">
        <h1>See their real record. <span>They only get paid if you win.</span></h1>
        <p>Every win and loss stays on a tipster&apos;s page. If the slip loses, ₦1,000 of your ₦1,100 comes back.</p>
        <div className="actions">
          <GetApp />
          <Link to="/tipsters" className="btn onteal">I&apos;m a tipster</Link>
        </div>
        <img className="hero-man" src={lounge} alt="A man relaxing on a green beanbag" width="1548" height="1014" />
        <div className="sample" aria-label="Example of a tipster record">
          <div className="name">kunle_picks <Pro /><span className="muted">Example</span></div>
          <b>+₦17,350</b>
          <div className="muted">120 slips at ₦1,000 each, before slip prices</div>
          <Results results={[...'LWLLWLWLLW']} />
        </div>
      </div>
    </div>
  </div>
);

export const PageHero = ({ title, accent, text }) => (
  <div className="hero">
    <Nav />
    <div className="wrap page-hero">
      <h1>{title}{accent && <><br /><span>{accent}</span></>}</h1>
      {text && <p>{text}</p>}
    </div>
  </div>
);

export const Band = ({ children, className = '' }) => (
  <section className="band"><div className={`wrap ${className}`}>{children}</div></section>
);

export const Phones = ({ shots }) => (
  <div className="phones">
    {shots.map(([src, alt]) => <div className="phone" key={src}><img src={src} alt={alt} loading="lazy" width="560" height="1212" /></div>)}
  </div>
);

export const Money = ({ rows }) => (
  <div className="money">
    {rows.map(([label, value, hot]) => (
      <div key={label}><span className="muted">{label}</span><b className={hot ? 'teal' : ''}>{value}</b></div>
    ))}
  </div>
);

export const Ticks = ({ items }) => (
  <ul className="ticks">
    {items.map(([icon, text]) => <li key={text}><Icon name={icon} size={22} color="#00c2a8" /><span>{text}</span></li>)}
  </ul>
);

export const Rows = ({ items }) => (
  <div className="rows">
    {items.map(([title, text]) => <div key={title}><b>{title}</b><span className="muted">{text}</span></div>)}
  </div>
);

export const Questions = ({ items }) => (
  <div className="qa">
    {items.map(([q, a]) => <details key={q}><summary>{q}</summary><div>{a}</div></details>)}
  </div>
);

export const Tabs = ({ tabs, active, onChange }) => (
  <div className="tabs" role="tablist">
    {tabs.map(([key, label]) => (
      <button key={key} role="tab" aria-selected={active === key} onClick={() => onChange(key)}>{label}</button>
    ))}
  </div>
);

export const Cta = ({ title, label, to }) => (
  <div className="cta">
    <div className="wrap">
      <h2>{title}</h2>
      <div className="actions">
        {to ? <Link to={to} className="btn dark">{label}</Link> : <GetApp />}
      </div>
    </div>
  </div>
);

export const Footer = () => (
  <footer className="wrap footer">
    <Link to="/" className="word">slipr<i>.</i></Link>
    <div className="cols">
      {NAV.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      <Link to="/about">About</Link>
      <Link to="/blog">Blog</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/legal">Terms</Link>
      <Link to="/legal?doc=privacy">Privacy</Link>
      <Link to="/legal?doc=refunds">Refunds</Link>
    </div>
    <p className="fine">18+ only. Betting involves risk and no tip is guaranteed. Bet only what you can afford to lose.</p>
    <p className="fine">© {new Date().getFullYear()} Slipr</p>
  </footer>
);
