import React, { useState } from 'react';
import { PageHero, Band, Tabs, Money, Rows, Cta } from '../ui';

const FLOWS = {
  buyers: [
    ['Browse tipsters', 'Look at profit, the last 10 results, past slips and reviews before you spend anything.'],
    ['Unlock a slip', 'The standard price is ₦1,100. ₦100 is the platform fee and ₦1,000 is held in escrow, not paid to the tipster.'],
    ['Get the code', 'The betting code appears straight away. Play it on the bookmaker named on the slip, before kickoff.'],
    ['If it wins', 'The money waits 24 hours, then the tipster is paid. Whatever your own bet wins is yours, paid by your bookmaker.'],
    ['If it loses', '₦1,000 of your ₦1,100 is refunded to your Slipr wallet. Use it on another slip or withdraw it to your bank.'],
  ],
  tipsters: [
    ['Create a tipster account', 'Sign up in the app with a username, email and password. You must be 18 or older.'],
    ['Post your slip', 'Add your code and games before kickoff. You can sell it if the total odds are 2.50 or higher. The code stays hidden until someone pays.'],
    ['Buyers unlock it', 'On a ₦1,100 slip, ₦1,000 is held in escrow until the result.'],
    ['Your slip wins', 'On a ₦1,100 slip you receive ₦900 for every buyer, 24 hours after the result. Slipr keeps ₦100 as commission.'],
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
            ['Match data', 'Slips are built from listed fixtures and settled automatically on the 90-minute score.'],
            ['Called-off games', 'A cancelled game is removed from the slip. If every game is called off, you get the money in escrow back.'],
            ['Something looks wrong', 'Report it in the app. The money stays held while the Slipr team reviews it, usually within 24 hours.'],
          ]} />
        </div>
      </Band>

      <Cta title="Seen enough? Look at the slips." />
    </>
  );
}
