import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHero, Tabs } from '../ui';
import Terms, { tocSections as termsToc } from '../legal/TermsOfService';
import Privacy, { tocSections as privacyToc } from '../legal/PrivacyPolicy';
import Refunds, { tocSections as refundsToc } from '../legal/RefundPolicy';

const DOCS = {
  terms: ['Terms of Service', Terms, termsToc],
  privacy: ['Privacy Policy', Privacy, privacyToc],
  refunds: ['Refund Policy', Refunds, refundsToc],
};

export default function Legal() {
  const [params, setParams] = useSearchParams();
  const key = DOCS[params.get('doc')] ? params.get('doc') : 'terms';
  const [label, Doc, toc] = DOCS[key];

  return (
    <>
      <PageHero title={`${label}.`} />
      <div className="wrap" style={{ paddingTop: 20, paddingBottom: 80, borderBottom: '1px solid var(--line)' }}>
        <Tabs tabs={Object.entries(DOCS).map(([k, [l]]) => [k, l])} active={key} onChange={(k) => setParams({ doc: k })} />
        <div className="legal">
          <nav className="toc" aria-label="On this page">
            {toc.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}>
                {s.label}
              </a>
            ))}
          </nav>
          <Doc />
        </div>
      </div>
    </>
  );
}
