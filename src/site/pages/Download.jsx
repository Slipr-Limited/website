import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero, Band, Phones } from '../ui';
import { STORE_LINKS } from '../links';
import feed from '../assets/app-feed.webp';
import profile from '../assets/app-profile.webp';

export default function Download() {
  const live = STORE_LINKS.android || STORE_LINKS.ios;
  return (
    <>
      <PageHero title="Get the app." text={live ? 'Slips are bought and posted in the Slipr app.' : 'Slips are bought and posted in the Slipr app. The store links are not live yet.'} />
      <Band className="split">
        <div>
          <h2>{live ? 'Choose your phone.' : 'Coming to your store.'}</h2>
          {live ? (
            <div className="actions">
              {STORE_LINKS.android && <a className="btn light" href={STORE_LINKS.android}>Google Play</a>}
              {STORE_LINKS.ios && <a className="btn light" href={STORE_LINKS.ios}>App Store</a>}
            </div>
          ) : (
            <>
              <p className="lead">We are getting Slipr ready for Google Play and the App Store. Write to us and we will tell you when it is there.</p>
              <div className="actions"><Link to="/contact" className="btn light">Tell me when</Link></div>
            </>
          )}
        </div>
        <Phones shots={[[feed, 'The Slipr timeline'], [profile, 'A tipster profile']]} />
      </Band>
    </>
  );
}
