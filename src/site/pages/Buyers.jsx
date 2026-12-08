import React from 'react';
import { PageHero, Band, Money, Phones, Ticks, Rows, Cta } from '../ui';
import slip from '../assets/app-slip.webp';
import profile from '../assets/app-profile.webp';
import wallet from '../assets/app-wallet.webp';

export default function Buyers() {
  return (
    <>
      <PageHero title="Buy the slip." accent="Keep your cover." text="If the prediction does not come through, ₦1,000 comes back to your wallet." />

      <Band className="split">
        <div>
          <h2>Read before you pay.</h2>
          <p className="lead">Odds, games, kickoff times and the tipster&apos;s record are all visible. Only the code is locked.</p>
          <Ticks items={[
            ['trending', 'Win rate over many slips says more than one big win'],
            ['clock', 'Check kickoff times: a game that has started cannot be played'],
            ['star', 'Read what other buyers wrote in their reviews'],
            ['verified', 'The teal verified tick is paid for. It helps a tipster get seen'],
            ['shield-check', 'The gold trusted tick takes 20 wins in a row and cannot be bought'],
          ]} />
        </div>
        <Phones shots={[[profile, 'A tipster profile with win rate and streaks'], [slip, 'A slip showing games and odds before unlocking']]} />
      </Band>

      <Band className="split">
        <Phones shots={[[wallet, 'The Slipr wallet with a ₦1,000 refund']]} />
        <div>
          <h2>What ₦1,100 buys.</h2>
          <Money rows={[['Platform fee, not refunded', '₦100'], ['Held in escrow', '₦1,000'], ['Refunded if the slip loses', '₦1,000', true]]} />
        </div>
      </Band>

      <Band className="narrow">
        <h2>When money comes back.</h2>
        <div className="table-scroll">
          <table>
            <thead><tr><th>What happened</th><th>₦100 fee</th><th>₦1,000 escrow</th></tr></thead>
            <tbody>
              <tr><td>The slip loses</td><td>Not refunded</td><td className="teal">Back to your wallet</td></tr>
              <tr><td>Match cancelled or postponed</td><td>Not refunded</td><td className="teal">Back to your wallet</td></tr>
              <tr><td>The tipster posted an invalid code</td><td>Not refunded</td><td className="teal">Back to your wallet</td></tr>
              <tr><td>The slip wins</td><td>Not refunded</td><td>Paid to the tipster after 24 hours</td></tr>
              <tr><td>You change your mind after unlocking</td><td>Not refunded</td><td>Not refunded</td></tr>
            </tbody>
          </table>
        </div>
      </Band>

      <Band className="narrow">
        <h2>Looking out for you.</h2>
        <Rows items={[
          ['Disputes', 'Report a wrong result or code from your purchase. The money stays held while the team reviews it, usually within 24 hours.'],
          ['Reporting', 'Report a tipster or a slip from inside the app.'],
          ['Reviews', 'Buyers rate the tipsters they have bought from.'],
          ['Payments', 'Card payments are handled by Flutterwave. Slipr does not store your card number.'],
        ]} />
      </Band>

      <Cta title="Pick with your eyes open." />
    </>
  );
}
