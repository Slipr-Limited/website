// The Slipr icon set, shared with the public site and the app.
import React from 'react';
import ICONS from '../../site/icons';

export const Icon = ({ name, size = 20 }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }} aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: ICONS[name].replace(/__BG__/g, '#000') }}
  />
);
