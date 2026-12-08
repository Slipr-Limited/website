import React, { useState } from 'react';
import { PageHero, Band, Tabs, Money, Rows, Cta } from '../ui';

const FLOWS = {
  buyers: [
    ['Browse tipsters', 'Look at win rate, streaks, past slips and reviews before you spend anything.'],
    ['Unlock a slip for ₦1,100', '₦100 is the platform fee. ₦1,000 is held in escrow, not paid to the tipster.'],
    ['Get the code', 'The betting code appears straight away. Play it on the bookmaker named on the slip, before kickoff.'],
    ['If it wins', 'The tipster is paid from escrow. Whatever your own bet wins is yours, paid by your bookmaker.'],
    ['If it loses', '₦1,000 is refunded to your Slipr wallet. The ₦100 fee is not refunded.'],
  ],
  tipsters: [
    ['Create a tipster account', 'Sign up in the app with a username, email and password. You must be 18 or older.'],
    ['Post your slip', 'Add the code, the bookmaker, the odds and your games. The code stays hidden until someone pays.'],
    ['Buyers unlock it', 'Each buyer pays ₦1,100. ₦1,000 of it is held in escrow until the result.'],
    ['Your slip wins', 'You receive ₦900 for every buyer. Slipr keeps ₦100 as commission.'],
    ['Withdraw', 'Send your balance to a Nigerian bank account. The minimum is ₦1,000.'],
  ],
};

export default function HowItWorks() {
  const [flow, setFlow] = useState('buyers');
  return (
    <>
      <PageHero title="How it works." accent="All of it." text="Where your money goes, who holds it, and what happens when the games end." />

      <Band className="narrow">
        <Tabs tabs={[['buyers', 'For buyers'], ['tipsters', 'For tipsters']]} active={flow} onChange={setFlow} />
        <div className="flow">
          {FLOWS[flow].map(([title, text], i) => (
            <div key={title}><em>{i + 1}</em><div><h3>{title}</h3><p className="muted">{text}</p></div></div>
          ))}
        </div>
      </Band>

      <Band className="split top">
        <div>
          <h2>Follow the money.</h2>
          <Money rows={[['Buyer pays', '₦1,100'], ['Platform fee', '₦100'], ['Held in escrow', '₦1,000'], ['Slip wins: tipster receives', '₦900', true], ['Slip loses: buyer gets back', '₦1,000', true]]} />
        </div>
        <div>
          <h2>Who settles a slip?</h2>
          <Rows items={[
            ['Tracked slips', 'Built from listed fixtures. They are settled automatically from match data.'],
            ['Other slips', 'The tipster reports the result after the games, and the money is released or refunded on that report.'],
            ['Something looks wrong', 'If a reported result is wrong, raise a dispute in the app. The Slipr team reviews it, usually within 24 hours.'],
          ]} />
        </div>
      </Band>

      <Cta title="Seen enough? Look at the slips." />
    </>
  );
}
