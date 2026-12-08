import React, { useState } from 'react';
import { PageHero, Band, Tabs, Questions, Cta } from '../ui';

const FAQ = {
  general: ['General', [
    ['What is Slipr?', 'A marketplace for betting tips. Tipsters post slip codes; buyers pay ₦1,100 to unlock one. ₦100 is the platform fee and ₦1,000 is held in escrow until the result.'],
    ['Does Slipr take bets?', 'No. Slipr is not a bookmaker. You place your own bet with your own bookmaker.'],
    ['How does Slipr make money?', '₦100 from each paid unlock, ₦100 commission when a slip wins, and optional extras for tipsters: boosts and the verified tick subscription.'],
    ['Can I buy and sell on one account?', 'Tipster accounts can also buy slips from other tipsters. Earnings and purchases use the same wallet.'],
    ['Who can use Slipr?', 'Only people aged 18 or over who are of legal betting age where they live.'],
  ]],
  buyers: ['Buyers', [
    ['What happens if the prediction does not come through?', '₦1,000 is refunded to your Slipr wallet. The ₦100 platform fee is not refunded.'],
    ['Can I see the code before paying?', 'No. You can see the odds, games, kickoff times and the tipster’s record. The code appears after you unlock.'],
    ['What if the code is fake or wrong?', 'Report it in the app. When the team confirms it, you get your ₦1,000 back. The ₦100 fee is not refunded.'],
    ['What if a match is postponed or cancelled?', 'The ₦1,000 held in escrow goes back to your wallet.'],
    ['How do I choose a tipster?', 'Look at the win rate across many slips, recent form and buyer reviews. The gold trusted tick shows months of history; the teal verified tick is paid for. Neither means someone will win.'],
  ]],
  tipsters: ['Tipsters', [
    ['When am I paid?', '24 hours after your slip is settled as a win, ₦900 per buyer is added to your wallet. A disputed sale waits for the team’s decision.'],
    ['Can I buy a slip after a game has started?', 'No. A paid slip locks when its first game kicks off. Free tips stay open.'],
    ['How are results checked?', 'Automatically from match data, on the score after 90 minutes. Extra time and penalties do not count. If the data cannot settle a game, our team checks it.'],
    ['Can I delete a slip someone bought?', 'No. Once it has been bought it stays, and the result counts on your record.'],
    ['How do I get the verified tick?', 'Subscribe for ₦21,000 a month from your wallet. It helps your slips get more views and puts you first in the support queue.'],
    ['How do I get the trusted tick?', 'You cannot buy it. It takes 3 months on Slipr and 20 winning tracked slips in a row, with results from match data, on an account in good standing.'],
    ['Do losses stay on my profile?', 'Yes. Buyers see wins and losses, which is what makes a good record worth something.'],
  ]],
  payments: ['Payments', [
    ['How do I add money?', 'Deposit from ₦100 in the app. Payment is handled by Flutterwave.'],
    ['How do I withdraw?', 'Send from ₦1,000 to a Nigerian bank account. It usually arrives within 24 hours.'],
    ['Is my card number stored?', 'Slipr does not store card numbers. Flutterwave processes the payment.'],
    ['What if a withdrawal is stuck?', 'The app shows its status. If it has not reached your bank after 24 hours, contact support.'],
  ]],
  safety: ['Safety', [
    ['What if a result looks wrong?', 'Report it from the purchase in the app, ideally within 24 hours while the money is still held. The Slipr team reviews it, usually within 24 hours.'],
    ['Can a tipster run off with my money?', 'The ₦1,000 is held by Slipr, not the tipster, until the slip is settled.'],
    ['How do I report someone?', 'Use Report on a profile or slip, or email info@slipr.ng.'],
    ['Is there help for problem gambling?', 'Yes. Visit BeGambleAware.org. If betting has stopped being fun, stop and speak to someone.'],
  ]],
};

export default function Faq() {
  const [tab, setTab] = useState('general');
  return (
    <>
      <PageHero title="Straight answers." text="How the money, the results and the accounts work." />
      <Band className="narrow">
        <Tabs tabs={Object.entries(FAQ).map(([key, [label]]) => [key, label])} active={tab} onChange={setTab} />
        <Questions key={tab} items={FAQ[tab][1]} />
      </Band>
      <Cta title="Still unsure? Ask us." label="Contact us" to="/contact" />
    </>
  );
}
