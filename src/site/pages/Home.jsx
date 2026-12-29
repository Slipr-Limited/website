import React from 'react';
import { Link } from 'react-router-dom';
import { HomeHero, Band, Phones, Money, Cta } from '../ui';
import slip from '../assets/app-slip.webp';
import wallet from '../assets/app-wallet.webp';
import profile from '../assets/app-profile.webp';
import myslips from '../assets/app-myslips.webp';

export default function Home() {
  return (
    <>
      <HomeHero />

      <Band>
        <h2>Three steps.<br />No stories.</h2>
        <div className="steps">
          <div><em>1</em><h3>Check the record</h3><span className="muted">Profit, last 10 results and every past slip sit on the tipster&apos;s page. Losses can&apos;t be deleted.</span></div>
          <div><em>2</em><h3>Unlock from ₦1,100</h3><span className="muted">On a ₦1,100 slip, ₦100 is our fee. ₦1,000 waits in escrow, not in the tipster&apos;s pocket.</span></div>
          <div><em>3</em><h3>The result decides</h3><span className="muted">Win and the tipster is paid. Lose and ₦1,000 returns to your wallet, ready to withdraw.</span></div>
        </div>
        <div className="actions"><Link to="/how-it-works" className="btn ghost">See how it works</Link></div>
      </Band>

      <Band className="split">
        <div>
          <h2>Every naira has a place.</h2>
          <Money rows={[['You pay', '₦1,100'], ['Slip loses, you get back', '₦1,000', true], ['Slip wins, tipster receives', '₦900']]} />
        </div>
        <Phones shots={[[slip, 'A slip in the Slipr app before it is unlocked'], [wallet, 'The Slipr wallet showing a refund']]} />
      </Band>

      <Band className="split">
        <Phones shots={[[profile, 'A tipster profile showing profit and the last 10 results'], [myslips, 'A tipster’s list of slips and results']]} />
        <div>
          <h2>Good at picking? Get paid for it.</h2>
          <p className="lead">Post your slip before kickoff and earn ₦900 for every buyer when a ₦1,100 slip wins. As your record grows, you can charge more.</p>
          <div className="actions"><Link to="/tipsters" className="btn light">Become a tipster</Link></div>
        </div>
      </Band>

      <Cta title="Sit back. Read the record. Then play." />
    </>
  );
}
